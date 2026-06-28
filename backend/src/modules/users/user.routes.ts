import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler';
import { validate } from '../../middleware/validate.middleware';
import { createUserSchema, updateUserSchema } from './user.validation';
import { createUser, deleteUser, getUser, listUsers, updateUser } from './user.controller';

export const userRouter = Router();
userRouter.post('/', validate(createUserSchema), asyncHandler(createUser));
userRouter.get('/', asyncHandler(listUsers));
userRouter.get('/:uniqueId', asyncHandler(getUser));
userRouter.put('/:uniqueId', validate(updateUserSchema), asyncHandler(updateUser));
userRouter.delete('/:uniqueId', asyncHandler(deleteUser));
