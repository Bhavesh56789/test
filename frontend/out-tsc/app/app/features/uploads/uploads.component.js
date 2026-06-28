import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { timer, switchMap, takeWhile } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api.service";
import * as i2 from "@angular/common";
function UploadsComponent_p_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Selected file: ", ctx_r0.file.name);
} }
function UploadsComponent_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function UploadsComponent_div_24_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Job ID: ", ctx_r0.jobId);
} }
function UploadsComponent_div_24_p_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const jobError_r2 = ctx.ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(jobError_r2);
} }
function UploadsComponent_div_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 0)(1, "h3");
    i0.ɵɵtext(2, "Upload Job");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, UploadsComponent_div_24_p_3_Template, 2, 1, "p", 4);
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Status: ");
    i0.ɵɵelementStart(6, "b");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, UploadsComponent_div_24_p_10_Template, 2, 1, "p", 5);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.jobId);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.job?.status || "PENDING");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("Total: ", ctx_r0.job?.totalRows || 0, " | Success: ", ctx_r0.job?.successRows || 0, " | Failed: ", ctx_r0.job?.failedRows || 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.job?.error);
} }
export class UploadsComponent {
    constructor(api) {
        this.api = api;
        this.jobId = '';
        this.uploading = false;
        this.errorMessage = '';
    }
    onFile(event) {
        const input = event.target;
        this.file = input.files?.[0] || undefined;
        this.errorMessage = '';
    }
    upload() {
        if (!this.file)
            return;
        this.uploading = true;
        this.errorMessage = '';
        this.job = undefined;
        this.jobId = '';
        this.api.uploadProducts(this.file).subscribe({
            next: (res) => {
                this.uploading = false;
                this.jobId = res.jobUniqueId;
                this.poll(res.jobUniqueId);
            },
            error: (error) => {
                this.errorMessage = this.api.getErrorMessage(error);
                this.uploading = false;
            }
        });
    }
    poll(jobId) {
        timer(0, 2000).pipe(switchMap(() => this.api.getJob(jobId)), takeWhile((job) => !['COMPLETED', 'FAILED'].includes(job.status), true)).subscribe({
            next: (job) => (this.job = job),
            error: (error) => (this.errorMessage = this.api.getErrorMessage(error))
        });
    }
    static { this.ɵfac = function UploadsComponent_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || UploadsComponent)(i0.ɵɵdirectiveInject(i1.ApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: UploadsComponent, selectors: [["app-uploads"]], decls: 25, vars: 5, consts: [[1, "card"], [1, "small"], ["type", "file", "accept", ".csv,.xlsx,.xls", 3, "change"], ["type", "button", 3, "click", "disabled"], ["class", "small", 4, "ngIf"], ["class", "error", 4, "ngIf"], ["class", "card", 4, "ngIf"], [1, "error"]], template: function UploadsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "h2");
            i0.ɵɵtext(2, "Bulk Product Upload");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p");
            i0.ɵɵtext(4, "Upload CSV/XLSX with columns: ");
            i0.ɵɵelementStart(5, "b");
            i0.ɵɵtext(6, "name");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(7, ", ");
            i0.ɵɵelementStart(8, "b");
            i0.ɵɵtext(9, "price");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(10, ", ");
            i0.ɵɵelementStart(11, "b");
            i0.ɵɵtext(12, "image");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(13, ", ");
            i0.ɵɵelementStart(14, "b");
            i0.ɵɵtext(15, "categoryName");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(16, ".");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "p", 1);
            i0.ɵɵtext(18, "The API returns a job ID immediately, and the worker imports data in the background to avoid 504 timeouts.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "input", 2);
            i0.ɵɵlistener("change", function UploadsComponent_Template_input_change_19_listener($event) { return ctx.onFile($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "button", 3);
            i0.ɵɵlistener("click", function UploadsComponent_Template_button_click_20_listener() { return ctx.upload(); });
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(22, UploadsComponent_p_22_Template, 2, 1, "p", 4)(23, UploadsComponent_p_23_Template, 2, 1, "p", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(24, UploadsComponent_div_24_Template, 11, 6, "div", 6);
        } if (rf & 2) {
            i0.ɵɵadvance(20);
            i0.ɵɵproperty("disabled", !ctx.file || ctx.uploading);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.uploading ? "Uploading..." : "Upload", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.file);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.errorMessage);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.jobId || ctx.job);
        } }, dependencies: [CommonModule, i2.NgIf], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(UploadsComponent, [{
        type: Component,
        args: [{
                selector: 'app-uploads',
                standalone: true,
                imports: [CommonModule],
                template: `
    <div class="card">
      <h2>Bulk Product Upload</h2>
      <p>Upload CSV/XLSX with columns: <b>name</b>, <b>price</b>, <b>image</b>, <b>categoryName</b>.</p>
      <p class="small">The API returns a job ID immediately, and the worker imports data in the background to avoid 504 timeouts.</p>

      <input type="file" accept=".csv,.xlsx,.xls" (change)="onFile($event)" />
      <button type="button" [disabled]="!file || uploading" (click)="upload()">
        {{ uploading ? 'Uploading...' : 'Upload' }}
      </button>

      <p *ngIf="file" class="small">Selected file: {{ file.name }}</p>
      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

    <div class="card" *ngIf="jobId || job">
      <h3>Upload Job</h3>
      <p *ngIf="jobId" class="small">Job ID: {{ jobId }}</p>
      <p>Status: <b>{{ job?.status || 'PENDING' }}</b></p>
      <p>Total: {{ job?.totalRows || 0 }} | Success: {{ job?.successRows || 0 }} | Failed: {{ job?.failedRows || 0 }}</p>
      <p *ngIf="job?.error as jobError" class="error">{{ jobError }}</p>
    </div>
  `
            }]
    }], () => [{ type: i1.ApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(UploadsComponent, { className: "UploadsComponent", filePath: "app/features/uploads/uploads.component.ts", lineNumber: 35 }); })();
//# sourceMappingURL=uploads.component.js.map