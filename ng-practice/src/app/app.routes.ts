import { Routes } from '@angular/router';
// import { PageNotFoundComponent } from './core/components/page-not-found.component';
// import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // 1. Default Redirect (Best Practice: always use pathMatch: 'full' for empty paths)
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  // 2. Eagerly Loaded Component (Fast initial load for the main screen)
  {
    path: 'dashboard',
    // loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },

  // 3. Lazy Loaded Route with a Guard (Protects the entire transfer section)
  {
    path: 'transfers',
    // canMatch: [authGuard], // Modern alternative to CanLoad
    // loadChildren: () => import('./features/transfers/transfers.routes').then(m => m.TRANSFER_ROUTES)
  },

  // 4. Wildcard Route (Must be last!)
  {
    path: '**',
    // component: PageNotFoundComponent
  }
];
