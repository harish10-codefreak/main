import { Component, OnInit, Inject, PLATFORM_ID, HostListener } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Photo } from '../../../../core/models/album.model';

@Component({
  selector: 'app-photo-viewer-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="fixed inset-0 bg-black/90 flex flex-col">
      <!-- Header -->
      <div class="flex justify-end p-4">
        <button mat-icon-button (click)="close()" class="text-white">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <!-- Main Content -->
      <div class="flex-1 flex items-center justify-center relative">
        <!-- Navigation Buttons -->
        <button *ngIf="hasPrevious" 
                mat-icon-button 
                (click)="previous()"
                class="absolute left-4 text-white/80 hover:text-white">
          <mat-icon>chevron_left</mat-icon>
        </button>

        <button *ngIf="hasNext" 
                mat-icon-button 
                (click)="next()"
                class="absolute right-4 text-white/80 hover:text-white">
          <mat-icon>chevron_right</mat-icon>
        </button>

        <!-- Photo -->
        <div class="max-w-full max-h-full p-4">
          <img [src]="currentPhoto?.url" 
               [alt]="currentPhoto?.title || 'Photo'" 
               class="max-w-full max-h-[calc(100vh-200px)] object-contain">
        </div>
      </div>

      <!-- Footer -->
      <div class="p-4 text-white text-center">
        <h2 class="text-xl font-semibold">{{ currentPhoto?.title || 'Untitled' }}</h2>
        <p class="text-gray-300 mt-2">{{ currentPhoto?.caption || 'No description' }}</p>
        <p class="text-gray-400 mt-1 text-sm">{{ currentPhoto?.createdAt | date:'mediumDate' }}</p>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      width: 100vw;
    }
  `]
})
export class PhotoViewerDialogComponent implements OnInit {
  photos: Photo[] = [];
  currentIndex: number = 0;
  currentPhoto: Photo | null = null;
  hasNext: boolean = false;
  hasPrevious: boolean = false;
  private isBrowser: boolean;

  constructor(
    public dialogRef: MatDialogRef<PhotoViewerDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { photos: Photo[], initialIndex: number },
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.photos = this.data.photos;
      this.currentIndex = this.data.initialIndex;
      this.updateCurrentPhoto();
    }
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (!this.isBrowser) return;
    
    switch (event.key) {
      case 'ArrowLeft':
        if (this.hasPrevious) {
          this.previous();
        }
        break;
      case 'ArrowRight':
        if (this.hasNext) {
          this.next();
        }
        break;
      case 'Escape':
        this.close();
        break;
    }
  }

  updateCurrentPhoto(): void {
    this.currentPhoto = this.photos[this.currentIndex];
    this.hasNext = this.currentIndex < this.photos.length - 1;
    this.hasPrevious = this.currentIndex > 0;
  }

  next(): void {
    if (this.hasNext) {
      this.currentIndex++;
      this.updateCurrentPhoto();
    }
  }

  previous(): void {
    if (this.hasPrevious) {
      this.currentIndex--;
      this.updateCurrentPhoto();
    }
  }

  close(): void {
    this.dialogRef.close();
  }
} 