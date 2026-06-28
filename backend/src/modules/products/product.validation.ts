import Joi from 'joi';

export const createProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150).required(),
  image: Joi.string().allow('', null).optional(),
  price: Joi.number().precision(2).min(0).required(),
  categoryUniqueId: Joi.string().uuid().required()
});

export const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150).optional(),
  image: Joi.string().allow('', null).optional(),
  price: Joi.number().precision(2).min(0).optional(),
  categoryUniqueId: Joi.string().uuid().optional()
}).min(1);

export const listProductQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sortPrice: Joi.string().valid('asc', 'desc').optional(),
  search: Joi.string().allow('').optional(),
  category: Joi.string().allow('').optional()
});
