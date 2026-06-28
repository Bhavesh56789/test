# Product Management System

Complete assignment-ready codebase using:

- Angular frontend.
- Node.js + Express + TypeScript backend.
- PostgreSQL RDBMS.
- Sequelize ORM.
- Async background jobs for large product uploads and report generation.

---

## Latest update in this ZIP

This version includes the Express 5 product-list API fix, the frontend loading/rendering fix, and separate documentation for backend and frontend.

Backend fix summary:

- Fixed the product list API 500 error: `Cannot set property query of #<IncomingMessage> which has only a getter`.
- Updated `backend/src/middleware/validate.middleware.ts` so Joi validation no longer assigns to `req.query`.
- Updated `backend/src/modules/products/product.controller.ts` so pagination/sort/search use the safely validated query values.

Frontend fix summary:

- `frontend/src/main.ts` now enables zone-based change detection explicitly.
- `frontend/src/app/core/api.service.ts` now emits HTTP callbacks inside Angular's zone and normalizes list API responses before components render them.
- Users, categories, products, uploads, and reports tabs now show loading states, error states, and empty states.
- Product table uses safe category rendering to avoid blank UI caused by missing nested category data.
- User edit now avoids sending an empty password unless the password is actually changed.

New documentation:

```text
backend/README.md    # Backend setup, code details, DB details, APIs, worker, troubleshooting
frontend/README.md   # Frontend setup, code details, UI usage, API binding, troubleshooting
```

---

## Features covered

1. User CRUD with email and encrypted password.
2. Category CRUD with auto-generated unique ID.
3. Product CRUD with auto-generated unique ID and required category relation.
4. Product list API with server-side pagination.
5. Product list API sorting by price ascending/descending.
6. Product list API search by product name and category name.
7. Bulk product upload without request timeout using asynchronous job processing.
8. Product report generation without request timeout using asynchronous job processing.
9. CSV and XLSX upload/report support.

---

## Project structure

```text
product-management-system/
  README.md
  docker-compose.yml
  backend/
    README.md
    .env.example
    package.json
    src/
    storage/
  frontend/
    README.md
    package.json
    src/
  docs/
    API.md
    sample-products.csv
```

---

## Prerequisites

Install:

```text
Node.js >= 22.22.3
npm >= 10
Docker Desktop
```

Check:

```bash
node -v
npm -v
docker -v
```

---

## Complete local running steps

### 1. Start PostgreSQL

From project root:

```bash
docker compose up -d
```

Default DB:

```text
postgresql://postgres:postgres@localhost:5432/product_management
```

### 2. Start backend API

Terminal 1:

```bash
cd backend
cp .env.example .env
npm install
npm run db:sync
npm run seed
npm run dev
```

Backend URL:

```text
http://localhost:4000
```

Health check:

```bash
curl http://localhost:4000/health
```

### 3. Start backend worker

Terminal 2:

```bash
cd backend
npm run worker
```

The worker is required for:

```text
Bulk product upload
CSV/XLSX report generation
```

### 4. Start frontend

Terminal 3:

```bash
cd frontend
npm install
npm start
```

Frontend URL:

```text
http://localhost:4200
```

---

## How to use the app

Open:

```text
http://localhost:4200
```

Tabs:

```text
Products
Categories
Users
Bulk Upload
Reports
```

Recommended demo order:

```text
1. Open Categories tab and create a category.
2. Open Products tab and create products under that category.
3. Use product search, category filter, price sorting, and pagination.
4. Open Users tab and create/update users.
5. Open Bulk Upload tab and upload docs/sample-products.csv.
6. Open Reports tab and generate CSV/XLSX reports.
```

---

## Seed data

After running:

```bash
npm run seed
```

You get:

```text
User:
  Email: admin@example.com
  Password: Admin@123

Categories:
  Electronics
  Furniture
```

This assignment implementation stores encrypted user passwords but does not include JWT login/authentication because authentication was not requested.

---

## Product upload sample

Sample file:

```text
docs/sample-products.csv
```

Format:

```csv
name,price,image,categoryName
iPhone 15,79999,https://example.com/iphone.jpg,Electronics
Office Chair,5499,https://example.com/chair.jpg,Furniture
```

---

## Important docs

Read these next:

```text
backend/README.md
frontend/README.md
docs/API.md
```

---

## Stop the project

Stop Angular/backend terminals with:

```text
Ctrl + C
```

Stop PostgreSQL:

```bash
docker compose down
```

Stop PostgreSQL and delete DB data:

```bash
docker compose down -v
```

Use `-v` only when you want to remove all database data.
