import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api.service";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
function CategoriesComponent_p_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function CategoriesComponent_p_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "Loading categories...");
    i0.ɵɵelementEnd();
} }
function CategoriesComponent_p_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "No categories found.");
    i0.ɵɵelementEnd();
} }
function CategoriesComponent_table_20_tr_10_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td", 13)(6, "button", 5);
    i0.ɵɵlistener("click", function CategoriesComponent_table_20_tr_10_Template_button_click_6_listener() { const category_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.edit(category_r3)); });
    i0.ɵɵtext(7, "Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 14);
    i0.ɵɵlistener("click", function CategoriesComponent_table_20_tr_10_Template_button_click_8_listener() { const category_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.remove(category_r3)); });
    i0.ɵɵtext(9, "Delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const category_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(category_r3.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(category_r3.uniqueId);
} }
function CategoriesComponent_table_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "table")(1, "thead")(2, "tr")(3, "th");
    i0.ɵɵtext(4, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "th");
    i0.ɵɵtext(6, "Unique ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "th");
    i0.ɵɵtext(8, "Actions");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "tbody");
    i0.ɵɵtemplate(10, CategoriesComponent_table_20_tr_10_Template, 10, 2, "tr", 12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("ngForOf", ctx_r0.categories)("ngForTrackBy", ctx_r0.trackByCategoryId);
} }
export class CategoriesComponent {
    constructor(api) {
        this.api = api;
        this.categories = [];
        this.editingId = '';
        this.name = '';
        this.loading = false;
        this.saving = false;
        this.errorMessage = '';
    }
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading = true;
        this.errorMessage = '';
        this.api.listCategories().subscribe({
            next: (categories) => {
                this.categories = categories;
                this.loading = false;
            },
            error: (error) => {
                this.errorMessage = this.api.getErrorMessage(error);
                this.loading = false;
            }
        });
    }
    save() {
        this.saving = true;
        this.errorMessage = '';
        const payload = { name: this.name.trim() };
        const request = this.editingId ? this.api.updateCategory(this.editingId, payload) : this.api.createCategory(payload);
        request.subscribe({
            next: () => {
                this.saving = false;
                this.reset();
                this.load();
            },
            error: (error) => {
                this.errorMessage = this.api.getErrorMessage(error);
                this.saving = false;
            }
        });
    }
    edit(category) {
        this.editingId = category.uniqueId;
        this.name = category.name;
    }
    remove(category) {
        if (!confirm(`Delete category ${category.name}?`))
            return;
        this.api.deleteCategory(category.uniqueId).subscribe({
            next: () => this.load(),
            error: (error) => (this.errorMessage = this.api.getErrorMessage(error))
        });
    }
    reset() {
        this.editingId = '';
        this.name = '';
    }
    trackByCategoryId(_index, category) {
        return category.uniqueId;
    }
    static { this.ɵfac = function CategoriesComponent_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || CategoriesComponent)(i0.ɵɵdirectiveInject(i1.ApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CategoriesComponent, selectors: [["app-categories"]], decls: 21, vars: 8, consts: [[1, "card"], [1, "small"], [1, "grid"], ["placeholder", "Category name", 3, "ngModelChange", "ngModel"], ["type", "button", 3, "click", "disabled"], ["type", "button", 1, "secondary", 3, "click"], ["class", "error", 4, "ngIf"], [1, "table-header"], ["type", "button", 1, "secondary", 3, "click", "disabled"], ["class", "small", 4, "ngIf"], [4, "ngIf"], [1, "error"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "actions"], ["type", "button", 1, "danger", 3, "click"]], template: function CategoriesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "h2");
            i0.ɵɵtext(2, "Category CRUD");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p", 1);
            i0.ɵɵtext(4, "Each category receives an auto-generated unique ID from the backend.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 2)(6, "input", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function CategoriesComponent_Template_input_ngModelChange_6_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.name, $event) || (ctx.name = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(7, "button", 4);
            i0.ɵɵlistener("click", function CategoriesComponent_Template_button_click_7_listener() { return ctx.save(); });
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "button", 5);
            i0.ɵɵlistener("click", function CategoriesComponent_Template_button_click_9_listener() { return ctx.reset(); });
            i0.ɵɵtext(10, "Reset");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(11, CategoriesComponent_p_11_Template, 2, 1, "p", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 0)(13, "div", 7)(14, "h3");
            i0.ɵɵtext(15, "Categories");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "button", 8);
            i0.ɵɵlistener("click", function CategoriesComponent_Template_button_click_16_listener() { return ctx.load(); });
            i0.ɵɵtext(17, "Refresh");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(18, CategoriesComponent_p_18_Template, 2, 0, "p", 9)(19, CategoriesComponent_p_19_Template, 2, 0, "p", 9)(20, CategoriesComponent_table_20_Template, 11, 2, "table", 10);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.name);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.saving);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving ? "Saving..." : ctx.editingId ? "Update Category" : "Create Category", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.errorMessage);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("disabled", ctx.loading);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.loading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.categories.length === 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.categories.length > 0);
        } }, dependencies: [CommonModule, i2.NgForOf, i2.NgIf, FormsModule, i3.DefaultValueAccessor, i3.NgControlStatus, i3.NgModel], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CategoriesComponent, [{
        type: Component,
        args: [{
                selector: 'app-categories',
                standalone: true,
                imports: [CommonModule, FormsModule],
                template: `
    <div class="card">
      <h2>Category CRUD</h2>
      <p class="small">Each category receives an auto-generated unique ID from the backend.</p>

      <div class="grid">
        <input [(ngModel)]="name" placeholder="Category name" />
        <button type="button" (click)="save()" [disabled]="saving">
          {{ saving ? 'Saving...' : (editingId ? 'Update Category' : 'Create Category') }}
        </button>
        <button type="button" class="secondary" (click)="reset()">Reset</button>
      </div>

      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

    <div class="card">
      <div class="table-header">
        <h3>Categories</h3>
        <button type="button" class="secondary" (click)="load()" [disabled]="loading">Refresh</button>
      </div>

      <p *ngIf="loading" class="small">Loading categories...</p>
      <p *ngIf="!loading && categories.length === 0" class="small">No categories found.</p>

      <table *ngIf="!loading && categories.length > 0">
        <thead>
          <tr><th>Name</th><th>Unique ID</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let category of categories; trackBy: trackByCategoryId">
            <td>{{ category.name }}</td>
            <td>{{ category.uniqueId }}</td>
            <td class="actions">
              <button type="button" class="secondary" (click)="edit(category)">Edit</button>
              <button type="button" class="danger" (click)="remove(category)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
            }]
    }], () => [{ type: i1.ApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CategoriesComponent, { className: "CategoriesComponent", filePath: "app/features/categories/categories.component.ts", lineNumber: 54 }); })();
//# sourceMappingURL=categories.component.js.map