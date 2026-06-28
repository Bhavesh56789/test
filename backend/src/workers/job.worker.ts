import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import ExcelJS from 'exceljs';
import { Op, WhereOptions } from 'sequelize';
import '../models';
import { Category, Job, JobStatus, JobType, Product } from '../models';
import { env } from '../config/env';

type ProductRow = {
  name?: string;
  price?: string | number;
  image?: string;
  categoryName?: string;
  category?: string;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeRow(row: ProductRow) {
  const name = String(row.name || '').trim();
  const categoryName = String(row.categoryName || row.category || '').trim();
  const image = row.image ? String(row.image).trim() : null;
  const price = Number(row.price);

  if (!name) throw new Error('Product name is required');
  if (!categoryName) throw new Error('Category name/categoryName is required');
  if (!Number.isFinite(price) || price < 0) throw new Error('Valid price is required');

  return { name, categoryName, image, price };
}

async function readCsv(filePath: string): Promise<ProductRow[]> {
  return new Promise((resolve, reject) => {
    const rows: ProductRow[] = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => rows.push(row))
      .on('end', () => resolve(rows))
      .on('error', reject);
  });
}

async function readRows(filePath: string): Promise<ProductRow[]> {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.csv') return readCsv(filePath);

  if (['.xlsx', '.xls'].includes(ext)) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.worksheets[0];
    if (!worksheet) return [];

    const headerRow = worksheet.getRow(1);
    const headers = headerRow.values as Array<string | number | undefined>;
    const normalizedHeaders = headers.map((value) => String(value || '').trim());
    const rows: ProductRow[] = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      const output: Record<string, unknown> = {};
      normalizedHeaders.forEach((header, index) => {
        if (!header) return;
        const cell = row.getCell(index).value;
        output[header] = typeof cell === 'object' && cell && 'text' in cell ? String(cell.text) : cell;
      });
      rows.push(output as ProductRow);
    });

    return rows;
  }

  throw new Error('Only CSV/XLSX files are supported');
}

async function processBulkUpload(job: Job) {
  if (!job.inputFile) throw new Error('Missing input file');
  const rows = await readRows(job.inputFile);

  let successRows = 0;
  let failedRows = 0;
  const errors: Array<{ row: number; error: string }> = [];

  await job.update({ totalRows: rows.length });

  for (let index = 0; index < rows.length; index += 1) {
    try {
      const row = normalizeRow(rows[index]);
      const [category] = await Category.findOrCreate({ where: { name: row.categoryName }, defaults: { name: row.categoryName } });

      await Product.create({
        name: row.name,
        image: row.image,
        price: row.price,
        categoryId: category.id
      });

      successRows += 1;
    } catch (error) {
      failedRows += 1;
      errors.push({ row: index + 2, error: error instanceof Error ? error.message : 'Unknown error' });
    }

    if ((index + 1) % 100 === 0) {
      await job.update({ successRows, failedRows, meta: { errors: errors.slice(-50) } });
    }
  }

  await job.update({ successRows, failedRows, meta: { errors: errors.slice(-100) } });
}

function csvEscape(value: unknown) {
  const text = String(value ?? '');
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function buildReportFilters(search: string, category: string) {
  const productWhere: WhereOptions = {};
  const categoryWhere: WhereOptions = {};

  if (search) {
    (productWhere as Record<symbol, unknown>)[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { '$category.name$': { [Op.iLike]: `%${search}%` } }
    ];
  }

  if (category) {
    categoryWhere.name = { [Op.iLike]: `%${category}%` };
  }

  return { productWhere, categoryWhere };
}

async function processProductReport(job: Job) {
  const meta = (job.meta || {}) as { format?: string; search?: string; category?: string; sortPrice?: string };
  const format = meta.format === 'xlsx' ? 'xlsx' : 'csv';
  const search = String(meta.search || '').trim();
  const category = String(meta.category || '').trim();
  const sortPrice = meta.sortPrice === 'asc' || meta.sortPrice === 'desc' ? meta.sortPrice : undefined;
  const { productWhere, categoryWhere } = buildReportFilters(search, category);

  const products = await Product.findAll({
    where: productWhere,
    include: [{ model: Category, as: 'category', where: categoryWhere, required: Boolean(category) }],
    order: sortPrice ? [['price', sortPrice.toUpperCase()]] : [['createdAt', 'DESC']]
  });

  const data = products.map((p) => ({
    uniqueId: p.uniqueId,
    name: p.name,
    image: p.image || '',
    price: String(p.price),
    category: p.category?.name || '',
    createdAt: p.createdAt.toISOString()
  }));

  const outputFile = path.join(env.reportDir, `products-${job.uniqueId}.${format}`);

  if (format === 'xlsx') {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Products');
    worksheet.columns = [
      { header: 'uniqueId', key: 'uniqueId', width: 24 },
      { header: 'name', key: 'name', width: 32 },
      { header: 'image', key: 'image', width: 40 },
      { header: 'price', key: 'price', width: 12 },
      { header: 'category', key: 'category', width: 24 },
      { header: 'createdAt', key: 'createdAt', width: 28 }
    ];
    worksheet.addRows(data);
    await workbook.xlsx.writeFile(outputFile);
  } else {
    const header = ['uniqueId', 'name', 'image', 'price', 'category', 'createdAt'];
    const lines = [header.join(',')];
    for (const row of data) lines.push(header.map((key) => csvEscape((row as Record<string, unknown>)[key])).join(','));
    fs.writeFileSync(outputFile, lines.join('\n'));
  }

  await job.update({ outputFile, totalRows: products.length, successRows: products.length });
}

async function processOneJob() {
  const job = await Job.findOne({ where: { status: JobStatus.PENDING }, order: [['createdAt', 'ASC']] });
  if (!job) return;

  console.log(`Picked job ${job.uniqueId} (type=${job.type})`);
  await job.update({ status: JobStatus.PROCESSING, error: null });

  try {
    if (job.type === JobType.BULK_PRODUCT_UPLOAD) await processBulkUpload(job);
    if (job.type === JobType.PRODUCT_REPORT) await processProductReport(job);
    await job.update({ status: JobStatus.COMPLETED });
    console.log(`Completed job ${job.uniqueId} (type=${job.type})`);
  } catch (error) {
    await job.update({ status: JobStatus.FAILED, error: error instanceof Error ? error.message : 'Unknown worker error' });
    console.error(`Job ${job.uniqueId} failed:`, error instanceof Error ? error.message : error);
  }
}

async function main() {
  console.log('Job worker started');
  while (true) {
    await processOneJob();
    await sleep(env.jobPollIntervalMs);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
