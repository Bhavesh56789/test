import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function readNumber(value, fallback) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
function firstArrayValue(value) {
    if (Array.isArray(value))
        return value;
    if (!isRecord(value))
        return [];
    const listKeys = ['data', 'items', 'rows', 'records', 'results', 'values'];
    for (const key of listKeys) {
        const nested = value[key];
        if (Array.isArray(nested))
            return nested;
    }
    return [];
}
function extractMeta(response, itemCount) {
    const responseRecord = isRecord(response) ? response : undefined;
    const payload = responseRecord?.['data'];
    const payloadRecord = isRecord(payload) ? payload : undefined;
    const metaCandidate = responseRecord?.['meta'] ?? payloadRecord?.['meta'] ?? payloadRecord?.['pagination'];
    const hasPayloadTotals = Boolean(payloadRecord &&
        ('total' in payloadRecord || 'count' in payloadRecord || 'totalItems' in payloadRecord || 'page' in payloadRecord || 'limit' in payloadRecord));
    if (!isRecord(metaCandidate) && !hasPayloadTotals) {
        return itemCount > 0 ? { page: 1, limit: itemCount, total: itemCount, totalPages: 1 } : undefined;
    }
    const metaRecord = isRecord(metaCandidate) ? metaCandidate : payloadRecord || {};
    const page = readNumber(metaRecord['page'] ?? metaRecord['currentPage'], 1);
    const limit = readNumber(metaRecord['limit'] ?? metaRecord['pageSize'] ?? itemCount, itemCount || 10);
    const total = readNumber(metaRecord['total'] ?? metaRecord['count'] ?? metaRecord['totalItems'], itemCount);
    const totalPages = readNumber(metaRecord['totalPages'] ?? metaRecord['pages'], limit > 0 ? Math.max(Math.ceil(total / limit), 1) : 1);
    return { page, limit, total, totalPages };
}
function normalizeList(response) {
    const responseRecord = isRecord(response) ? response : undefined;
    const payload = responseRecord?.['data'] ?? response;
    const payloadItems = firstArrayValue(payload);
    const responseItems = firstArrayValue(response);
    const items = payloadItems.length > 0 || Array.isArray(payload) ? payloadItems : responseItems;
    return {
        items,
        meta: extractMeta(response, items.length)
    };
}
function normalizeItem(response) {
    if (isRecord(response) && 'data' in response)
        return response['data'];
    return response;
}
export class ApiService {
    constructor(http, zone) {
        this.http = http;
        this.zone = zone;
        this.apiUrl = environment.apiUrl.replace(/\/$/, '');
    }
    runInAngularZone() {
        return (source) => new Observable((observer) => {
            const subscription = source.subscribe({
                next: (value) => this.zone.run(() => observer.next(value)),
                error: (error) => this.zone.run(() => observer.error(error)),
                complete: () => this.zone.run(() => observer.complete())
            });
            return () => subscription.unsubscribe();
        });
    }
    listUsers() {
        return this.http.get(`${this.apiUrl}/users`).pipe(map((res) => normalizeList(res).items), this.runInAngularZone());
    }
    createUser(body) {
        return this.http.post(`${this.apiUrl}/users`, body).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    updateUser(id, body) {
        return this.http.put(`${this.apiUrl}/users/${id}`, body).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    deleteUser(id) {
        return this.http.delete(`${this.apiUrl}/users/${id}`).pipe(this.runInAngularZone());
    }
    listCategories() {
        return this.http.get(`${this.apiUrl}/categories`).pipe(map((res) => normalizeList(res).items), this.runInAngularZone());
    }
    createCategory(body) {
        return this.http.post(`${this.apiUrl}/categories`, body).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    updateCategory(id, body) {
        return this.http.put(`${this.apiUrl}/categories/${id}`, body).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    deleteCategory(id) {
        return this.http.delete(`${this.apiUrl}/categories/${id}`).pipe(this.runInAngularZone());
    }
    listProducts(params) {
        let httpParams = new HttpParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== '')
                httpParams = httpParams.set(key, String(value));
        });
        return this.http.get(`${this.apiUrl}/products`, { params: httpParams }).pipe(map((res) => normalizeList(res)), this.runInAngularZone());
    }
    createProduct(body) {
        return this.http.post(`${this.apiUrl}/products`, body).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    updateProduct(id, body) {
        return this.http.put(`${this.apiUrl}/products/${id}`, body).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    deleteProduct(id) {
        return this.http.delete(`${this.apiUrl}/products/${id}`).pipe(this.runInAngularZone());
    }
    uploadProducts(file) {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post(`${this.apiUrl}/uploads/products`, formData).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    createReport(params) {
        let httpParams = new HttpParams().set('format', params.format);
        if (params.search)
            httpParams = httpParams.set('search', params.search);
        if (params.category)
            httpParams = httpParams.set('category', params.category);
        if (params.sortPrice)
            httpParams = httpParams.set('sortPrice', params.sortPrice);
        return this.http.post(`${this.apiUrl}/reports/products`, {}, { params: httpParams }).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    getJob(id) {
        return this.http.get(`${this.apiUrl}/jobs/${id}`).pipe(map((res) => normalizeItem(res)), this.runInAngularZone());
    }
    reportDownloadUrl(jobId) {
        return `${this.apiUrl}/reports/products/${jobId}/download`;
    }
    getErrorMessage(error) {
        if (error instanceof HttpErrorResponse) {
            const apiError = isRecord(error.error) ? error.error['message'] ?? error.error['error'] : undefined;
            return String(apiError || error.message || 'API request failed');
        }
        if (error instanceof Error)
            return error.message;
        return 'Something went wrong';
    }
    static { this.ɵfac = function ApiService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ApiService)(i0.ɵɵinject(i1.HttpClient), i0.ɵɵinject(i0.NgZone)); }; }
    static { this.ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ApiService, factory: ApiService.ɵfac, providedIn: 'root' }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ApiService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.HttpClient }, { type: i0.NgZone }], null); })();
//# sourceMappingURL=api.service.js.map