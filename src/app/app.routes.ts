import { Routes } from '@angular/router';
import { Login } from './componentes/login/login';
import { Dashboard } from './componentes/dashboard/dashboard';
import { ListadoProyectos } from './componentes/listado-proyectos/listado-proyectos';
import { NuevoProyecto } from './componentes/nuevo-proyecto/nuevo-proyecto';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'pantallaInicio', component: Dashboard },
  { path: 'listadoProyectos', component: ListadoProyectos },
  { path: 'creacionNuevoProyecto', component: NuevoProyecto },
  { path: 'gestionProyecto/:id', component: ListadoProyectos }, 
  { path: '**', redirectTo: '/login' }

];
