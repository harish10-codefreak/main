import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { CreateAlbumDialogComponent } from '../create-album-dialog/create-album-dialog.component';
import { AlbumService } from '../../../../core/services/album.service';
import { Album } from '../../../../core/models/album.model';

@Component({
  selector: 'app-album-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <div class="album-list-container">
      <div class="header">
        <h1>My Albums</h1>
        <button mat-raised-button color="primary" (click)="openCreateAlbumDialog()">
          <mat-icon>add</mat-icon>
          Create Album
        </button>
      </div>

      <div class="albums-grid">
        <mat-card *ngFor="let album of albums" class="album-card">
          <img mat-card-image [src]="album.coverPhoto || 'assets/default-album.jpg'" [alt]="album.title">
          <mat-card-content>
            <h2>{{ album.title }}</h2>
            <p>{{ album.description }}</p>
            <p class="photo-count">{{ album.photos?.length || 0 }} photos</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button [routerLink]="['/portfolio/albums', album.id]">
              <mat-icon>visibility</mat-icon>
              View
            </button>
            <button mat-button (click)="deleteAlbum(album.id)">
              <mat-icon>delete</mat-icon>
              Delete
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .album-list-container {
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .albums-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }
    .album-card {
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .album-card img {
      height: 200px;
      object-fit: cover;
    }
    .photo-count {
      color: #666;
      font-size: 0.9em;
    }
    mat-card-actions {
      margin-top: auto;
      display: flex;
      justify-content: space-between;
    }
  `]
})
export class AlbumListComponent implements OnInit {
  albums: Album[] = [];

  constructor(
    private albumService: AlbumService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadAlbums();
  }

  loadAlbums(): void {
    this.albumService.getAlbums().subscribe({
      next: (albums) => {
        this.albums = albums;
      },
      error: (error) => {
        console.error('Error loading albums:', error);
        this.snackBar.open('Failed to load albums', 'Close', { duration: 3000 });
      }
    });
  }

  openCreateAlbumDialog(): void {
    const dialogRef = this.dialog.open(CreateAlbumDialogComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAlbums();
      }
    });
  }

  deleteAlbum(albumId: number): void {
    if (confirm('Are you sure you want to delete this album?')) {
      this.albumService.deleteAlbum(albumId).subscribe({
        next: () => {
          this.loadAlbums();
          this.snackBar.open('Album deleted successfully', 'Close', { duration: 3000 });
        },
        error: (error) => {
          console.error('Error deleting album:', error);
          this.snackBar.open('Failed to delete album', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 