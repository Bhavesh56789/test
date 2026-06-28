import { DataTypes, InferAttributes, InferCreationAttributes, Model, CreationOptional, NonAttribute } from 'sequelize';
import { sequelize } from '../db/sequelize';
import type { Product } from './product.model';

export class Category extends Model<InferAttributes<Category>, InferCreationAttributes<Category>> {
  declare id: CreationOptional<number>;
  declare uniqueId: CreationOptional<string>;
  declare name: string;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare products?: NonAttribute<Product[]>;
}

Category.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    uniqueId: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, allowNull: false, unique: true },
    name: { type: DataTypes.STRING(255), allowNull: false, unique: true },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: 'categories',
    indexes: [{ unique: true, fields: ['unique_id'] }, { unique: true, fields: ['name'] }]
  }
);
