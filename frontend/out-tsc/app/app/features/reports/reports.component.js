import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { timer, switchMap, takeWhile } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api.service";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
function ReportsComponent_p_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function ReportsComponent_div_23_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Job ID: ", ctx_r0.jobId);
} }
function ReportsComponent_div_23_a_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 17);
    i0.ɵɵtext(1, "Download report");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx_r0.downloadUrl, i0.ɵɵsanitizeUrl);
} }
function ReportsComponent_div_23_p_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const jobError_r2 = ctx.ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(jobError_r2);
} }
function ReportsComponent_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 0)(1, "h3");
    i0.ɵɵtext(2, "Report Job");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ReportsComponent_div_23_p_3_Template, 2, 1, "p", 15);
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Status: ");
    i0.ɵɵelementStart(6, "b");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, ReportsComponent_div_23_a_10_Template, 2, 1, "a", 16)(11, ReportsComponent_div_23_p_11_Template, 2, 1, "p", 12);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.jobId);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.job?.status || "PENDING");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Total rows: ", ctx_r0.job?.totalRows || 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.job?.status === "COMPLETED");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.job?.error);
} }
export class ReportsComponent {
    constructor(api) {
        this.api = api;
        this.format = 'csv';
        this.search = '';
        this.category = '';
        this.sortPrice = '';
        this.jobId = '';
        this.downloadUrl = '';
        this.generating = false;
        this.errorMessage = '';
    }
    generate() {
        this.generating = true;
        this.errorMessage = '';
        this.job = undefined;
        this.jobId = '';
        this.api.createReport({ format: this.format, search: this.search, category: this.category, sortPrice: this.sortPrice })
            .subscribe({
            next: (res) => {
                this.generating = false;
                this.jobId = res.jobUniqueId;
                this.poll(res.jobUniqueId);
            },
            error: (error) => {
                this.errorMessage = this.api.getErrorMessage(error);
                this.generating = false;
            }
        });
    }
    poll(jobId) {
        this.downloadUrl = this.api.reportDownloadUrl(jobId);
        timer(0, 2000).pipe(switchMap(() => this.api.getJob(jobId)), takeWhile((job) => !['COMPLETED', 'FAILED'].includes(job.status), true)).subscribe({
            next: (job) => (this.job = job),
            error: (error) => (this.errorMessage = this.api.getErrorMessage(error))
        });
    }
    static { this.ɵfac = function ReportsComponent_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ReportsComponent)(i0.ɵɵdirectiveInject(i1.ApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ReportsComponent, selectors: [["app-reports"]], decls: 24, vars: 8, consts: [[1, "card"], [1, "small"], [1, "grid"], [3, "ngModelChange", "ngModel"], ["value", "csv"], ["value", "xlsx"], ["placeholder", "Search product/category", 3, "ngModelChange", "ngModel"], ["placeholder", "Category filter", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "asc"], ["value", "desc"], ["type", "button", 3, "click", "disabled"], ["class", "error", 4, "ngIf"], ["class", "card", 4, "ngIf"], [1, "error"], ["class", "small", 4, "ngIf"], ["target", "_blank", "rel", "noopener", 3, "href", 4, "ngIf"], ["target", "_blank", "rel", "noopener", 3, "href"]], template: function ReportsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "h2");
            i0.ɵɵtext(2, "Async Product Report");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p", 1);
            i0.ɵɵtext(4, "Reports are generated by the background worker so large exports do not cause 504 timeout errors.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 2)(6, "select", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function ReportsComponent_Template_select_ngModelChange_6_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.format, $event) || (ctx.format = $event); return $event; });
            i0.ɵɵelementStart(7, "option", 4);
            i0.ɵɵtext(8, "CSV");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "option", 5);
            i0.ɵɵtext(10, "XLSX");
            i0.ɵɵelementEnd()();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(11, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function ReportsComponent_Template_input_ngModelChange_11_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.search, $event) || (ctx.search = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(12, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function ReportsComponent_Template_input_ngModelChange_12_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.category, $event) || (ctx.category = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(13, "select", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function ReportsComponent_Template_select_ngModelChange_13_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.sortPrice, $event) || (ctx.sortPrice = $event); return $event; });
            i0.ɵɵelementStart(14, "option", 8);
            i0.ɵɵtext(15, "Latest first");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "option", 9);
            i0.ɵɵtext(17, "Price ascending");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "option", 10);
            i0.ɵɵtext(19, "Price descending");
            i0.ɵɵelementEnd()();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(20, "button", 11);
            i0.ɵɵlistener("click", function ReportsComponent_Template_button_click_20_listener() { return ctx.generate(); });
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(22, ReportsComponent_p_22_Template, 2, 1, "p", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(23, ReportsComponent_div_23_Template, 12, 5, "div", 13);
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.format);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.search);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.category);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.sortPrice);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("disabled", ctx.generating);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.generating ? "Starting..." : "Generate Report", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.errorMessage);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.jobId || ctx.job);
        } }, dependencies: [CommonModule, i2.NgIf, FormsModule, i3.NgSelectOption, i3.ɵNgSelectMultipleOption, i3.DefaultValueAccessor, i3.SelectControlValueAccessor, i3.NgControlStatus, i3.NgModel], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReportsComponent, [{
        type: Component,
        args: [{
                selector: 'app-reports',
                standalone: true,
                imports: [CommonModule, FormsModule],
                template: `
    <div class="card">
      <h2>Async Product Report</h2>
      <p class="small">Reports are generated by the background worker so large exports do not cause 504 timeout errors.</p>

      <div class="grid">
        <select [(ngModel)]="format">
          <option value="csv">CSV</option>
          <option value="xlsx">XLSX</option>
        </select>
        <input [(ngModel)]="search" placeholder="Search product/category" />
        <input [(ngModel)]="category" placeholder="Category filter" />
        <select [(ngModel)]="sortPrice">
          <option value="">Latest first</option>
          <option value="asc">Price ascending</option>
          <option value="desc">Price descending</option>
        </select>
        <button type="button" (click)="generate()" [disabled]="generating">
          {{ generating ? 'Starting...' : 'Generate Report' }}
        </button>
      </div>

      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

    <div class="card" *ngIf="jobId || job">
      <h3>Report Job</h3>
      <p *ngIf="jobId" class="small">Job ID: {{ jobId }}</p>
      <p>Status: <b>{{ job?.status || 'PENDING' }}</b></p>
      <p>Total rows: {{ job?.totalRows || 0 }}</p>
      <a *ngIf="job?.status === 'COMPLETED'" [href]="downloadUrl" target="_blank" rel="noopener">Download report</a>
      <p *ngIf="job?.error as jobError" class="error">{{ jobError }}</p>
    </div>
  `
            }]
    }], () => [{ type: i1.ApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ReportsComponent, { className: "ReportsComponent", filePath: "app/features/reports/reports.component.ts", lineNumber: 47 }); })();
//# sourceMappingURL=reports.component.js.map