import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AlbumService } from '../../../../core/services/album.service';

@Component({
  selector: 'app-upload-photo-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="upload-dialog">
      <h2 mat-dialog-title>Upload Photo</h2>
      <mat-dialog-content>
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Title</mat-label>
            <input matInput formControlName="title" placeholder="Enter photo title">
            <mat-error *ngIf="form.get('title')?.hasError('required')">
              Title is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Description</mat-label>
            <textarea matInput formControlName="description" placeholder="Enter photo description"></textarea>
          </mat-form-field>

          <div class="file-upload" (dragover)="onDragOver($event)" (dragleave)="onDragLeave($event)" (drop)="onDrop($event)">
            <input type="file" #fileInput (change)="onFileSelected($event)" accept="image/*" style="display: none">
            <div class="upload-area" [class.dragover]="isDragging" (click)="fileInput.click()">
              <mat-icon>cloud_upload</mat-icon>
              <p>Drag and drop a photo here or click to browse</p>
              <p class="file-info" *ngIf="selectedFile">
                Selected file: {{ selectedFile.name }}
              </p>
            </div>
          </div>

          <mat-progress-bar mode="determinate" [value]="uploadProgress" *ngIf="isUploading"></mat-progress-bar>
        </form>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="!form.valid || !selectedFile || isUploading">
          <mat-spinner diameter="20" *ngIf="isUploading"></mat-spinner>
          <span *ngIf="!isUploading">Upload</span>
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .upload-dialog {
      padding: 20px;
      max-width: 500px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .file-upload {
      margin: 20px 0;
    }
    .upload-area {
      border: 2px dashed #ccc;
      border-radius: 4px;
      padding: 20px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .upload-area:hover {
      border-color: #666;
    }
    .upload-area.dragover {
      border-color: #2196f3;
      background-color: rgba(33, 150, 243, 0.1);
    }
    .upload-area mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #666;
    }
    .file-info {
      margin-top: 8px;
      color: #666;
    }
    mat-progress-bar {
      margin-top: 16px;
    }
  `]
})
export class UploadPhotoDialogComponent {
  form: FormGroup;
  selectedFile: File | null = null;
  isDragging = false;
  isUploading = false;
  uploadProgress = 0;

  constructor(
    private fb: FormBuilder,
    private albumService: AlbumService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<UploadPhotoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { albumId: number }
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['']
    });
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  private handleFile(file: File): void {
    // Check file type
    if (!file.type.startsWith('image/')) {
      this.snackBar.open('Please select an image file', 'Close', { duration: 3000 });
      return;
    }

    // Check file size (16MB max)
    if (file.size > 16 * 1024 * 1024) {
      this.snackBar.open('File size must be less than 16MB', 'Close', { duration: 3000 });
      return;
    }

    this.selectedFile = file;
  }

  onSubmit(): void {
    if (this.form.valid && this.selectedFile) {
      this.isUploading = true;
      this.uploadProgress = 0;

      const formData = new FormData();
      formData.append('photo', this.selectedFile, this.selectedFile.name);
      formData.append('title', this.form.get('title')?.value);
      formData.append('description', this.form.get('description')?.value || '');

      this.albumService.uploadPhoto(
        this.data.albumId,
        this.selectedFile,
        this.form.get('title')?.value,
        this.form.get('description')?.value || ''
      ).subscribe({
        next: (response) => {
          this.uploadProgress = 100;
          this.snackBar.open('Photo uploaded successfully', 'Close', { duration: 3000 });
          this.dialogRef.close(response);
        },
        error: (error) => {
          console.error('Upload error:', error);
          this.snackBar.open(error.error?.error || 'Failed to upload photo', 'Close', { duration: 3000 });
          this.isUploading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 