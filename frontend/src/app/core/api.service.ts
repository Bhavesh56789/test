import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, NgZone } from '@angular/core';
import { map, Observable, OperatorFunction } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category, Job, ListResult, PaginationMeta, Product, User } from './models';

type UnknownRecord = Record<string, unknown>;

type ProductListParams = Record<string, string | number | undefined>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function firstArrayValue<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (!isRecord(value)) return [];

  const listKeys = ['data', 'items', 'rows', 'records', 'results', 'values'];
  for (const key of listKeys) {
    const nested = value[key];
    if (Array.isArray(nested)) return nested as T[];
  }

  return [];
}

function extractMeta(response: unknown, itemCount: number): PaginationMeta | undefined {
  const responseRecord = isRecord(response) ? response : undefined;
  const payload = responseRecord?.['data'];
  const payloadRecord = isRecord(payload) ? payload : undefined;
  const metaCandidate = responseRecord?.['meta'] ?? payloadRecord?.['meta'] ?? payloadRecord?.['pagination'];
  const hasPayloadTotals = Boolean(
    payloadRecord &&
      ('total' in payloadRecord || 'count' in payloadRecord || 'totalItems' in payloadRecord || 'page' in payloadRecord || 'limit' in payloadRecord)
  );

  if (!isRecord(metaCandidate) && !hasPayloadTotals) {
    return itemCount > 0 ? { page: 1, limit: itemCount, total: itemCount, totalPages: 1 } : undefined;
  }

  const metaRecord = isRecord(metaCandidate) ? metaCandidate : payloadRecord || {};

  const page = readNumber(metaRecord['page'] ?? metaRecord['currentPage'], 1);
  const limit = readNumber(metaRecord['limit'] ?? metaRecord['pageSize'] ?? itemCount, itemCount || 10);
  const total = readNumber(metaRecord['total'] ?? metaRecord['count'] ?? metaRecord['totalItems'], itemCount);
  const totalPages = readNumber(
    metaRecord['totalPages'] ?? metaRecord['pages'],
    limit > 0 ? Math.max(Math.ceil(total / limit), 1) : 1
  );

  return { page, limit, total, totalPages };
}

function normalizeList<T>(response: unknown): ListResult<T> {
  const responseRecord = isRecord(response) ? response : undefined;
  const payload = responseRecord?.['data'] ?? response;
  const payloadItems = firstArrayValue<T>(payload);
  const responseItems = firstArrayValue<T>(response);
  const items = payloadItems.length > 0 || Array.isArray(payload) ? payloadItems : responseItems;

  return {
    items,
    meta: extractMeta(response, items.length)
  };
}

function normalizeItem<T>(response: unknown): T {
  if (isRecord(response) && 'data' in response) return response['data'] as T;
  return response as T;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly apiUrl = environment.apiUrl.replace(/\/$/, '');

  constructor(
    private http: HttpClient,
    private zone: NgZone
  ) {}

  private runInAngularZone<T>(): OperatorFunction<T, T> {
    return (source) =>
      new Observable<T>((observer) => {
        const subscription = source.subscribe({
          next: (value) => this.zone.run(() => observer.next(value)),
          error: (error) => this.zone.run(() => observer.error(error)),
          complete: () => this.zone.run(() => observer.complete())
        });

        return () => subscription.unsubscribe();
      });
  }

  listUsers(): Observable<User[]> {
    return this.http.get<unknown>(`${this.apiUrl}/users`).pipe(map((res) => normalizeList<User>(res).items), this.runInAngularZone());
  }

  createUser(body: { email: string; password: string }): Observable<User> {
    return this.http.post<unknown>(`${this.apiUrl}/users`, body).pipe(map((res) => normalizeItem<User>(res)), this.runInAngularZone());
  }

  updateUser(id: string, body: Partial<{ email: string; password: string }>): Observable<User> {
    return this.http.put<unknown>(`${this.apiUrl}/users/${id}`, body).pipe(map((res) => normalizeItem<User>(res)), this.runInAngularZone());
  }

  deleteUser(id: string): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/users/${id}`).pipe(this.runInAngularZone());
  }

  listCategories(): Observable<Category[]> {
    return this.http.get<unknown>(`${this.apiUrl}/categories`).pipe(map((res) => normalizeList<Category>(res).items), this.runInAngularZone());
  }

  createCategory(body: { name: string }): Observable<Category> {
    return this.http.post<unknown>(`${this.apiUrl}/categories`, body).pipe(map((res) => normalizeItem<Category>(res)), this.runInAngularZone());
  }

  updateCategory(id: string, body: { name: string }): Observable<Category> {
    return this.http.put<unknown>(`${this.apiUrl}/categories/${id}`, body).pipe(map((res) => normalizeItem<Category>(res)), this.runInAngularZone());
  }

  deleteCategory(id: string): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/categories/${id}`).pipe(this.runInAngularZone());
  }

  listProducts(params: ProductListParams): Observable<ListResult<Product>> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    });

    return this.http.get<unknown>(`${this.apiUrl}/products`, { params: httpParams }).pipe(map((res) => normalizeList<Product>(res)), this.runInAngularZone());
  }

  createProduct(body: { name: string; image?: string; price: number; categoryUniqueId: string }): Observable<Product> {
    return this.http.post<unknown>(`${this.apiUrl}/products`, body).pipe(map((res) => normalizeItem<Product>(res)), this.runInAngularZone());
  }

  updateProduct(id: string, body: Partial<{ name: string; image: string; price: number; categoryUniqueId: string }>): Observable<Product> {
    return this.http.put<unknown>(`${this.apiUrl}/products/${id}`, body).pipe(map((res) => normalizeItem<Product>(res)), this.runInAngularZone());
  }

  deleteProduct(id: string): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/products/${id}`).pipe(this.runInAngularZone());
  }

  uploadProducts(file: File): Observable<{ jobUniqueId: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<unknown>(`${this.apiUrl}/uploads/products`, formData).pipe(map((res) => normalizeItem<{ jobUniqueId: string }>(res)), this.runInAngularZone());
  }

  createReport(params: { format: string; search?: string; category?: string; sortPrice?: string }): Observable<{ jobUniqueId: string }> {
    let httpParams = new HttpParams().set('format', params.format);
    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.category) httpParams = httpParams.set('category', params.category);
    if (params.sortPrice) httpParams = httpParams.set('sortPrice', params.sortPrice);
    return this.http.post<unknown>(`${this.apiUrl}/reports/products`, {}, { params: httpParams }).pipe(map((res) => normalizeItem<{ jobUniqueId: string }>(res)), this.runInAngularZone());
  }

  getJob(id: string): Observable<Job> {
    return this.http.get<unknown>(`${this.apiUrl}/jobs/${id}`).pipe(map((res) => normalizeItem<Job>(res)), this.runInAngularZone());
  }

  reportDownloadUrl(jobId: string): string {
    return `${this.apiUrl}/reports/products/${jobId}/download`;
  }

  getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiError = isRecord(error.error) ? error.error['message'] ?? error.error['error'] : undefined;
      return String(apiError || error.message || 'API request failed');
    }

    if (error instanceof Error) return error.message;
    return 'Something went wrong';
  }
}
