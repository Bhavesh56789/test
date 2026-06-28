# API Documentation

Base URL:

```text
http://localhost:4000/api
```

The backend uses Node.js, Express, TypeScript, PostgreSQL, and Sequelize.

Most successful responses follow this shape:

```json
{
  "success": true,
  "data": {}
}
```

List responses follow this shape:

```json
{
  "success": true,
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

The Angular frontend now normalizes list responses in `frontend/src/app/core/api.service.ts`, so the UI can safely render data even if list payloads are nested as `data.rows`, `data.items`, `rows`, or `items`.


Express 5 compatibility note: the product-list query validation no longer assigns to `req.query`. Validated query values are stored on `req.validated.query`, which prevents the 500 error `Cannot set property query of #<IncomingMessage> which has only a getter`.

---

## Users

### Create user

```text
POST /users
```

Body:

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

Password is stored as a bcrypt hash in `passwordHash`; the plain password is never returned by list/get/update endpoints.

### List users

```text
GET /users
```

### Get user

```text
GET /users/:uniqueId
```

### Update user

```text
PUT /users/:uniqueId
```

Body:

```json
{
  "email": "new@example.com",
  "password": "NewPass@123"
}
```

Send only `email` if the password should not be changed.

### Delete user

```text
DELETE /users/:uniqueId
```

---

## Categories

### Create category

```text
POST /categories
```

Body:

```json
{
  "name": "Electronics"
}
```

### List categories

```text
GET /categories
```

### Get category

```text
GET /categories/:uniqueId
```

### Update category

```text
PUT /categories/:uniqueId
```

Body:

```json
{
  "name": "Updated Electronics"
}
```

### Delete category

```text
DELETE /categories/:uniqueId
```

---

## Products

### Create product

```text
POST /products
```

Body:

```json
{
  "name": "iPhone 15",
  "image": "https://example.com/iphone.jpg",
  "price": 79999,
  "categoryUniqueId": "category-uuid-here"
}
```

### Product list with pagination, sorting, and search

```text
GET /products?page=1&limit=10&sortPrice=asc&search=phone&category=Electronics
```

Query params:

| Param | Description |
| --- | --- |
| `page` | Page number, starts from 1 |
| `limit` | Page size, max 100 |
| `sortPrice` | `asc` or `desc` |
| `search` | Searches product name and category name |
| `category` | Filters by category name |

Example:

```bash
curl "http://localhost:4000/api/products?page=1&limit=10&sortPrice=asc&search=phone&category=Electronics"
```

### Get product

```text
GET /products/:uniqueId
```

### Update product

```text
PUT /products/:uniqueId
```

Body:

```json
{
  "name": "Updated iPhone",
  "image": "https://example.com/updated.jpg",
  "price": 74999,
  "categoryUniqueId": "category-uuid-here"
}
```

### Delete product

```text
DELETE /products/:uniqueId
```

---

## Bulk Upload

```text
POST /uploads/products
```

Form data:

| Field | Type |
| --- | --- |
| `file` | CSV/XLSX file |

CSV/XLSX columns:

| Column | Required | Description |
| --- | --- | --- |
| `name` | Yes | Product name |
| `price` | Yes | Product price |
| `image` | No | Image URL/path |
| `categoryName` or `category` | Yes | Category name; created if it does not exist |

The API returns immediately with a `jobUniqueId`. The worker processes the file asynchronously.

Example:

```bash
curl -X POST http://localhost:4000/api/uploads/products \
  -F "file=@docs/sample-products.csv"
```

Response:

```json
{
  "success": true,
  "data": {
    "jobUniqueId": "..."
  }
}
```

---

## Jobs

### Check job status

```text
GET /jobs/:jobUniqueId
```

Response:

```json
{
  "success": true,
  "data": {
    "uniqueId": "...",
    "type": "BULK_UPLOAD",
    "status": "COMPLETED",
    "totalRows": 1000,
    "successRows": 998,
    "failedRows": 2,
    "error": null
  }
}
```

Statuses:

```text
PENDING
PROCESSING
COMPLETED
FAILED
```

---

## Reports

### Start product report

```text
POST /reports/products?format=csv&search=phone&category=Electronics&sortPrice=asc
```

Supported formats:

```text
csv
xlsx
```

The API returns immediately with a `jobUniqueId`.

Example:

```bash
curl -X POST "http://localhost:4000/api/reports/products?format=xlsx&sortPrice=asc"
```

### Download report

```text
GET /reports/products/:jobUniqueId/download
```

Download works only after the job status is `COMPLETED`.

Example:

```bash
curl -L -o products-report.xlsx \
  http://localhost:4000/api/reports/products/PASTE_JOB_UNIQUE_ID/download
```

---

## Backend setup commands

```bash
cd backend
cp .env.example .env
npm install
npm run db:sync
npm run seed
npm run dev
```

Worker:

```bash
cd backend
npm run worker
```

Frontend:

```bash
cd frontend
npm install
npm start
```

---

## More documentation

```text
backend/README.md
frontend/README.md
```
