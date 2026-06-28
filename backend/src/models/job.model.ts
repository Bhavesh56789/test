import { DataTypes, InferAttributes, InferCreationAttributes, Model, CreationOptional } from 'sequelize';
import { sequelize } from '../db/sequelize';

export enum JobType {
  BULK_PRODUCT_UPLOAD = 'BULK_PRODUCT_UPLOAD',
  PRODUCT_REPORT = 'PRODUCT_REPORT'
}

export enum JobStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export class Job extends Model<InferAttributes<Job>, InferCreationAttributes<Job>> {
  declare id: CreationOptional<number>;
  declare uniqueId: CreationOptional<string>;
  declare type: JobType;
  declare status: CreationOptional<JobStatus>;
  declare inputFile: string | null;
  declare outputFile: string | null;
  declare totalRows: CreationOptional<number>;
  declare successRows: CreationOptional<number>;
  declare failedRows: CreationOptional<number>;
  declare error: string | null;
  declare meta: Record<string, unknown> | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Job.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    uniqueId: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, allowNull: false, unique: true },
    type: { type: DataTypes.ENUM(...Object.values(JobType)), allowNull: false },
    status: { type: DataTypes.ENUM(...Object.values(JobStatus)), allowNull: false, defaultValue: JobStatus.PENDING },
    inputFile: { type: DataTypes.TEXT, allowNull: true },
    outputFile: { type: DataTypes.TEXT, allowNull: true },
    totalRows: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    successRows: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    failedRows: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    error: { type: DataTypes.TEXT, allowNull: true },
    meta: { type: DataTypes.JSONB, allowNull: true },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: 'jobs',
    indexes: [{ unique: true, fields: ['unique_id'] }, { fields: ['type', 'status'] }]
  }
);
