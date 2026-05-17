import { Routes } from '@angular/router';
import { ListeComponent } from './pages/liste/liste';
import { AjouterComponent } from './pages/ajouter/ajouter';
import { DetailComponent } from './pages/detail/detail';

export const routes: Routes = [
  { path: '', component: ListeComponent },
  { path: 'ajouter', component: AjouterComponent },
  { path: 'tache/:id', component: DetailComponent },
  { path: '**', redirectTo: '' }
];