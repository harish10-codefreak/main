import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { PhotoService, Photo, UploadProgress } from '../../../../core/services/photo.service';
import { CategoryService, Category } from '../../../../core/services/category.service';
import { AlbumService, Album } from '../../../../core/services/album.service';

@Component({
  selector: 'app-photo-upload',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatChipsModule,
    MatSelectModule
  ],
  template: `
    <div class="upload-container"
         (dragover)="onDragOver($event)"
         (dragleave)="onDragLeave($event)"
         (drop)="onDrop($event)"
         [class.drag-over]="isDragging">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Upload Photos</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="upload-area" *ngIf="!selectedFiles.length">
            <mat-icon class="upload-icon">cloud_upload</mat-icon>
            <p>Drag and drop photos here or click to select files</p>
            <input type="file" #fileInput multiple accept="image/*" (change)="onFileSelected($event)" style="display: none">
            <button mat-raised-button color="primary" (click)="fileInput.click()">
              Select Files
            </button>
          </div>

          <div class="selected-files" *ngIf="selectedFiles.length">
            <div class="file-list">
              <div *ngFor="let file of selectedFiles" class="file-item">
                <img [src]="getPreviewUrl(file)" class="file-preview">
                <div class="file-info">
                  <span class="file-name">{{file.name}}</span>
                  <mat-progress-bar *ngIf="uploadProgress[file.name]"
                                 [value]="uploadProgress[file.name].progress"
                                 [color]="uploadProgress[file.name].status === 'error' ? 'warn' : 'primary'">
                  </mat-progress-bar>
                </div>
                <button mat-icon-button (click)="removeFile(file)">
                  <mat-icon>close</mat-icon>
                </button>
              </div>
            </div>

            <form [formGroup]="uploadForm" class="upload-form">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Title</mat-label>
                <input matInput formControlName="title" placeholder="Enter photo title">
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Description</mat-label>
                <textarea matInput formControlName="description" rows="3" placeholder="Enter photo description"></textarea>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Category</mat-label>
                <mat-select formControlName="categoryId">
                  <mat-option [value]="null">None</mat-option>
                  <mat-option *ngFor="let category of categories" [value]="category.id">
                    {{category.name}}
                  </mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Album</mat-label>
                <mat-select formControlName="albumId">
                  <mat-option [value]="null">None</mat-option>
                  <mat-option *ngFor="let album of albums" [value]="album.id">
                    {{album.name}}
                  </mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Tags</mat-label>
                <mat-chip-grid #chipGrid>
                  <mat-chip-row *ngFor="let tag of tags"
                              (removed)="removeTag(tag)">
                    {{tag}}
                    <button matChipRemove>
                      <mat-icon>cancel</mat-icon>
                    </button>
                  </mat-chip-row>
                </mat-chip-grid>
                <input placeholder="New tag..."
                       [matChipInputFor]="chipGrid"
                       (matChipInputTokenEnd)="addTag($event)">
              </mat-form-field>

              <div class="button-container">
                <button mat-raised-button color="primary" (click)="uploadFiles()" [disabled]="isUploading">
                  Upload Photos
                </button>
              </div>
            </form>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .upload-container {
      padding: 20px;
      min-height: calc(100vh - 64px);
    }
    .upload-area {
      border: 2px dashed #ccc;
      border-radius: 4px;
      padding: 40px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .drag-over {
      border-color: #1976d2;
      background-color: rgba(25, 118, 210, 0.1);
    }
    .upload-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #666;
    }
    .selected-files {
      margin-top: 20px;
    }
    .file-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 20px;
    }
    .file-item {
      position: relative;
      border: 1px solid #eee;
      border-radius: 4px;
      padding: 8px;
    }
    .file-preview {
      width: 100%;
      height: 150px;
      object-fit: cover;
      border-radius: 4px;
    }
    .file-info {
      margin-top: 8px;
    }
    .file-name {
      font-size: 12px;
      color: #666;
      display: block;
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .upload-form {
      margin-top: 20px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .button-container {
      display: flex;
      justify-content: flex-end;
      margin-top: 20px;
    }
  `]
})
export class PhotoUploadComponent implements OnInit {
  uploadForm: FormGroup;
  selectedFiles: File[] = [];
  uploadProgress: { [key: string]: UploadProgress } = {};
  isDragging = false;
  isUploading = false;
  categories: Category[] = [];
  albums: Album[] = [];
  tags: string[] = [];

  constructor(
    private fb: FormBuilder,
    private photoService: PhotoService,
    private categoryService: CategoryService,
    private albumService: AlbumService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.uploadForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      categoryId: [null],
      albumId: [null]
    });
  }

  ngOnInit() {
    // Load categories and albums
    this.loadCategories();
    this.loadAlbums();
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(Array.from(files));
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(Array.from(input.files));
    }
  }

  handleFiles(files: File[]) {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    this.selectedFiles = [...this.selectedFiles, ...imageFiles];
  }

  removeFile(file: File) {
    this.selectedFiles = this.selectedFiles.filter(f => f !== file);
    delete this.uploadProgress[file.name];
  }

  getPreviewUrl(file: File): string {
    return URL.createObjectURL(file);
  }

  addTag(event: any) {
    const value = (event.value || '').trim();
    if (value) {
      this.tags.push(value);
      event.chipInput!.clear();
    }
  }

  removeTag(tag: string) {
    const index = this.tags.indexOf(tag);
    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  uploadFiles() {
    if (this.selectedFiles.length === 0 || this.uploadForm.invalid) {
      return;
    }

    this.isUploading = true;
    const formValue = this.uploadForm.value;

    this.selectedFiles.forEach(file => {
      const metadata: Partial<Photo> = {
        title: formValue.title,
        description: formValue.description,
        categoryId: formValue.categoryId,
        albumId: formValue.albumId,
        tags: this.tags
      };

      this.photoService.uploadPhoto(file, 1, metadata).subscribe({
        next: (progress) => {
          this.uploadProgress[file.name] = progress;
          if (progress.status === 'complete') {
            this.snackBar.open('Upload complete!', 'Close', { duration: 3000 });
            this.router.navigate(['/portfolio']);
          }
        },
        error: (error) => {
          this.uploadProgress[file.name] = {
            progress: 0,
            status: 'error',
            error: error.message
          };
          this.snackBar.open('Upload failed: ' + error.message, 'Close', { duration: 5000 });
        }
      });
    });
  }

  private loadCategories() {
    this.categoryService.getCategories(1).subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => this.snackBar.open('Failed to load categories', 'Close', { duration: 3000 })
    });
  }

  private loadAlbums() {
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
} 