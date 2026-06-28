# Frontend README - Product Management Angular App

This frontend is an Angular standalone-component application for the Product Management assignment.

It provides UI screens for:

- User CRUD.
- Category CRUD.
- Product CRUD.
- Product list pagination, sorting, and search.
- Bulk product upload.
- Async CSV/XLSX report generation and download.

---

## 1. Frontend technology stack

```text
Framework: Angular 22
Language: TypeScript
Routing: Angular Router
Forms: Angular FormsModule with ngModel
HTTP: Angular HttpClient
Async state: RxJS
Build system: @angular/build
Styling: Plain CSS
```

Required runtime:

```text
Node.js >= 22.22.3
npm >= 10
```

Check versions:

```bash
node -v
npm -v
```

---

## 2. Frontend folder structure

```text
frontend/
  angular.json
  package.json
  tsconfig.json
  tsconfig.app.json
  src/
    index.html
    main.ts                         # Angular bootstrap and routes
    styles.css                      # Global styles
    environments/
      environment.ts                # Backend API base URL
    app/
      app.component.ts              # Top navigation and router outlet
      core/
        api.service.ts              # All API calls and response normalization
        models.ts                   # TypeScript interfaces
      features/
        users/
          users.component.ts        # User CRUD UI
        categories/
          categories.component.ts   # Category CRUD UI
        products/
          products.component.ts     # Product CRUD/list/filter UI
        uploads/
          uploads.component.ts      # Bulk upload UI and job polling
        reports/
          reports.component.ts      # Report generation UI and job polling
```

---

## 3. Important frontend fixes included

This version includes two UI fixes for the issue where the Network tab shows HTTP 200 responses, but the tab keeps showing `Loading...` until you click a button or type in a form.

### Fix 1 - Angular change detection

Files updated:

```text
frontend/src/main.ts
frontend/src/app/core/api.service.ts
```

The app now explicitly enables zone-based change detection with:

```ts
provideZoneChangeDetection({ eventCoalescing: true })
```

The API service also emits HTTP success and error callbacks inside `NgZone`, so Users, Categories, Products, Bulk Upload, and Reports update immediately after API responses.

### Fix 2 - API response normalization

The frontend previously expected every list API response to be exactly:

```json
{
  "success": true,
  "data": []
}
```

If the browser network tab showed data but the UI stayed blank, the problem was usually response-shape handling or silent template errors.

The updated frontend now fixes that by:

- Normalizing API list responses in `src/app/core/api.service.ts`.
- Supporting common list shapes such as:

```json
{ "data": [] }
{ "data": { "rows": [] } }
{ "data": { "items": [] } }
{ "items": [] }
{ "rows": [] }
```

- Reading pagination metadata from either top-level `meta`, nested `data.meta`, nested `data.pagination`, or count-style fields.
- Adding loading states.
- Adding error messages.
- Adding empty-table messages.
- Using safe product category rendering so missing nested category data does not break the product table.

Main changed file:

```text
frontend/src/app/core/api.service.ts
```

---

## 4. Configure backend API URL

File:

```text
frontend/src/environments/environment.ts
```

Default:

```ts
export const environment = {
  apiUrl: 'http://localhost:4000/api'
};
```

Change this only if the backend runs on another host/port.

Example:

```ts
export const environment = {
  apiUrl: 'http://localhost:4001/api'
};
```

---

## 5. Start backend before frontend

The frontend needs the backend running first.

From project root:

```bash
docker compose up -d
```

Then terminal 1:

```bash
cd backend
cp .env.example .env
npm install
npm run db:sync
npm run seed
npm run dev
```

Terminal 2:

```bash
cd backend
npm run worker
```

Check backend:

```bash
curl http://localhost:4000/health
```

Expected:

```json
{
  "success": true,
  "message": "API is healthy"
}
```

---

## 6. Install frontend dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

For exact lockfile install:

```bash
npm ci
```

---

## 7. Run frontend in development

Inside `frontend/`:

```bash
npm start
```

Angular runs at:

```text
http://localhost:4200
```

The browser may open automatically. If not, open the URL manually.

---

## 8. Frontend routes and tabs

Routes are configured in:

```text
frontend/src/main.ts
```

Routes:

```text
/products     Product CRUD, pagination, sorting, search
/categories   Category CRUD
/users        User CRUD
/uploads      Bulk product upload
/reports      Product report generation/download
```

Top navigation is defined in:

```text
frontend/src/app/app.component.ts
```

---

## 9. How to use each tab

### Products tab

Use this tab to:

- Create products.
- Update products.
- Delete products.
- View products with server-side pagination.
- Sort products by price ascending or descending.
- Search by product name or category name.
- Filter by category.

Before creating a product, create a category in the Categories tab.

Product fields:

```text
Product name
Image URL
Price
Category
```

Product API query examples used by the UI:

```text
GET /api/products?page=1&limit=10
GET /api/products?page=1&limit=10&sortPrice=asc
GET /api/products?page=1&limit=10&sortPrice=desc
GET /api/products?page=1&limit=10&search=phone
GET /api/products?page=1&limit=10&category=Electronics
```

### Categories tab

Use this tab to:

- Create categories.
- View categories.
- Update categories.
- Delete categories.

The backend auto-generates `uniqueId` for every category.

### Users tab

Use this tab to:

- Create users.
- View users.
- Update users.
- Delete users.

User fields:

```text
Email
Password
```

Password is encrypted in the backend with bcrypt. The UI never displays password hashes.

When editing a user, leave the password field blank if you do not want to change the password.

### Bulk Upload tab

Use this tab to upload a large product CSV/XLSX file without 504 timeout errors.

Accepted file types:

```text
.csv
.xlsx
.xls
```

Expected columns:

```text
name,price,image,categoryName
```

Sample file:

```text
docs/sample-products.csv
```

Flow:

```text
1. Select CSV/XLSX file.
2. Click Upload.
3. Backend returns jobUniqueId immediately.
4. Frontend polls the job endpoint.
5. Worker imports products in the background.
6. UI shows total, success, and failed row counts.
```

### Reports tab

Use this tab to generate CSV/XLSX product reports without 504 timeout errors.

Supported formats:

```text
CSV
XLSX
```

Optional filters:

```text
Search product/category
Category filter
Sort price asc/desc
```

Flow:

```text
1. Select report format.
2. Add optional filters.
3. Click Generate Report.
4. Backend returns jobUniqueId immediately.
5. Frontend polls job status.
6. Download link appears when status is COMPLETED.
```

---

## 10. Frontend API service details

File:

```text
frontend/src/app/core/api.service.ts
```

Responsibilities:

- Stores backend API base URL.
- Sends all HTTP requests through `HttpClient`.
- Converts list API responses into arrays for UI components.
- Converts product list response into:

```ts
{
  items: Product[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

- Extracts API error messages for display.
- Generates report download URLs.

Important methods:

```ts
listUsers()
createUser()
updateUser()
deleteUser()

listCategories()
createCategory()
updateCategory()
deleteCategory()

listProducts()
createProduct()
updateProduct()
deleteProduct()

uploadProducts()
createReport()
getJob()
reportDownloadUrl()
getErrorMessage()
```

---

## 11. Build frontend for production

Inside `frontend/`:

```bash
npm run build
```

Build output:

```text
frontend/dist/product-management-frontend
```

Deploy the files in this folder to your static hosting server.

Make sure `environment.ts` points to the correct backend API before building.

---

## 12. Troubleshooting

### API returns 200 but the UI stays loading until I click or type

This version includes the change-detection fix in `src/main.ts` and `src/app/core/api.service.ts`. After replacing the files, fully restart Angular:

```bash
Ctrl + C
npm start
```

Also hard refresh the browser:

```text
Windows/Linux: Ctrl + F5
macOS: Cmd + Shift + R
```

If it still happens, confirm these files contain the updated logic:

```text
frontend/src/main.ts                    # provideZoneChangeDetection
frontend/src/app/core/api.service.ts    # NgZone wrapper around HTTP callbacks
```

### API returns data but UI is blank

This version includes response normalization, change-detection handling, and visible errors. If the UI is still blank:

1. Open browser DevTools.
2. Check the Console tab for Angular errors.
3. Check Network tab response shape.
4. Confirm the response includes either `data`, `items`, `rows`, `records`, or `results`.
5. Confirm backend URL is correct in:

```text
frontend/src/environments/environment.ts
```

6. Restart Angular after changing environment files:

```bash
Ctrl + C
npm start
```

### CORS error

In backend `.env`, confirm:

```env
CORS_ORIGIN=http://localhost:4200
```

Restart backend:

```bash
npm run dev
```

### Cannot connect to API

Check backend health:

```bash
curl http://localhost:4000/health
```

Check frontend environment:

```ts
apiUrl: 'http://localhost:4000/api'
```

### Angular command fails because of Node version

Check Node:

```bash
node -v
```

Use Node.js `22.22.3+`, `24.15.0+`, or a newer compatible version.

### Upload/report job does not progress

Start the backend worker:

```bash
cd backend
npm run worker
```

### Empty Products tab

Create products manually or use bulk upload.

Recommended order:

```text
1. Start backend API.
2. Start backend worker.
3. Create categories.
4. Create products or upload sample CSV.
5. Refresh Products tab.
```
