import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AlbumService } from '../../../../core/services/album.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Album, Photo } from '../../../../core/models/album.model';
import { UploadPhotoDialogComponent } from '../upload-photo-dialog/upload-photo-dialog.component';
import { EditPhotoDialogComponent } from '../edit-photo-dialog/edit-photo-dialog.component';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { PhotoViewerDialogComponent } from '../photo-viewer-dialog/photo-viewer-dialog.component';

@Component({
  selector: 'app-album-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatMenuModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header Section -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div class="flex flex-col space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h1 class="text-3xl font-bold text-gray-900">{{ album?.title }}</h1>
                <p class="mt-2 text-gray-600">{{ album?.description }}</p>
              </div>
              <div class="flex space-x-3">
                <button mat-raised-button color="primary" (click)="openUploadPhotoDialog()">
                  <mat-icon class="mr-2">add_photo_alternate</mat-icon>
                  Add Photos
                </button>
                <button mat-stroked-button color="primary" (click)="editAlbum()">
                  <mat-icon class="mr-2">edit</mat-icon>
                  Edit Album
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Loading State -->
        <div *ngIf="loading" class="flex justify-center items-center py-12">
          <mat-spinner diameter="40"></mat-spinner>
        </div>

        <!-- Error State -->
        <div *ngIf="error" class="text-center py-12 bg-white rounded-lg shadow">
          <mat-icon class="text-red-400" style="font-size: 48px; width: 48px; height: 48px;">error_outline</mat-icon>
          <h2 class="text-xl font-semibold text-gray-700 mt-4">Error Loading Album</h2>
          <p class="text-gray-500 mt-2">{{ error }}</p>
          <button mat-raised-button color="primary" (click)="retryLoading()" class="mt-4">
            <mat-icon>refresh</mat-icon>
            Try Again
          </button>
        </div>

        <!-- Empty State -->
        <div *ngIf="!loading && !error && album && (!album.photos || album.photos.length === 0)" 
             class="text-center py-16 bg-white rounded-lg shadow">
          <mat-icon class="text-gray-400" style="font-size: 48px; width: 48px; height: 48px;">photo_library</mat-icon>
          <h2 class="text-xl font-semibold text-gray-700 mt-4">No Photos Yet</h2>
          <p class="text-gray-500 mt-2 max-w-sm mx-auto">Start building your photo collection by uploading your first photo.</p>
          <button mat-raised-button color="primary" (click)="openUploadPhotoDialog()" class="mt-6">
            <mat-icon>add_photo_alternate</mat-icon>
            Upload Photos
          </button>
        </div>

        <!-- Photos Grid -->
        <div *ngIf="!loading && !error && album && album.photos && album.photos.length > 0" 
             class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <mat-card *ngFor="let photo of album.photos; let i = index" 
                   class="photo-card">
            <!-- Image Container -->
            <div class="relative">
              <div class="image-container cursor-pointer" (click)="openPhotoViewer(i)">
                <img [src]="photo.url" 
                     [alt]="photo.title || 'Photo'" 
                     class="w-full h-48 object-cover"
                     (error)="handleImageError($event)"
                     loading="lazy">
              </div>
              
              <!-- Actions -->
              <div class="absolute top-2 right-2">
                <button mat-icon-button [matMenuTriggerFor]="photoMenu" 
                        [matTooltip]="'More options'"
                        class="bg-white/90">
                  <mat-icon>more_vert</mat-icon>
                </button>
                <mat-menu #photoMenu="matMenu">
                  <button mat-menu-item (click)="editPhoto(photo)">
                    <mat-icon>edit</mat-icon>
                    <span>Edit</span>
                  </button>
                  <button mat-menu-item (click)="deletePhoto(photo)">
                    <mat-icon>delete</mat-icon>
                    <span>Delete</span>
                  </button>
                </mat-menu>
              </div>
            </div>

            <!-- Photo Info -->
            <mat-card-content class="p-3">
              <h3 class="text-base font-medium text-gray-900 truncate">{{ photo.title || 'Untitled' }}</h3>
              <p class="mt-1 text-sm text-gray-500 line-clamp-1">{{ photo.caption || 'No description' }}</p>
              <div class="mt-2 flex items-center text-xs text-gray-400">
                <mat-icon class="text-gray-400 mr-1" style="font-size: 14px; width: 14px; height: 14px;">schedule</mat-icon>
                {{ photo.createdAt | date:'mediumDate' }}
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }

    .photo-card {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .image-container {
      position: relative;
      width: 100%;
      height: 192px;
      overflow: hidden;
      background-color: #f3f4f6;
    }

    .image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    mat-card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
  `]
})
export class AlbumDetailComponent implements OnInit {
  album: Album | null = null;
  loading = false;
  error: string | null = null;
  private isBrowser: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private albumService: AlbumService,
    private authService: AuthService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser && !this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadAlbum();
  }

  loadAlbum(): void {
    const albumId = Number(this.route.snapshot.paramMap.get('id'));
    if (albumId) {
      this.loading = true;
      this.error = null;
      this.albumService.getAlbum(albumId).subscribe({
        next: (album) => {
          this.album = album;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading album:', error);
          if (error.status === 401 && this.isBrowser) {
            this.authService.logout();
            this.router.navigate(['/login']);
          } else {
            this.error = 'Failed to load album. Please try again.';
            this.loading = false;
          }
        }
      });
    }
  }

  retryLoading(): void {
    this.loadAlbum();
  }

  handleImageError(event: Event): void {
    if (this.isBrowser) {
      const imgElement = event.target as HTMLImageElement;
      imgElement.src = 'assets/images/placeholder.jpg';
    }
  }

  openPhotoViewer(index: number): void {
    if (!this.isBrowser || !this.album?.photos) return;

    this.dialog.open(PhotoViewerDialogComponent, {
      maxWidth: '100vw',
      maxHeight: '100vh',
      height: '100%',
      width: '100%',
      panelClass: 'fullscreen-dialog',
      data: {
        photos: this.album.photos,
        initialIndex: index
      }
    });
  }

  openUploadPhotoDialog(): void {
    if (!this.isBrowser) return;
    
    const dialogRef = this.dialog.open(UploadPhotoDialogComponent, {
      width: '500px',
      data: { albumId: this.album?.id }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAlbum();
      }
    });
  }

  editPhoto(photo: Photo): void {
    if (!this.isBrowser) return;
    
    const dialogRef = this.dialog.open(EditPhotoDialogComponent, {
      width: '500px',
      data: { photo }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAlbum();
      }
    });
  }

  deletePhoto(photo: Photo): void {
    if (!this.isBrowser) return;
    
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Photo',
        message: 'Are you sure you want to delete this photo? This action cannot be undone.'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && this.album) {
        this.albumService.deletePhoto(this.album.id, photo.id).subscribe({
          next: () => {
            this.snackBar.open('Photo deleted successfully', 'Close', { duration: 3000 });
            this.loadAlbum();
          },
          error: (error) => {
            console.error('Error deleting photo:', error);
            if (error.status === 401 && this.isBrowser) {
              this.authService.logout();
              this.router.navigate(['/login']);
            } else {
              this.snackBar.open('Failed to delete photo', 'Close', { duration: 3000 });
            }
          }
        });
      }
    });
  }

  editAlbum(): void {
    if (!this.isBrowser) return;
    this.snackBar.open('Album editing coming soon!', 'Close', { duration: 3000 });
  }
} 