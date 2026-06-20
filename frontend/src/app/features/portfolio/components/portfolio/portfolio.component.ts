import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <div class="portfolio-container">
      <div class="portfolio-header">
        <h1>My Portfolio</h1>
        <button mat-raised-button color="primary" routerLink="/portfolio/upload">
          <mat-icon>cloud_upload</mat-icon>
          Upload Photos
        </button>
      </div>

      <mat-tab-group>
        <!-- All Photos Tab -->
        <mat-tab label="All Photos">
          <div class="photo-grid">
            <mat-card *ngFor="let photo of photos" class="photo-card">
              <img mat-card-image [src]="photo.url" [alt]="photo.title">
              <mat-card-content>
                <h3>{{photo.title}}</h3>
                <div class="photo-tags">
                  <mat-chip *ngFor="let tag of photo.tags">{{tag}}</mat-chip>
                </div>
              </mat-card-content>
              <mat-card-actions>
                <button mat-icon-button [matMenuTriggerFor]="menu">
                  <mat-icon>more_vert</mat-icon>
                </button>
                <mat-menu #menu="matMenu">
                  <button mat-menu-item (click)="editPhoto(photo)">
                    <mat-icon>edit</mat-icon>
                    <span>Edit</span>
                  </button>
                  <button mat-menu-item (click)="deletePhoto(photo)">
                    <mat-icon>delete</mat-icon>
                    <span>Delete</span>
                  </button>
                </mat-menu>
              </mat-card-actions>
            </mat-card>
          </div>
        </mat-tab>

        <!-- Albums Tab -->
        <mat-tab label="Albums">
          <div class="albums-container">
            <div class="albums-grid">
              <mat-card *ngFor="let album of albums" class="album-card" [routerLink]="['/portfolio/albums', album.id]">
                <img mat-card-image [src]="album.coverPhoto" [alt]="album.name">
                <mat-card-content>
                  <h3>{{album.name}}</h3>
                  <p>{{album.photoCount}} photos</p>
                </mat-card-content>
              </mat-card>
            </div>
            <button mat-fab color="primary" class="add-album-btn" (click)="createAlbum()">
              <mat-icon>add</mat-icon>
            </button>
          </div>
        </mat-tab>

        <!-- Categories Tab -->
        <mat-tab label="Categories">
          <div class="categories-container">
            <div class="categories-list">
              <mat-card *ngFor="let category of categories" class="category-card">
                <mat-card-content>
                  <h3>{{category.name}}</h3>
                  <p>{{category.photoCount}} photos</p>
                </mat-card-content>
                <mat-card-actions>
                  <button mat-icon-button (click)="editCategory(category)">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button (click)="deleteCategory(category)">
                    <mat-icon>delete</mat-icon>
                  </button>
                </mat-card-actions>
              </mat-card>
            </div>
            <button mat-raised-button color="primary" (click)="createCategory()">
              <mat-icon>add</mat-icon>
              Add Category
            </button>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .portfolio-container {
      padding: 20px;
    }
    .portfolio-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .photo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
      padding: 20px 0;
    }
    .photo-card {
      position: relative;
    }
    .photo-card img {
      height: 200px;
      object-fit: cover;
    }
    .photo-tags {
      margin-top: 8px;
    }
    .albums-container {
      position: relative;
      padding: 20px 0;
    }
    .albums-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
    }
    .album-card {
      cursor: pointer;
      transition: transform 0.2s;
    }
    .album-card:hover {
      transform: translateY(-5px);
    }
    .add-album-btn {
      position: fixed;
      bottom: 20px;
      right: 20px;
    }
    .categories-container {
      padding: 20px 0;
    }
    .categories-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-bottom: 20px;
    }
    .category-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    mat-icon {
      margin-right: 8px;
    }
  `]
})
export class PortfolioComponent implements OnInit {
  photos: any[] = [];
  albums: any[] = [];
  categories: any[] = [];

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    // TODO: Implement data loading
  }

  editPhoto(photo: any) {
    // TODO: Implement photo editing
    this.snackBar.open('Photo editing will be implemented soon', 'Close', {
      duration: 3000
    });
  }

  deletePhoto(photo: any) {
    // TODO: Implement photo deletion
    this.snackBar.open('Photo deletion will be implemented soon', 'Close', {
      duration: 3000
    });
  }

  createAlbum() {
    // TODO: Implement album creation
    this.snackBar.open('Album creation will be implemented soon', 'Close', {
      duration: 3000
    });
  }

  createCategory() {
    // TODO: Implement category creation
    this.snackBar.open('Category creation will be implemented soon', 'Close', {
      duration: 3000
    });
  }

  editCategory(category: any) {
    // TODO: Implement category editing
    this.snackBar.open('Category editing will be implemented soon', 'Close', {
      duration: 3000
    });
  }

  deleteCategory(category: any) {
    // TODO: Implement category deletion
    this.snackBar.open('Category deletion will be implemented soon', 'Close', {
      duration: 3000
    });
  }
} 