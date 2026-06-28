import { Request, Response } from 'express';
import { Op, WhereOptions } from 'sequelize';
import { StatusCodes } from 'http-status-codes';
import { Category, Product } from '../../models';
import { ApiError } from '../../utils/api-error';
import { getValidatedRequestPart } from '../../middleware/validate.middleware';

async function getCategoryId(categoryUniqueId?: string) {
  if (!categoryUniqueId) return undefined;
  const category = await Category.findOne({ where: { uniqueId: categoryUniqueId } });
  if (!category) throw new ApiError(StatusCodes.BAD_REQUEST, 'Invalid categoryUniqueId');
  return category.id;
}

function buildProductFilters(search: string, category: string) {
  const productWhere: WhereOptions = {};
  const categoryWhere: WhereOptions = {};

  if (search) {
    productWhere[Op.or as never] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { '$category.name$': { [Op.iLike]: `%${search}%` } }
    ] as never;
  }

  if (category) {
    categoryWhere.name = { [Op.iLike]: `%${category}%` };
  }

  return { productWhere, categoryWhere };
}

export async function createProduct(req: Request, res: Response) {
  const categoryId = await getCategoryId(req.body.categoryUniqueId);
  const product = await Product.create({
    name: req.body.name,
    image: req.body.image || null,
    price: req.body.price,
    categoryId: categoryId!
  });
  const productWithCategory = await Product.findByPk(product.id, { include: [{ model: Category, as: 'category' }] });
  res.status(StatusCodes.CREATED).json({ success: true, data: productWithCategory });
}

type ProductListQuery = {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortPrice?: 'asc' | 'desc';
};

export async function listProducts(req: Request, res: Response) {
  const query = getValidatedRequestPart<ProductListQuery>(req, 'query');
  const page = Math.max(Number(query.page || 1), 1);
  const limit = Math.min(Math.max(Number(query.limit || 10), 1), 100);
  const offset = (page - 1) * limit;
  const search = String(query.search || '').trim();
  const category = String(query.category || '').trim();
  const sortPrice = query.sortPrice === 'asc' || query.sortPrice === 'desc' ? query.sortPrice : undefined;
  const { productWhere, categoryWhere } = buildProductFilters(search, category);

  const result = await Product.findAndCountAll({
    where: productWhere,
    include: [{ model: Category, as: 'category', where: categoryWhere, required: Boolean(category) }],
    limit,
    offset,
    distinct: true,
    subQuery: false,
    order: sortPrice ? [['price', sortPrice.toUpperCase()]] : [['createdAt', 'DESC']]
  });

  res.json({
    success: true,
    data: result.rows,
    meta: { page, limit, total: result.count, totalPages: Math.ceil(result.count / limit) }
  });
}

export async function getProduct(req: Request, res: Response) {
  const product = await Product.findOne({ where: { uniqueId: req.params.uniqueId }, include: [{ model: Category, as: 'category' }] });
  if (!product) throw new ApiError(StatusCodes.NOT_FOUND, 'Product not found');
  res.json({ success: true, data: product });
}

export async function updateProduct(req: Request, res: Response) {
  const product = await Product.findOne({ where: { uniqueId: req.params.uniqueId } });
  if (!product) throw new ApiError(StatusCodes.NOT_FOUND, 'Product not found');

  if (req.body.name !== undefined) product.name = req.body.name;
  if (req.body.image !== undefined) product.image = req.body.image || null;
  if (req.body.price !== undefined) product.price = req.body.price;
  if (req.body.categoryUniqueId !== undefined) product.categoryId = (await getCategoryId(req.body.categoryUniqueId))!;

  await product.save();
  const productWithCategory = await Product.findByPk(product.id, { include: [{ model: Category, as: 'category' }] });
  res.json({ success: true, data: productWithCategory });
}

export async function deleteProduct(req: Request, res: Response) {
  const deletedCount = await Product.destroy({ where: { uniqueId: req.params.uniqueId } });
  if (!deletedCount) throw new ApiError(StatusCodes.NOT_FOUND, 'Product not found');
  res.status(StatusCodes.NO_CONTENT).send();
}
