import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { StatusCodes } from 'http-status-codes';
import { User } from '../../models';
import { ApiError } from '../../utils/api-error';

const publicUserAttributes = ['id', 'uniqueId', 'email', 'createdAt', 'updatedAt'];

export async function createUser(req: Request, res: Response) {
  const passwordHash = await bcrypt.hash(req.body.password, 12);
  const user = await User.create({ email: req.body.email, passwordHash });
  res.status(StatusCodes.CREATED).json({ success: true, data: user.toJSON() });
}

export async function listUsers(_req: Request, res: Response) {
  const users = await User.findAll({ attributes: publicUserAttributes, order: [['createdAt', 'DESC']] });
  res.json({ success: true, data: users });
}

export async function getUser(req: Request, res: Response) {
  const user = await User.findOne({ where: { uniqueId: req.params.uniqueId }, attributes: publicUserAttributes });
  if (!user) throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
  res.json({ success: true, data: user });
}

export async function updateUser(req: Request, res: Response) {
  const user = await User.findOne({ where: { uniqueId: req.params.uniqueId } });
  if (!user) throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');

  if (req.body.email) user.email = req.body.email;
  if (req.body.password) user.passwordHash = await bcrypt.hash(req.body.password, 12);
  await user.save();

  const freshUser = await User.findByPk(user.id, { attributes: publicUserAttributes });
  res.json({ success: true, data: freshUser });
}

export async function deleteUser(req: Request, res: Response) {
  const deletedCount = await User.destroy({ where: { uniqueId: req.params.uniqueId } });
  if (!deletedCount) throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
  res.status(StatusCodes.NO_CONTENT).send();
}
