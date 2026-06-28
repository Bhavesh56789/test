import { sequelize } from '../db/sequelize';
import { User } from './user.model';
import { Category } from './category.model';
import { Product } from './product.model';
import { Job, JobStatus, JobType } from './job.model';

Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products', onDelete: 'RESTRICT' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

export { sequelize, User, Category, Product, Job, JobStatus, JobType };
