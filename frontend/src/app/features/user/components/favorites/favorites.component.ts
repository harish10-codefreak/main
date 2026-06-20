import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PhotoService, Photo } from '../../../../core/services/photo.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  template: `
    <div class="favorites-container">
      <div class="header">
        <h1>Favorite Photos</h1>
      </div>

      <div class="photos-grid">
        <mat-card *ngFor="let photo of favorites" class="photo-card">
          <img mat-card-image [src]="photo.url" [alt]="photo.title">
          <mat-card-content>
            <h3>{{photo.title}}</h3>
            <p>{{photo.description}}</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="warn" (click)="removeFromFavorites(photo)">
              <mat-icon>favorite</mat-icon>
              Remove
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <div class="empty-state" *ngIf="favorites.length === 0">
        <mat-icon>favorite_border</mat-icon>
        <h2>No favorite photos yet</h2>
        <p>Start adding photos to your favorites to see them here.</p>
      </div>
    </div>
  `,
  styles: [`
    .favorites-container {
      padding: 20px;
    }
    .header {
      margin-bottom: 20px;
    }
    .photos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }
    .photo-card {
      transition: transform 0.2s;
    }
    .photo-card:hover {
      transform: translateY(-5px);
    }
    .empty-state {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    .empty-state mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }
  `]
})
export class FavoritesComponent implements OnInit {
  favorites: Photo[] = [];

  constructor(
    private photoService: PhotoService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    // TODO: Implement getFavorites method in PhotoService
    this.snackBar.open('Favorites feature coming soon', 'Close', { duration: 3000 });
  }

  removeFromFavorites(photo: Photo) {
    // TODO: Implement removeFromFavorites method in PhotoService
    this.snackBar.open('Remove from favorites feature coming soon', 'Close', { duration: 3000 });
  }
} 