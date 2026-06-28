import { DataTypes, ForeignKey, InferAttributes, InferCreationAttributes, Model, CreationOptional, NonAttribute } from 'sequelize';
import { sequelize } from '../db/sequelize';
import { Category } from './category.model';

export class Product extends Model<InferAttributes<Product>, InferCreationAttributes<Product>> {
  declare id: CreationOptional<number>;
  declare uniqueId: CreationOptional<string>;
  declare name: string;
  declare image: string | null;
  declare price: number;
  declare categoryId: ForeignKey<Category['id']>;
  declare category?: NonAttribute<Category>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Product.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    uniqueId: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, allowNull: false, unique: true },
    name: { type: DataTypes.STRING(255), allowNull: false },
    image: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.DECIMAL(12, 2), allowNull: false, validate: { min: 0 } },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: 'products',
    indexes: [{ unique: true, fields: ['unique_id'] }, { fields: ['name'] }, { fields: ['price'] }, { fields: ['category_id'] }]
  }
);
