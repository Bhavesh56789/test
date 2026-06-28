import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import * as i0 from "@angular/core";
export class AppComponent {
    static { this.ɵfac = function AppComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppComponent, selectors: [["app-root"]], decls: 13, vars: 0, consts: [["routerLink", "/products"], ["routerLink", "/categories"], ["routerLink", "/users"], ["routerLink", "/uploads"], ["routerLink", "/reports"], [1, "container"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "nav")(1, "a", 0);
            i0.ɵɵtext(2, "Products");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "a", 1);
            i0.ɵɵtext(4, "Categories");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "a", 2);
            i0.ɵɵtext(6, "Users");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "a", 3);
            i0.ɵɵtext(8, "Bulk Upload");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "a", 4);
            i0.ɵɵtext(10, "Reports");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "div", 5);
            i0.ɵɵelement(12, "router-outlet");
            i0.ɵɵelementEnd();
        } }, dependencies: [RouterLink, RouterOutlet], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppComponent, [{
        type: Component,
        args: [{
                selector: 'app-root',
                standalone: true,
                imports: [RouterLink, RouterOutlet],
                template: `
    <nav>
      <a routerLink="/products">Products</a>
      <a routerLink="/categories">Categories</a>
      <a routerLink="/users">Users</a>
      <a routerLink="/uploads">Bulk Upload</a>
      <a routerLink="/reports">Reports</a>
    </nav>
    <div class="container"><router-outlet /></div>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "app/app.component.ts", lineNumber: 19 }); })();
//# sourceMappingURL=app.component.js.map