import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler';
import { validate } from '../../middleware/validate.middleware';
import { createProductSchema, listProductQuerySchema, updateProductSchema } from './product.validation';
import { createProduct, deleteProduct, getProduct, listProducts, updateProduct } from './product.controller';

export const productRouter = Router();
productRouter.post('/', validate(createProductSchema), asyncHandler(createProduct));
productRouter.get('/', validate(listProductQuerySchema, 'query'), asyncHandler(listProducts));
productRouter.get('/:uniqueId', asyncHandler(getProduct));
productRouter.put('/:uniqueId', validate(updateProductSchema), asyncHandler(updateProduct));
productRouter.delete('/:uniqueId', asyncHandler(deleteProduct));
