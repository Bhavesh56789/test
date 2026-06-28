import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Category } from '../../models';
import { ApiError } from '../../utils/api-error';

export async function createCategory(req: Request, res: Response) {
  const category = await Category.create({ name: req.body.name });
  res.status(StatusCodes.CREATED).json({ success: true, data: category });
}

export async function listCategories(_req: Request, res: Response) {
  const categories = await Category.findAll({ order: [['name', 'ASC']] });
  res.json({ success: true, data: categories });
}

export async function getCategory(req: Request, res: Response) {
  const category = await Category.findOne({ where: { uniqueId: req.params.uniqueId } });
  if (!category) throw new ApiError(StatusCodes.NOT_FOUND, 'Category not found');
  res.json({ success: true, data: category });
}

export async function updateCategory(req: Request, res: Response) {
  const category = await Category.findOne({ where: { uniqueId: req.params.uniqueId } });
  if (!category) throw new ApiError(StatusCodes.NOT_FOUND, 'Category not found');
  category.name = req.body.name;
  await category.save();
  res.json({ success: true, data: category });
}

export async function deleteCategory(req: Request, res: Response) {
  const deletedCount = await Category.destroy({ where: { uniqueId: req.params.uniqueId } });
  if (!deletedCount) throw new ApiError(StatusCodes.NOT_FOUND, 'Category not found');
  res.status(StatusCodes.NO_CONTENT).send();
}
