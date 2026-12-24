import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Privacy } from './pages/privacy/privacy';
import { Terms } from './pages/terms/terms';
import { Support } from './pages/support/support';
import { Philippines } from './pages/philippines/philippines';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'ph', component: Philippines },
  { path: 'privacy', component: Privacy },
  { path: 'terms', component: Terms },
  { path: 'support', component: Support },
  { path: '**', redirectTo: '' },
];
