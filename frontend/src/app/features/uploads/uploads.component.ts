import {
  Component,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { timer } from 'rxjs';
import {
  finalize,
  switchMap,
  takeWhile
} from 'rxjs/operators';

import { ApiService } from '../../core/api.service';
import { Job } from '../../core/models';

@Component({
  selector: 'app-uploads',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2>Bulk Product Upload</h2>

      <p>
        Upload CSV/XLSX with columns:
        <b>name</b>,
        <b>price</b>,
        <b>image</b>,
        <b>categoryName</b>.
      </p>

      <p class="small">
        The API returns a job ID immediately, and the worker imports data
        in the background to avoid 504 timeouts.
      </p>

      <input
        type="file"
        accept=".csv,.xlsx,.xls"
        (change)="onFile($event)"
      />

      <button
        type="button"
        (click)="upload()"
        [disabled]="!file || uploading"
      >
        {{ uploading ? 'Uploading...' : 'Upload' }}
      </button>

      <p *ngIf="file" class="small">
        Selected file: {{ file.name }}
      </p>

      <p *ngIf="errorMessage" class="error">
        {{ errorMessage }}
      </p>
    </div>

    <div class="card" *ngIf="jobId || job">
      <h3>Upload Job</h3>

      <p *ngIf="jobId" class="small">
        Job ID: {{ jobId }}
      </p>

      <p>
        Status:
        <b>{{ job?.status || 'PENDING' }}</b>
      </p>

      <p>
        Total: {{ job?.totalRows || 0 }}
        |
        Success: {{ job?.successRows || 0 }}
        |
        Failed: {{ job?.failedRows || 0 }}
      </p>

      <p
        *ngIf="job?.error as jobError"
        class="error"
      >
        {{ jobError }}
      </p>
    </div>
  `
})
export class UploadsComponent {

  file?: File;
  job?: Job;

  jobId = '';

  uploading = false;

  errorMessage = '';

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) { }

  onFile(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.file = input.files?.[0] || undefined;
    this.errorMessage = '';

    this.cdr.detectChanges();
  }

  upload(): void {
    if (!this.file) {
      return;
    }

    this.uploading = true;
    this.errorMessage = '';

    this.job = undefined;
    this.jobId = '';

    this.api
      .uploadProducts(this.file)
      .pipe(
        finalize(() => {
          this.uploading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          this.jobId = response.jobUniqueId;
          this.cdr.detectChanges();

          this.poll(response.jobUniqueId);
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
        }
      });
  }

  poll(jobId: string): void {
    timer(0, 2000)
      .pipe(
        switchMap(() => this.api.getJob(jobId)),
        takeWhile(
          (job) =>
            !['COMPLETED', 'FAILED'].includes(job.status),
          true
        )
      )
      .subscribe({
        next: (job) => {
          this.job = { ...job };
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.errorMessage = this.api.getErrorMessage(error);
          this.cdr.detectChanges();
        }
      });
  }
}