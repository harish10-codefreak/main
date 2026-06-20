import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { PhotographerGuard } from './core/guards/photographer.guard';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'portfolio',
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'albums', pathMatch: 'full' },
      { 
        path: 'albums',
        loadComponent: () => import('./features/portfolio/components/album-list/album-list.component').then(m => m.AlbumListComponent)
      },
      { 
        path: 'albums/:id',
        loadComponent: () => import('./features/portfolio/components/album-detail/album-detail.component').then(m => m.AlbumDetailComponent)
      }
    ]
  },
  {
    path: 'user',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/user/user.routes').then(m => m.USER_ROUTES)
  },
  {
    path: 'photographer',
    canActivate: [AuthGuard, PhotographerGuard],
    loadChildren: () => import('./features/photographer/photographer.routes').then(m => m.PHOTOGRAPHER_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
