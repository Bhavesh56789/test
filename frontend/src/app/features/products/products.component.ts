import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { ApiService } from '../../core/api.service';
import { Category, Product } from '../../core/models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Product CRUD</h2>
      <p class="small">
        Every product must belong to a category. Create at least one category
        before creating products.
      </p>

      <div class="grid">
        <input
          [(ngModel)]="form.name"
          placeholder="Product name"
        />

        <input
          [(ngModel)]="form.image"
          placeholder="Image URL"
        />

        <input
          [(ngModel)]="form.price"
          placeholder="Price"
          type="number"
          min="0"
          step="0.01"
        />

        <select [(ngModel)]="form.categoryUniqueId">
          <option value="">Select category</option>

          <option
            *ngFor="let category of categories; trackBy: trackByCategoryId"
            [value]="category.uniqueId"
          >
            {{ category.name }}
          </option>
        </select>

        <button
          type="button"
          (click)="save()"
          [disabled]="saving || categories.length === 0"
        >
          {{
            saving
              ? 'Saving...'
              : (editingId ? 'Update Product' : 'Create Product')
          }}
        </button>

        <button
          type="button"
          class="secondary"
          (click)="reset()"
        >
          Reset
        </button>
      </div>

      <p *ngIf="categories.length === 0" class="small">
        No categories are loaded. Go to the Categories tab and create one
        first.
      </p>

      <p *ngIf="errorMessage" class="error">
        {{ errorMessage }}
      </p>
    </div>

    <div class="card">
      <h2>Product List API Filters</h2>

      <div class="grid">
        <input
          [(ngModel)]="filters.search"
          placeholder="Search product/category"
          (keyup.enter)="applyFilters()"
        />

        <input
          [(ngModel)]="filters.category"
          placeholder="Category search"
          (keyup.enter)="applyFilters()"
        />

        <select
          [(ngModel)]="filters.sortPrice"
          (change)="applyFilters()"
        >
          <option value="">Latest first</option>
          <option value="asc">Price ascending</option>
          <option value="desc">Price descending</option>
        </select>

        <button
          type="button"
          (click)="applyFilters()"
        >
          Apply
        </button>

        <button
          type="button"
          class="secondary"
          (click)="clearFilters()"
        >
          Clear
        </button>
      </div>
    </div>

    <div class="card">
      <div class="table-header">
        <h3>Products</h3>

        <button
          type="button"
          class="secondary"
          (click)="load()"
          [disabled]="loading"
        >
          Refresh
        </button>
      </div>

      <p *ngIf="loading" class="small">
        Loading products...
      </p>

      <p *ngIf="!loading && products.length === 0" class="small">
        No products found.
      </p>

      <table *ngIf="!loading && products.length > 0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Image</th>
            <th>Unique ID</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let product of products; trackBy: trackByProductId">
            <td>{{ product.name }}</td>
            <td>{{ getCategoryName(product) }}</td>
            <td>{{ product.price | number:'1.2-2' }}</td>

            <td>
              <a
                *ngIf="product.image; else noImage"
                [href]="product.image"
                target="_blank"
                rel="noopener"
              >
                Open
              </a>

              <ng-template #noImage>-</ng-template>
            </td>

            <td>{{ product.uniqueId }}</td>

            <td class="actions">
              <button
                type="button"
                class="secondary"
                (click)="edit(product)"
              >
                Edit
              </button>

              <button
                type="button"
                class="danger"
                (click)="remove(product)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <p class="small">
        Page {{ page }} of {{ totalPages }} | Total: {{ total }}
      </p>

      <div class="actions">
        <button
          type="button"
          class="secondary"
          [disabled]="page <= 1 || loading"
          (click)="changePage(-1)"
        >
          Previous
        </button>

        <button
          type="button"
          class="secondary"
          [disabled]="page >= totalPages || loading"
          (click)="changePage(1)"
        >
          Next
        </button>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  categories: Category[] = [];

  editingId = '';

  page = 1;
  limit = 10;
  total = 0;
  totalPages = 1;

  loading = false;
  saving = false;

  errorMessage = '';

  filters = {
    search: '',
    category: '',
    sortPrice: ''
  };

  form = {
    name: '',
    image: '',
    price: 0,
    categoryUniqueId: ''
  };

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadCategories();
    this.load();
  }

  loadCategories(): void {
    this.errorMessage = '';

    this.api
      .listCategories()
      .pipe(
        finalize(() => {
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (categories) => {
          this.categories = [...categories];
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
          this.cdr.detectChanges();
        }
      });
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api
      .listProducts({
        page: this.page,
        limit: this.limit,
        ...this.filters
      })
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (result) => {
          this.products = [...result.items];
          this.page = result.meta?.page || this.page;
          this.total = result.meta?.total ?? result.items.length;
          this.totalPages = result.meta?.totalPages || 1;

          this.cdr.detectChanges();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
        }
      });
  }

  save(): void {
    this.saving = true;
    this.errorMessage = '';

    const payload = {
      name: this.form.name.trim(),
      image: this.form.image.trim(),
      price: Number(this.form.price),
      categoryUniqueId: this.form.categoryUniqueId
    };

    const request = this.editingId
      ? this.api.updateProduct(this.editingId, payload)
      : this.api.createProduct(payload);

    request
      .pipe(
        finalize(() => {
          this.saving = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
        }
      });
  }

  edit(product: Product): void {
    this.editingId = product.uniqueId;

    this.form = {
      name: product.name,
      image: product.image || '',
      price: Number(product.price),
      categoryUniqueId: this.getCategoryUniqueId(product)
    };

    this.cdr.detectChanges();
  }

  remove(product: Product): void {
    if (!confirm(`Delete product "${product.name}"?`)) {
      return;
    }

    this.errorMessage = '';

    this.api
      .deleteProduct(product.uniqueId)
      .pipe(
        finalize(() => {
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          // If the last item on the current page is deleted,
          // move back one page if possible.
          if (this.products.length === 1 && this.page > 1) {
            this.page--;
          }

          this.load();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
        }
      });
  }

  applyFilters(): void {
    this.page = 1;
    this.load();
  }

  clearFilters(): void {
    this.filters = {
      search: '',
      category: '',
      sortPrice: ''
    };

    this.page = 1;
    this.load();
  }

  changePage(delta: number): void {
    const nextPage = this.page + delta;

    if (nextPage < 1 || nextPage > this.totalPages) {
      return;
    }

    this.page = nextPage;
    this.load();
  }

  reset(): void {
    this.editingId = '';

    this.form = {
      name: '',
      image: '',
      price: 0,
      categoryUniqueId: ''
    };

    this.cdr.detectChanges();
  }

  getCategoryName(product: Product): string {
    return (
      product.category?.name ||
      product.Category?.name ||
      product.categoryName ||
      '-'
    );
  }

  getCategoryUniqueId(product: Product): string {
    return (
      product.category?.uniqueId ||
      product.Category?.uniqueId ||
      product.categoryUniqueId ||
      ''
    );
  }

  trackByProductId(
    _index: number,
    product: Product
  ): string {
    return product.uniqueId;
  }

  trackByCategoryId(
    _index: number,
    category: Category
  ): string {
    return category.uniqueId;
  }
}