import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { ApiService } from '../../core/api.service';
import { User } from '../../core/models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>User CRUD</h2>

      <p class="small">
        Passwords are encrypted with bcrypt in the backend.
        Password hashes are never displayed in the UI.
      </p>

      <div class="grid">
        <input
          [(ngModel)]="form.email"
          placeholder="Email"
        />

        <input
          [(ngModel)]="form.password"
          placeholder="Password"
          type="password"
        />

        <button
          type="button"
          (click)="save()"
          [disabled]="saving"
        >
          {{
            saving
              ? 'Saving...'
              : (editingId ? 'Update User' : 'Create User')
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

      <p *ngIf="errorMessage" class="error">
        {{ errorMessage }}
      </p>
    </div>

    <div class="card">
      <div class="table-header">
        <h3>Users</h3>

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
        Loading users...
      </p>

      <p *ngIf="!loading && users.length === 0" class="small">
        No users found.
      </p>

      <table *ngIf="!loading && users.length > 0">
        <thead>
          <tr>
            <th>Email</th>
            <th>Unique ID</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let user of users; trackBy: trackByUserId">
            <td>{{ user.email }}</td>
            <td>{{ user.uniqueId }}</td>
            <td>{{ user.createdAt || '-' }}</td>

            <td class="actions">
              <button
                type="button"
                class="secondary"
                (click)="edit(user)"
              >
                Edit
              </button>

              <button
                type="button"
                class="danger"
                (click)="remove(user)"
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
export class UsersComponent implements OnInit {

  users: User[] = [];

  editingId = '';

  loading = false;
  saving = false;

  errorMessage = '';

  form = {
    email: '',
    password: ''
  };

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
      .listUsers()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (users) => {
          this.users = [...users];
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

    const payload: Partial<{
      email: string;
      password: string;
    }> = {
      email: this.form.email.trim()
    };

    if (!this.editingId || this.form.password.trim()) {
      payload.password = this.form.password;
    }

    const request = this.editingId
      ? this.api.updateUser(this.editingId, payload)
      : this.api.createUser({
        email: this.form.email.trim(),
        password: this.form.password
      });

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

  edit(user: User): void {
    this.editingId = user.uniqueId;

    this.form = {
      email: user.email,
      password: ''
    };

    this.cdr.detectChanges();
  }

  remove(user: User): void {
    if (!confirm(`Delete user "${user.email}"?`)) {
      return;
    }

    this.api
      .deleteUser(user.uniqueId)
      .pipe(
        finalize(() => {
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.load();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
        }
      });
  }

  reset(): void {
    this.editingId = '';

    this.form = {
      email: '',
      password: ''
    };

    this.cdr.detectChanges();
  }

  trackByUserId(
    _index: number,
    user: User
  ): string {
    return user.uniqueId;
  }
}