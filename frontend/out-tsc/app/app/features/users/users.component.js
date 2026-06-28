import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api.service";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
function UsersComponent_p_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function UsersComponent_p_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "Loading users...");
    i0.ɵɵelementEnd();
} }
function UsersComponent_p_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "No users found.");
    i0.ɵɵelementEnd();
} }
function UsersComponent_table_21_tr_12_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td", 14)(8, "button", 6);
    i0.ɵɵlistener("click", function UsersComponent_table_21_tr_12_Template_button_click_8_listener() { const user_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.edit(user_r3)); });
    i0.ɵɵtext(9, "Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 15);
    i0.ɵɵlistener("click", function UsersComponent_table_21_tr_12_Template_button_click_10_listener() { const user_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.remove(user_r3)); });
    i0.ɵɵtext(11, "Delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const user_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(user_r3.email);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(user_r3.uniqueId);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(user_r3.createdAt || "-");
} }
function UsersComponent_table_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "table")(1, "thead")(2, "tr")(3, "th");
    i0.ɵɵtext(4, "Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "th");
    i0.ɵɵtext(6, "Unique ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "th");
    i0.ɵɵtext(8, "Created");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "th");
    i0.ɵɵtext(10, "Actions");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "tbody");
    i0.ɵɵtemplate(12, UsersComponent_table_21_tr_12_Template, 12, 3, "tr", 13);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(12);
    i0.ɵɵproperty("ngForOf", ctx_r0.users)("ngForTrackBy", ctx_r0.trackByUserId);
} }
export class UsersComponent {
    constructor(api) {
        this.api = api;
        this.users = [];
        this.editingId = '';
        this.loading = false;
        this.saving = false;
        this.errorMessage = '';
        this.form = { email: '', password: '' };
    }
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading = true;
        this.errorMessage = '';
        this.api.listUsers().subscribe({
            next: (users) => {
                this.users = users;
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
        const payload = { email: this.form.email.trim() };
        if (!this.editingId || this.form.password.trim())
            payload.password = this.form.password;
        const request = this.editingId
            ? this.api.updateUser(this.editingId, payload)
            : this.api.createUser({ email: this.form.email.trim(), password: this.form.password });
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
    edit(user) {
        this.editingId = user.uniqueId;
        this.form = { email: user.email, password: '' };
    }
    remove(user) {
        if (!confirm(`Delete user ${user.email}?`))
            return;
        this.api.deleteUser(user.uniqueId).subscribe({
            next: () => this.load(),
            error: (error) => (this.errorMessage = this.api.getErrorMessage(error))
        });
    }
    reset() {
        this.editingId = '';
        this.form = { email: '', password: '' };
    }
    trackByUserId(_index, user) {
        return user.uniqueId;
    }
    static { this.ɵfac = function UsersComponent_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || UsersComponent)(i0.ɵɵdirectiveInject(i1.ApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: UsersComponent, selectors: [["app-users"]], decls: 22, vars: 9, consts: [[1, "card"], [1, "small"], [1, "grid"], ["placeholder", "Email", 3, "ngModelChange", "ngModel"], ["placeholder", "Password", "type", "password", 3, "ngModelChange", "ngModel"], ["type", "button", 3, "click", "disabled"], ["type", "button", 1, "secondary", 3, "click"], ["class", "error", 4, "ngIf"], [1, "table-header"], ["type", "button", 1, "secondary", 3, "click", "disabled"], ["class", "small", 4, "ngIf"], [4, "ngIf"], [1, "error"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "actions"], ["type", "button", 1, "danger", 3, "click"]], template: function UsersComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "h2");
            i0.ɵɵtext(2, "User CRUD");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p", 1);
            i0.ɵɵtext(4, "Passwords are encrypted with bcrypt in the backend. Password hashes are never displayed in the UI.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 2)(6, "input", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function UsersComponent_Template_input_ngModelChange_6_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.form.email, $event) || (ctx.form.email = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(7, "input", 4);
            i0.ɵɵtwoWayListener("ngModelChange", function UsersComponent_Template_input_ngModelChange_7_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.form.password, $event) || (ctx.form.password = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(8, "button", 5);
            i0.ɵɵlistener("click", function UsersComponent_Template_button_click_8_listener() { return ctx.save(); });
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "button", 6);
            i0.ɵɵlistener("click", function UsersComponent_Template_button_click_10_listener() { return ctx.reset(); });
            i0.ɵɵtext(11, "Reset");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(12, UsersComponent_p_12_Template, 2, 1, "p", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div", 0)(14, "div", 8)(15, "h3");
            i0.ɵɵtext(16, "Users");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "button", 9);
            i0.ɵɵlistener("click", function UsersComponent_Template_button_click_17_listener() { return ctx.load(); });
            i0.ɵɵtext(18, "Refresh");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(19, UsersComponent_p_19_Template, 2, 0, "p", 10)(20, UsersComponent_p_20_Template, 2, 0, "p", 10)(21, UsersComponent_table_21_Template, 13, 2, "table", 11);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.email);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.password);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.saving);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving ? "Saving..." : ctx.editingId ? "Update User" : "Create User", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.errorMessage);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("disabled", ctx.loading);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.loading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.users.length === 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.users.length > 0);
        } }, dependencies: [CommonModule, i2.NgForOf, i2.NgIf, FormsModule, i3.DefaultValueAccessor, i3.NgControlStatus, i3.NgModel], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(UsersComponent, [{
        type: Component,
        args: [{
                selector: 'app-users',
                standalone: true,
                imports: [CommonModule, FormsModule],
                template: `
    <div class="card">
      <h2>User CRUD</h2>
      <p class="small">Passwords are encrypted with bcrypt in the backend. Password hashes are never displayed in the UI.</p>

      <div class="grid">
        <input [(ngModel)]="form.email" placeholder="Email" />
        <input [(ngModel)]="form.password" placeholder="Password" type="password" />
        <button type="button" (click)="save()" [disabled]="saving">
          {{ saving ? 'Saving...' : (editingId ? 'Update User' : 'Create User') }}
        </button>
        <button type="button" class="secondary" (click)="reset()">Reset</button>
      </div>

      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

    <div class="card">
      <div class="table-header">
        <h3>Users</h3>
        <button type="button" class="secondary" (click)="load()" [disabled]="loading">Refresh</button>
      </div>

      <p *ngIf="loading" class="small">Loading users...</p>
      <p *ngIf="!loading && users.length === 0" class="small">No users found.</p>

      <table *ngIf="!loading && users.length > 0">
        <thead>
          <tr><th>Email</th><th>Unique ID</th><th>Created</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users; trackBy: trackByUserId">
            <td>{{ user.email }}</td>
            <td>{{ user.uniqueId }}</td>
            <td>{{ user.createdAt || '-' }}</td>
            <td class="actions">
              <button type="button" class="secondary" (click)="edit(user)">Edit</button>
              <button type="button" class="danger" (click)="remove(user)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
            }]
    }], () => [{ type: i1.ApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(UsersComponent, { className: "UsersComponent", filePath: "app/features/users/users.component.ts", lineNumber: 56 }); })();
//# sourceMappingURL=users.component.js.map