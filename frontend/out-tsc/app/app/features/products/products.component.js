import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api.service";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
function ProductsComponent_option_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 24);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const category_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", category_r1.uniqueId);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", category_r1.name, " ");
} }
function ProductsComponent_p_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "No categories are loaded. Go to the Categories tab and create one first.");
    i0.ɵɵelementEnd();
} }
function ProductsComponent_p_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 25);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage);
} }
function ProductsComponent_p_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "Loading products...");
    i0.ɵɵelementEnd();
} }
function ProductsComponent_p_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "No products found.");
    i0.ɵɵelementEnd();
} }
function ProductsComponent_table_44_tr_16_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 29);
    i0.ɵɵtext(1, "Open");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const product_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("href", product_r4.image, i0.ɵɵsanitizeUrl);
} }
function ProductsComponent_table_44_tr_16_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, "-");
} }
function ProductsComponent_table_44_tr_16_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtemplate(9, ProductsComponent_table_44_tr_16_a_9_Template, 2, 1, "a", 27)(10, ProductsComponent_table_44_tr_16_ng_template_10_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "td", 23)(15, "button", 11);
    i0.ɵɵlistener("click", function ProductsComponent_table_44_tr_16_Template_button_click_15_listener() { const product_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.edit(product_r4)); });
    i0.ɵɵtext(16, "Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "button", 28);
    i0.ɵɵlistener("click", function ProductsComponent_table_44_tr_16_Template_button_click_17_listener() { const product_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.remove(product_r4)); });
    i0.ɵɵtext(18, "Delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const product_r4 = ctx.$implicit;
    const noImage_r5 = i0.ɵɵreference(11);
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(product_r4.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.getCategoryName(product_r4));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(7, 6, product_r4.price, "1.2-2"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", product_r4.image)("ngIfElse", noImage_r5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(product_r4.uniqueId);
} }
function ProductsComponent_table_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "table")(1, "thead")(2, "tr")(3, "th");
    i0.ɵɵtext(4, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "th");
    i0.ɵɵtext(6, "Category");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "th");
    i0.ɵɵtext(8, "Price");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "th");
    i0.ɵɵtext(10, "Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "th");
    i0.ɵɵtext(12, "Unique ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th");
    i0.ɵɵtext(14, "Actions");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(15, "tbody");
    i0.ɵɵtemplate(16, ProductsComponent_table_44_tr_16_Template, 19, 9, "tr", 26);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("ngForOf", ctx_r1.products)("ngForTrackBy", ctx_r1.trackByProductId);
} }
export class ProductsComponent {
    constructor(api) {
        this.api = api;
        this.products = [];
        this.categories = [];
        this.editingId = '';
        this.page = 1;
        this.limit = 10;
        this.total = 0;
        this.totalPages = 1;
        this.loading = false;
        this.saving = false;
        this.errorMessage = '';
        this.filters = { search: '', category: '', sortPrice: '' };
        this.form = { name: '', image: '', price: 0, categoryUniqueId: '' };
    }
    ngOnInit() {
        this.loadCategories();
        this.load();
    }
    loadCategories() {
        this.api.listCategories().subscribe({
            next: (categories) => (this.categories = categories),
            error: (error) => (this.errorMessage = this.api.getErrorMessage(error))
        });
    }
    load() {
        this.loading = true;
        this.errorMessage = '';
        this.api.listProducts({ page: this.page, limit: this.limit, ...this.filters }).subscribe({
            next: (result) => {
                this.products = result.items;
                this.page = result.meta?.page || this.page;
                this.total = result.meta?.total ?? result.items.length;
                this.totalPages = result.meta?.totalPages || 1;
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
        const payload = {
            name: this.form.name.trim(),
            image: this.form.image.trim(),
            price: Number(this.form.price),
            categoryUniqueId: this.form.categoryUniqueId
        };
        const request = this.editingId ? this.api.updateProduct(this.editingId, payload) : this.api.createProduct(payload);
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
    edit(product) {
        this.editingId = product.uniqueId;
        this.form = {
            name: product.name,
            image: product.image || '',
            price: Number(product.price),
            categoryUniqueId: this.getCategoryUniqueId(product)
        };
    }
    remove(product) {
        if (!confirm(`Delete product ${product.name}?`))
            return;
        this.api.deleteProduct(product.uniqueId).subscribe({
            next: () => this.load(),
            error: (error) => (this.errorMessage = this.api.getErrorMessage(error))
        });
    }
    applyFilters() {
        this.page = 1;
        this.load();
    }
    clearFilters() {
        this.filters = { search: '', category: '', sortPrice: '' };
        this.applyFilters();
    }
    changePage(delta) {
        const nextPage = this.page + delta;
        if (nextPage < 1 || nextPage > this.totalPages)
            return;
        this.page = nextPage;
        this.load();
    }
    reset() {
        this.editingId = '';
        this.form = { name: '', image: '', price: 0, categoryUniqueId: '' };
    }
    getCategoryName(product) {
        return product.category?.name || product.Category?.name || product.categoryName || '-';
    }
    getCategoryUniqueId(product) {
        return product.category?.uniqueId || product.Category?.uniqueId || product.categoryUniqueId || '';
    }
    trackByProductId(_index, product) {
        return product.uniqueId;
    }
    trackByCategoryId(_index, category) {
        return category.uniqueId;
    }
    static { this.ɵfac = function ProductsComponent_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ProductsComponent)(i0.ɵɵdirectiveInject(i1.ApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProductsComponent, selectors: [["app-products"]], decls: 52, vars: 22, consts: [["noImage", ""], [1, "card"], [1, "small"], [1, "grid"], ["placeholder", "Product name", 3, "ngModelChange", "ngModel"], ["placeholder", "Image URL", 3, "ngModelChange", "ngModel"], ["placeholder", "Price", "type", "number", "min", "0", "step", "0.01", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["type", "button", 3, "click", "disabled"], ["type", "button", 1, "secondary", 3, "click"], ["class", "small", 4, "ngIf"], ["class", "error", 4, "ngIf"], ["placeholder", "Search product/category", 3, "ngModelChange", "keyup.enter", "ngModel"], ["placeholder", "Category search", 3, "ngModelChange", "keyup.enter", "ngModel"], [3, "ngModelChange", "change", "ngModel"], ["value", "asc"], ["value", "desc"], ["type", "button", 3, "click"], [1, "table-header"], ["type", "button", 1, "secondary", 3, "click", "disabled"], [4, "ngIf"], [1, "actions"], [3, "value"], [1, "error"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["target", "_blank", "rel", "noopener", 3, "href", 4, "ngIf", "ngIfElse"], ["type", "button", 1, "danger", 3, "click"], ["target", "_blank", "rel", "noopener", 3, "href"]], template: function ProductsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 1)(1, "h2");
            i0.ɵɵtext(2, "Product CRUD");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p", 2);
            i0.ɵɵtext(4, "Every product must belong to a category. Create at least one category before creating products.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 3)(6, "input", 4);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_input_ngModelChange_6_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.form.name, $event) || (ctx.form.name = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(7, "input", 5);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_input_ngModelChange_7_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.form.image, $event) || (ctx.form.image = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(8, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_input_ngModelChange_8_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.form.price, $event) || (ctx.form.price = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(9, "select", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_select_ngModelChange_9_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.form.categoryUniqueId, $event) || (ctx.form.categoryUniqueId = $event); return $event; });
            i0.ɵɵelementStart(10, "option", 8);
            i0.ɵɵtext(11, "Select category");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(12, ProductsComponent_option_12_Template, 2, 2, "option", 9);
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(13, "button", 10);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_13_listener() { return ctx.save(); });
            i0.ɵɵtext(14);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "button", 11);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_15_listener() { return ctx.reset(); });
            i0.ɵɵtext(16, "Reset");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(17, ProductsComponent_p_17_Template, 2, 0, "p", 12)(18, ProductsComponent_p_18_Template, 2, 1, "p", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "div", 1)(20, "h2");
            i0.ɵɵtext(21, "Product List API Filters");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "div", 3)(23, "input", 14);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_input_ngModelChange_23_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filters.search, $event) || (ctx.filters.search = $event); return $event; });
            i0.ɵɵlistener("keyup.enter", function ProductsComponent_Template_input_keyup_enter_23_listener() { return ctx.applyFilters(); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(24, "input", 15);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_input_ngModelChange_24_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filters.category, $event) || (ctx.filters.category = $event); return $event; });
            i0.ɵɵlistener("keyup.enter", function ProductsComponent_Template_input_keyup_enter_24_listener() { return ctx.applyFilters(); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(25, "select", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function ProductsComponent_Template_select_ngModelChange_25_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filters.sortPrice, $event) || (ctx.filters.sortPrice = $event); return $event; });
            i0.ɵɵlistener("change", function ProductsComponent_Template_select_change_25_listener() { return ctx.applyFilters(); });
            i0.ɵɵelementStart(26, "option", 8);
            i0.ɵɵtext(27, "Latest first");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "option", 17);
            i0.ɵɵtext(29, "Price ascending");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "option", 18);
            i0.ɵɵtext(31, "Price descending");
            i0.ɵɵelementEnd()();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(32, "button", 19);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_32_listener() { return ctx.applyFilters(); });
            i0.ɵɵtext(33, "Apply");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "button", 11);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_34_listener() { return ctx.clearFilters(); });
            i0.ɵɵtext(35, "Clear");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(36, "div", 1)(37, "div", 20)(38, "h3");
            i0.ɵɵtext(39, "Products");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "button", 21);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_40_listener() { return ctx.load(); });
            i0.ɵɵtext(41, "Refresh");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(42, ProductsComponent_p_42_Template, 2, 0, "p", 12)(43, ProductsComponent_p_43_Template, 2, 0, "p", 12)(44, ProductsComponent_table_44_Template, 17, 2, "table", 22);
            i0.ɵɵelementStart(45, "p", 2);
            i0.ɵɵtext(46);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "div", 23)(48, "button", 21);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_48_listener() { return ctx.changePage(-1); });
            i0.ɵɵtext(49, "Previous");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "button", 21);
            i0.ɵɵlistener("click", function ProductsComponent_Template_button_click_50_listener() { return ctx.changePage(1); });
            i0.ɵɵtext(51, "Next");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.name);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.image);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.price);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.categoryUniqueId);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.categories)("ngForTrackBy", ctx.trackByCategoryId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.saving || ctx.categories.length === 0);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving ? "Saving..." : ctx.editingId ? "Update Product" : "Create Product", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.categories.length === 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.errorMessage);
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filters.search);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.filters.category);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.filters.sortPrice);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(15);
            i0.ɵɵproperty("disabled", ctx.loading);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.loading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.products.length === 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.products.length > 0);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate3("Page ", ctx.page, " of ", ctx.totalPages, " | Total: ", ctx.total);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.page <= 1 || ctx.loading);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.page >= ctx.totalPages || ctx.loading);
        } }, dependencies: [CommonModule, i2.NgForOf, i2.NgIf, FormsModule, i3.NgSelectOption, i3.ɵNgSelectMultipleOption, i3.DefaultValueAccessor, i3.NumberValueAccessor, i3.SelectControlValueAccessor, i3.NgControlStatus, i3.MinValidator, i3.NgModel, i2.DecimalPipe], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProductsComponent, [{
        type: Component,
        args: [{
                selector: 'app-products',
                standalone: true,
                imports: [CommonModule, FormsModule],
                template: `
    <div class="card">
      <h2>Product CRUD</h2>
      <p class="small">Every product must belong to a category. Create at least one category before creating products.</p>

      <div class="grid">
        <input [(ngModel)]="form.name" placeholder="Product name" />
        <input [(ngModel)]="form.image" placeholder="Image URL" />
        <input [(ngModel)]="form.price" placeholder="Price" type="number" min="0" step="0.01" />
        <select [(ngModel)]="form.categoryUniqueId">
          <option value="">Select category</option>
          <option *ngFor="let category of categories; trackBy: trackByCategoryId" [value]="category.uniqueId">
            {{ category.name }}
          </option>
        </select>
        <button type="button" (click)="save()" [disabled]="saving || categories.length === 0">
          {{ saving ? 'Saving...' : (editingId ? 'Update Product' : 'Create Product') }}
        </button>
        <button type="button" class="secondary" (click)="reset()">Reset</button>
      </div>

      <p *ngIf="categories.length === 0" class="small">No categories are loaded. Go to the Categories tab and create one first.</p>
      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

    <div class="card">
      <h2>Product List API Filters</h2>
      <div class="grid">
        <input [(ngModel)]="filters.search" placeholder="Search product/category" (keyup.enter)="applyFilters()" />
        <input [(ngModel)]="filters.category" placeholder="Category search" (keyup.enter)="applyFilters()" />
        <select [(ngModel)]="filters.sortPrice" (change)="applyFilters()">
          <option value="">Latest first</option>
          <option value="asc">Price ascending</option>
          <option value="desc">Price descending</option>
        </select>
        <button type="button" (click)="applyFilters()">Apply</button>
        <button type="button" class="secondary" (click)="clearFilters()">Clear</button>
      </div>
    </div>

    <div class="card">
      <div class="table-header">
        <h3>Products</h3>
        <button type="button" class="secondary" (click)="load()" [disabled]="loading">Refresh</button>
      </div>

      <p *ngIf="loading" class="small">Loading products...</p>
      <p *ngIf="!loading && products.length === 0" class="small">No products found.</p>

      <table *ngIf="!loading && products.length > 0">
        <thead>
          <tr><th>Name</th><th>Category</th><th>Price</th><th>Image</th><th>Unique ID</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let product of products; trackBy: trackByProductId">
            <td>{{ product.name }}</td>
            <td>{{ getCategoryName(product) }}</td>
            <td>{{ product.price | number:'1.2-2' }}</td>
            <td>
              <a *ngIf="product.image; else noImage" [href]="product.image" target="_blank" rel="noopener">Open</a>
              <ng-template #noImage>-</ng-template>
            </td>
            <td>{{ product.uniqueId }}</td>
            <td class="actions">
              <button type="button" class="secondary" (click)="edit(product)">Edit</button>
              <button type="button" class="danger" (click)="remove(product)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p class="small">Page {{ page }} of {{ totalPages }} | Total: {{ total }}</p>
      <div class="actions">
        <button type="button" class="secondary" [disabled]="page <= 1 || loading" (click)="changePage(-1)">Previous</button>
        <button type="button" class="secondary" [disabled]="page >= totalPages || loading" (click)="changePage(1)">Next</button>
      </div>
    </div>
  `
            }]
    }], () => [{ type: i1.ApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProductsComponent, { className: "ProductsComponent", filePath: "app/features/products/products.component.ts", lineNumber: 90 }); })();
//# sourceMappingURL=products.component.js.map