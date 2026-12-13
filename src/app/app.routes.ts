import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  { path: 'tools/:id', children: [] },
  { path: '**', redirectTo: '' }
];
