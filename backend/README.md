# Backend README - Product Management API

This backend is a Node.js, Express, TypeScript, PostgreSQL, and Sequelize API for the Product Management assignment.

It provides:

- User CRUD with encrypted passwords.
- Category CRUD with auto-generated unique IDs.
- Product CRUD with a required category relation.
- Product list API with server-side pagination, price sorting, and product/category search.
- Async bulk upload jobs for large CSV/XLSX product imports.
- Async CSV/XLSX report jobs for large product exports.

---

## Latest backend fix included

This backend now includes an Express 5-safe request validation fix for the product list API.

Issue fixed:

```text
500 Cannot set property query of #<IncomingMessage> which has only a getter
```

Cause:

```text
Express 5 exposes req.query as a getter-only property. The previous Joi validation middleware replaced req.query after validation, which caused Express to throw a 500 error.
```

Fix applied:

```text
backend/src/middleware/validate.middleware.ts
```

The validator now stores validated request parts in `req.validated` and does not assign a new object to `req.query`. The product controller reads validated query values through `getValidatedRequestPart()`.

Files updated for this fix:

```text
backend/src/middleware/validate.middleware.ts
backend/src/modules/products/product.controller.ts
```

The product list API now works with:

```text
GET /api/products?page=1&limit=10
GET /api/products?sortPrice=asc
GET /api/products?sortPrice=desc
GET /api/products?search=phone
GET /api/products?category=Electronics
```

---

## 1. Backend technology stack

```text
Runtime: Node.js 22.22.3+
Language: TypeScript
Framework: Express 5
ORM: Sequelize 6
Database: PostgreSQL
Validation: Joi
Password hashing: bcryptjs
File upload: Multer
CSV processing: csv-parser
XLSX processing/reporting: exceljs
Security middleware: Helmet, CORS, express-rate-limit
Development runner: tsx
```

---

## 2. Backend folder structure

```text
backend/
  .env.example
  package.json
  tsconfig.json
  storage/
    uploads/                 # Uploaded CSV/XLSX files
    reports/                 # Generated CSV/XLSX reports
  src/
    app.ts                   # Express app, middleware, routes
    server.ts                # API server bootstrap
    config/
      env.ts                 # Environment loading and validation/defaults
    db/
      sequelize.ts           # Sequelize PostgreSQL connection
    middleware/
      error.middleware.ts    # 404 and error response middleware
      upload.middleware.ts   # Multer upload config
      validate.middleware.ts # Joi request validation middleware
    models/
      user.model.ts          # User Sequelize model
      category.model.ts      # Category Sequelize model
      product.model.ts       # Product Sequelize model
      job.model.ts           # Background job Sequelize model
      index.ts               # Sequelize associations and exports
    modules/
      users/                 # User routes/controllers/validation
      categories/            # Category routes/controllers/validation
      products/              # Product routes/controllers/validation
      uploads/               # Bulk upload route/controller
      reports/               # Report route/controller
      jobs/                  # Job status route/controller
    scripts/
      sync-db.ts             # Creates/updates tables with sequelize.sync
      seed.ts                # Seeds admin user and sample categories
    workers/
      job.worker.ts          # Processes upload and report jobs
    utils/
      api-error.ts
      async-handler.ts
```

---

## 3. Start PostgreSQL

From the project root, run:

```bash
cd product-management-system
docker compose up -d
```

Default Docker database configuration:

```text
Host: localhost
Port: 5432
Database: product_management
Username: postgres
Password: postgres
```

Check that PostgreSQL is running:

```bash
docker ps
```

You should see a PostgreSQL container running.

---

## 4. Configure backend environment

Go to the backend folder:

```bash
cd backend
```

Create the backend `.env` file:

```bash
cp .env.example .env
```

Default `.env`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/product_management

PORT=4000
CORS_ORIGIN=http://localhost:4200
UPLOAD_DIR=storage/uploads
REPORT_DIR=storage/reports
JOB_POLL_INTERVAL_MS=3000
```

The backend supports two database configuration styles.

### Option A - use DATABASE_URL

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/product_management
```

### Option B - use individual DB variables

```env
DATABASE_URL=
DB_HOST=localhost
DB_PORT=5432
DB_NAME=product_management
DB_USER=postgres
DB_PASSWORD=postgres
```

If no database variables are provided, the backend falls back to the Docker defaults:

```text
postgres/postgres@localhost:5432/product_management
```

---

## 5. Install backend dependencies

Inside `backend/`:

```bash
npm install
```

For lockfile-exact install:

```bash
npm ci
```

---

## 6. Create database tables

Inside `backend/`:

```bash
npm run db:sync
```

This runs:

```text
src/scripts/sync-db.ts
```

It calls:

```ts
sequelize.sync({ alter: true })
```

This is suitable for the assignment/demo. For production, replace this with Sequelize CLI migrations.

Tables created:

```text
users
categories
products
jobs
```

---

## 7. Seed default data

Inside `backend/`:

```bash
npm run seed
```

Seed data includes:

```text
User:
  Email: admin@example.com
  Password: Admin@123

Categories:
  Electronics
  Furniture
```

The password is stored as a bcrypt hash in the database.

---

## 8. Run the backend API

Inside `backend/`:

```bash
npm run dev
```

API runs at:

```text
http://localhost:4000
```

Health check:

```bash
curl http://localhost:4000/health
```

Expected response:

```json
{
  "success": true,
  "message": "API is healthy"
}
```

---

## 9. Run the background worker

Open a second terminal and run:

```bash
cd backend
npm run worker
```

Keep this worker running while using uploads and reports.

The worker processes:

```text
Bulk upload jobs
Product report jobs
```

If the worker is not running, jobs will stay in `PENDING` or `PROCESSING` state.

---

## 10. Backend npm scripts

```json
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "worker": "tsx src/workers/job.worker.ts",
  "db:sync": "tsx src/scripts/sync-db.ts",
  "seed": "tsx src/scripts/seed.ts"
}
```

### Development API

```bash
npm run dev
```

### Development worker

```bash
npm run worker
```

### Production build

```bash
npm run build
npm start
```

For production, run API and worker as separate processes:

```bash
npm start
npm run worker
```

---

## 11. Database models

### User model

File:

```text
src/models/user.model.ts
```

Fields:

| Field | Description |
| --- | --- |
| `id` | Internal numeric primary key |
| `uniqueId` | Auto-generated UUID exposed to frontend/API |
| `email` | Unique email address |
| `passwordHash` | bcrypt-encrypted password |
| `createdAt` | Created timestamp |
| `updatedAt` | Updated timestamp |

### Category model

File:

```text
src/models/category.model.ts
```

Fields:

| Field | Description |
| --- | --- |
| `id` | Internal numeric primary key |
| `uniqueId` | Auto-generated UUID exposed to frontend/API |
| `name` | Unique category name |
| `createdAt` | Created timestamp |
| `updatedAt` | Updated timestamp |

### Product model

File:

```text
src/models/product.model.ts
```

Fields:

| Field | Description |
| --- | --- |
| `id` | Internal numeric primary key |
| `uniqueId` | Auto-generated UUID exposed to frontend/API |
| `name` | Product name |
| `image` | Optional image URL/path |
| `price` | Decimal product price |
| `categoryId` | Foreign key to category |
| `createdAt` | Created timestamp |
| `updatedAt` | Updated timestamp |

### Job model

File:

```text
src/models/job.model.ts
```

Used for background upload/report jobs.

Important fields:

| Field | Description |
| --- | --- |
| `uniqueId` | Job UUID returned to frontend |
| `type` | `BULK_UPLOAD` or `REPORT` |
| `status` | `PENDING`, `PROCESSING`, `COMPLETED`, `FAILED` |
| `payload` | JSON payload for file path/report filters |
| `totalRows` | Total rows processed |
| `successRows` | Successful rows |
| `failedRows` | Failed rows |
| `error` | Error message if failed |
| `resultFilePath` | Generated report path |

---

## 12. Sequelize associations

File:

```text
src/models/index.ts
```

Associations:

```ts
Category.hasMany(Product, {
  foreignKey: 'categoryId',
  as: 'products',
  onDelete: 'RESTRICT'
});

Product.belongsTo(Category, {
  foreignKey: 'categoryId',
  as: 'category'
});
```

Meaning:

```text
One category has many products.
One product belongs to one category.
```

---

## 13. API response pattern

Most successful responses use:

```json
{
  "success": true,
  "data": {}
}
```

List responses use:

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

Errors use the central error middleware and return a message with an HTTP status code.

---

## 14. Main API endpoints

Base URL:

```text
http://localhost:4000/api
```

### Users

```text
POST   /users
GET    /users
GET    /users/:uniqueId
PUT    /users/:uniqueId
DELETE /users/:uniqueId
```

Create user:

```bash
curl -X POST http://localhost:4000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test@123"}'
```

### Categories

```text
POST   /categories
GET    /categories
GET    /categories/:uniqueId
PUT    /categories/:uniqueId
DELETE /categories/:uniqueId
```

Create category:

```bash
curl -X POST http://localhost:4000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Mobiles"}'
```

### Products

```text
POST   /products
GET    /products
GET    /products/:uniqueId
PUT    /products/:uniqueId
DELETE /products/:uniqueId
```

Create product:

```bash
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Samsung Phone",
    "image":"https://example.com/samsung.jpg",
    "price":25000,
    "categoryUniqueId":"PASTE_CATEGORY_UNIQUE_ID"
  }'
```

Product list with pagination:

```bash
curl "http://localhost:4000/api/products?page=1&limit=10"
```

Product list sorted by price:

```bash
curl "http://localhost:4000/api/products?page=1&limit=10&sortPrice=asc"
curl "http://localhost:4000/api/products?page=1&limit=10&sortPrice=desc"
```

Search product and category names:

```bash
curl "http://localhost:4000/api/products?search=phone"
```

Filter by category name:

```bash
curl "http://localhost:4000/api/products?category=Electronics"
```

### Bulk upload

```text
POST /uploads/products
```

Upload sample CSV from project root:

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

Check job:

```bash
curl http://localhost:4000/api/jobs/PASTE_JOB_UNIQUE_ID
```

### Reports

Create CSV report:

```bash
curl -X POST "http://localhost:4000/api/reports/products?format=csv"
```

Create XLSX report:

```bash
curl -X POST "http://localhost:4000/api/reports/products?format=xlsx"
```

Check job:

```bash
curl http://localhost:4000/api/jobs/PASTE_JOB_UNIQUE_ID
```

Download report after job status is `COMPLETED`:

```bash
curl -L -o products-report.xlsx \
  http://localhost:4000/api/reports/products/PASTE_JOB_UNIQUE_ID/download
```

---

## 15. Bulk upload file format

CSV/XLSX columns:

```text
name,price,image,categoryName
```

Required:

```text
name
price
categoryName or category
```

Optional:

```text
image
```

Sample file:

```text
docs/sample-products.csv
```

Example:

```csv
name,price,image,categoryName
iPhone 15,79999,https://example.com/iphone.jpg,Electronics
Office Chair,5499,https://example.com/chair.jpg,Furniture
```

The upload worker creates the category automatically if it does not already exist.

---

## 16. How async upload/report avoids 504 timeout

For large uploads and large reports, the API does not process the entire task inside the HTTP request.

Flow:

```text
1. Client sends upload/report request.
2. API stores a Job row in PostgreSQL.
3. API immediately returns a jobUniqueId.
4. Worker process picks up the job.
5. Worker updates job status/progress in DB.
6. Frontend polls /api/jobs/:jobUniqueId.
7. Report files are downloaded only after COMPLETED status.
```

This prevents long HTTP requests and avoids reverse proxy timeout errors like `504 Gateway Timeout`.

---

## 17. Troubleshooting

### Product list API returns 500: cannot set property query

This ZIP includes the fix. The validation middleware no longer assigns to `req.query`.

Verify you are using the updated file:

```text
backend/src/middleware/validate.middleware.ts
```

The fixed middleware stores sanitized values here:

```ts
req.validated.query
```

The product controller reads them with:

```ts
getValidatedRequestPart(req, 'query')
```

After extracting the updated ZIP, restart the backend:

```bash
cd backend
npm run dev
```

Test product listing:

```bash
curl "http://localhost:4000/api/products?page=1&limit=10"
```

### DATABASE_URL is required

Use the fixed codebase and confirm `backend/.env` exists:

```bash
cd backend
cat .env
```

It should contain:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/product_management
```

### Cannot connect to PostgreSQL

From project root:

```bash
docker compose up -d
docker ps
```

Then from backend:

```bash
npm run db:sync
npm run dev
```

### Job stuck in pending

Start the worker:

```bash
cd backend
npm run worker
```

### CORS error

Check `backend/.env`:

```env
CORS_ORIGIN=http://localhost:4200
```

Then restart backend.

### Port already used

Backend default port is `4000`. Change it in:

```text
backend/.env
```

```env
PORT=4001
```

Also update frontend API URL in:

```text
frontend/src/environments/environment.ts
```
