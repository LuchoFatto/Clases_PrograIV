import { Routes } from '@angular/router';
import { Bienvenida } from './bienvenida/bienvenida';
import { Login } from './login/login';
import { Bindeos } from './bindeos/bindeos';
import { Error } from './error/error';

export const routes: Routes = [
    {
        path: "bienvenida",
        component: Bienvenida,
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
        path: "error",
        component: Error,
    },
    

];


// /tutoriales -> Tutoriales


