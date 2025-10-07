import { Routes } from "@angular/router";
export const EMPRESA_ROUTES: Routes = [
{
path: "dashboard",
loadComponent: () =>
import("./pages/dashboard/dashboard")
.then(m => m.Dashboard),
},
{ path: "", pathMatch: "full", redirectTo: "dashboard" },
];