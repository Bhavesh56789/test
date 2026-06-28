import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { ApiService } from '../../core/api.service';
import { Category } from '../../core/models';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Category CRUD</h2>
      <p class="small">
        Each category receives an auto-generated unique ID from the backend.
      </p>

      <div class="grid">
        <input
          [(ngModel)]="name"
          placeholder="Category name"
        />

        <button
          type="button"
          (click)="save()"
          [disabled]="saving"
        >
          {{ saving ? 'Saving...' : (editingId ? 'Update Category' : 'Create Category') }}
        </button>

        <button
          type="button"
          class="secondary"
          (click)="reset()"
        >
          Reset
        </button>
      </div>

      <p *ngIf="errorMessage" class="error">
        {{ errorMessage }}
      </p>
    </div>

    <div class="card">
      <div class="table-header">
        <h3>Categories</h3>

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
        Loading categories...
      </p>

      <p *ngIf="!loading && categories.length === 0" class="small">
        No categories found.
      </p>

      <table *ngIf="!loading && categories.length > 0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Unique ID</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let category of categories; trackBy: trackByCategoryId">
            <td>{{ category.name }}</td>
            <td>{{ category.uniqueId }}</td>

            <td class="actions">
              <button
                type="button"
                class="secondary"
                (click)="edit(category)"
              >
                Edit
              </button>

              <button
                type="button"
                class="danger"
                (click)="remove(category)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class CategoriesComponent implements OnInit {

  categories: Category[] = [];
  editingId = '';
  name = '';

  loading = false;
  saving = false;

  errorMessage = '';

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api
      .listCategories()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (categories: Category[]) => {
          this.categories = [...categories];
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
        }
      });
  }

  save(): void {
    if (!this.name.trim()) {
      this.errorMessage = 'Category name is required.';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const payload = {
      name: this.name.trim()
    };

    const request = this.editingId
      ? this.api.updateCategory(this.editingId, payload)
      : this.api.createCategory(payload);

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

  edit(category: Category): void {
    this.editingId = category.uniqueId;
    this.name = category.name;
  }

  remove(category: Category): void {
    if (!confirm(`Delete category "${category.name}"?`)) {
      return;
    }

    this.errorMessage = '';

    this.api.deleteCategory(category.uniqueId).subscribe({
      next: () => this.load(),
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error);
        this.cdr.detectChanges();
      }
    });
  }

  reset(): void {
    this.editingId = '';
    this.name = '';
  }

  trackByCategoryId(_index: number, category: Category): string {
    return category.uniqueId;
  }
}