import { Routes } from '@angular/router';
import { Bienvenida } from './pages/bienvenida/bienvenida';
import { Login } from './pages/login/login';
import { Bindeos } from './pages/bindeos/bindeos';
// import { Error } from './pages/error/error';
import { Auth } from './pages/auth/auth';


export const routes: Routes = [
    {
        path: "",
        redirectTo: "bienvenida",
        pathMatch: "full"
    },
    {
        path: "bienvenida",
        component: Bienvenida,
    },
    {
        path: "auth",
        component: Auth,
        children: [
            {
                path: "login",
                loadComponent: () => import('./pages/login/login').then((archivo) => archivo.Login),
            },
            {
                path: "registro",
                loadComponent: () => import('./pages/registro/registro').then((archivo) => archivo.Registro),
            }
        ]
    },
    {
        path: "login",
        component: Login,
    },
    {
        path: "bindeos",
        component: Bindeos,
    },
    {
        path: "**",
        loadComponent: () => import('./pages/error/error').then((archivo) => archivo.Error),
    },


];
