import { Routes } from "@angular/router";
export const AUTH_ROUTES: Routes = [
{
path: "login-empresa",
loadComponent: () =>
import("./pages/empresaacceso/empresa-login")
.then(m => m.EmpresaLogin),
},


{path: "login-profesional",
loadComponent: () =>
import("./pages/profesional-login/profesional-login")
.then(m => m.ProfesionalLogin),
},
{ path: "", pathMatch: "full", redirectTo: "login-empresa" },

{
    path: "empresa-registro",
    loadComponent: () =>
      import("./pages/empresa-registro/empresa-registro")
        .then((m) => m.RegistroEmpresaComponent), 
  },
  
];

