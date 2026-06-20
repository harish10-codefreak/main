import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { CreateAlbumDialogComponent } from '../dialogs/create-album-dialog.component';

@Component({
  selector: 'app-albums',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <div class="albums-container">
      <div class="header">
        <div class="title-section">
          <h1>My Albums</h1>
          <p class="subtitle">Create and manage your photo albums</p>
        </div>
        <button mat-raised-button color="primary" (click)="openCreateAlbumDialog()">
          <mat-icon>add_photo_alternate</mat-icon>
          Create New Album
        </button>
      </div>

      <div class="albums-grid" *ngIf="albums.length > 0; else noAlbums">
        <mat-card *ngFor="let album of albums" class="album-card" (click)="viewAlbum(album)">
          <div class="album-cover">
            <img [src]="album.coverPhoto || 'assets/default-album.jpg'" [alt]="album.title">
            <div class="album-overlay">
              <button mat-icon-button color="primary" (click)="viewAlbum(album); $event.stopPropagation()">
                <mat-icon>visibility</mat-icon>
              </button>
            </div>
          </div>
          <mat-card-content>
            <h2>{{album.title}}</h2>
            <p class="description">{{album.description || 'No description'}}</p>
            <div class="album-meta">
              <span class="photo-count">
                <mat-icon>photo_library</mat-icon>
                {{album.photos?.length || 0}} photos
              </span>
              <span class="created-date">
                <mat-icon>calendar_today</mat-icon>
                {{album.created_at | date}}
              </span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <ng-template #noAlbums>
        <div class="no-albums">
          <mat-icon>photo_library</mat-icon>
          <h2>No Albums Yet</h2>
          <p>Create your first album to start sharing your photos</p>
          <button mat-raised-button color="primary" (click)="openCreateAlbumDialog()">
            <mat-icon>add_photo_alternate</mat-icon>
            Create Album
          </button>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .albums-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }
    .title-section {
      h1 {
        margin: 0;
        font-size: 32px;
        color: #333;
      }
      .subtitle {
        margin: 8px 0 0;
        color: #666;
      }
    }
    .albums-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }
    .album-card {
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.1);
      }
    }
    .album-cover {
      position: relative;
      height: 200px;
      overflow: hidden;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .album-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.3);
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.2s;
      }
      &:hover .album-overlay {
        opacity: 1;
      }
    }
    .album-meta {
      display: flex;
      justify-content: space-between;
      margin-top: 16px;
      color: #666;
      font-size: 14px;
      .photo-count, .created-date {
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }
    .no-albums {
      text-align: center;
      padding: 48px;
      background: #f5f5f5;
      border-radius: 8px;
      mat-icon {
        font-size: 48px;
        width: 48px;
        height: 48px;
        color: #666;
      }
      h2 {
        margin: 16px 0 8px;
        color: #333;
      }
      p {
        color: #666;
        margin-bottom: 24px;
      }
    }
  `]
})
export class AlbumsComponent implements OnInit {
  albums: any[] = [];

  constructor(
    private http: HttpClient,
    private dialog: MatDialog,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadAlbums();
  }

  loadAlbums(): void {
    this.http.get(`${environment.apiUrl}/portfolio/albums`).subscribe({
      next: (response: any) => {
        this.albums = response;
      },
      error: (error) => {
        this.snackBar.open('Failed to load albums. Please try again.', 'Close', { duration: 3000 });
        console.error('Failed to load albums:', error);
      }
    });
  }

  openCreateAlbumDialog(): void {
    const dialogRef = this.dialog.open(CreateAlbumDialogComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.albums.unshift(result);
        this.snackBar.open('Album created successfully', 'Close', { duration: 3000 });
      }
    });
  }

  viewAlbum(album: any): void {
    this.router.navigate(['/portfolio/albums', album.id]);
  }
} 