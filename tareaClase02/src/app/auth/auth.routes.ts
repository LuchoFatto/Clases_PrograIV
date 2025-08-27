import { Routes } from '@angular/router';


export const authRoutes: Routes = [
    {
        path: "",
        redirectTo: "login",
        pathMatch: "full"
    },
    {
        path: "registro",
        loadComponent: () => import('./registro/registro').then((archivo) => archivo.Registro),
    },
    {
        path: "login",
        loadComponent: () => import('./login/login').then((archivo) => archivo.Login),
    },
]