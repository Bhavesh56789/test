import { bootstrapApplication } from '@angular/platform-browser';
import { provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { UsersComponent } from './app/features/users/users.component';
import { CategoriesComponent } from './app/features/categories/categories.component';
import { ProductsComponent } from './app/features/products/products.component';
import { UploadsComponent } from './app/features/uploads/uploads.component';
import { ReportsComponent } from './app/features/reports/reports.component';
const routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'users', component: UsersComponent },
    { path: 'categories', component: CategoriesComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'uploads', component: UploadsComponent },
    { path: 'reports', component: ReportsComponent }
];
bootstrapApplication(AppComponent, {
    providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideHttpClient(), provideRouter(routes)]
}).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map