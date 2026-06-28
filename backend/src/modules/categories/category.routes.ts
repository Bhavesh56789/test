import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler';
import { validate } from '../../middleware/validate.middleware';
import { createCategorySchema, updateCategorySchema } from './category.validation';
import { createCategory, deleteCategory, getCategory, listCategories, updateCategory } from './category.controller';

export const categoryRouter = Router();
categoryRouter.post('/', validate(createCategorySchema), asyncHandler(createCategory));
categoryRouter.get('/', asyncHandler(listCategories));
categoryRouter.get('/:uniqueId', asyncHandler(getCategory));
categoryRouter.put('/:uniqueId', validate(updateCategorySchema), asyncHandler(updateCategory));
categoryRouter.delete('/:uniqueId', asyncHandler(deleteCategory));
