import { Routes } from '@angular/router';
import { LoginForm } from './login-form/login-form';
import { AuthForm } from './auth-form/auth-form';


export const routes: Routes = [
  {
    path: '',
    component: LoginForm,  // page par défaut (http://localhost:4200/)
  },
  {
    path: 'auth',
    component: AuthForm,   // http://localhost:4200/auth
  },
  {
    path: '**',
    redirectTo: '', // redirection si la route est inconnue
  }

];
