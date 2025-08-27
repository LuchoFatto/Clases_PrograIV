import { Routes } from '@angular/router';
import { Auth } from './auth/auth';

export const routes: Routes = [
    {
        path: "bienvenida",
        loadComponent: () => import('./pages/bienvenida/bienvenida').then((archivo) => archivo.Bienvenida),
    },
    {
        path: "auth",
        component: Auth,
        loadChildren: () => import('./auth/auth.routes').then((archivo) => archivo.authRoutes),
    },
    {
        path: "sobre-mi",
        loadComponent: () => import('./pages/sobre-mi/sobre-mi').then((archivo) => archivo.SobreMi),
    },
    {
        path: "",
        redirectTo: "bienvenida",
        pathMatch: "full"
    },
    {
        path: "**",
        loadComponent: () => import('./pages/error/error').then((archivo) => archivo.Error),
    }
];
