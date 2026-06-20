import { Routes } from '@angular/router';

export const PORTFOLIO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/portfolio/portfolio.component').then(m => m.PortfolioComponent)
  },
  {
    path: 'upload',
    loadComponent: () => import('./components/upload/upload.component').then(m => m.PhotoUploadComponent)
  },
  {
    path: 'albums',
    loadComponent: () => import('./components/albums/albums.component').then(m => m.AlbumsComponent)
  },
  {
    path: 'albums/:id',
    loadComponent: () => import('./components/album-detail/album-detail.component').then(m => m.AlbumDetailComponent)
  },
  {
    path: 'categories',
    loadComponent: () => import('./components/categories/categories.component').then(m => m.CategoriesComponent)
  }
]; 