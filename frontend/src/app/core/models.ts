export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success?: boolean;
  data: T;
  message?: string;
  meta?: PaginationMeta;
  error?: string;
}

export interface ListResult<T> {
  items: T[];
  meta?: PaginationMeta;
}

export interface User {
  uniqueId: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  uniqueId: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Product {
  uniqueId: string;
  name: string;
  image?: string | null;
  price: number | string;
  category?: Category | null;
  Category?: Category | null;
  categoryName?: string;
  categoryUniqueId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Job {
  uniqueId: string;
  type: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  totalRows: number;
  successRows: number;
  failedRows: number;
  error?: string | null;
  resultFilePath?: string | null;
}
