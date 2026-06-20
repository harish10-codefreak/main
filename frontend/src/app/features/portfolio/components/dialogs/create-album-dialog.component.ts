import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-create-album-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <h2 mat-dialog-title>Create New Album</h2>
      <form [formGroup]="albumForm" (ngSubmit)="onSubmit()">
        <mat-dialog-content>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Album Title</mat-label>
            <input matInput formControlName="title" placeholder="Enter album title">
            <mat-error *ngIf="albumForm.get('title')?.hasError('required')">
              Title is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Description</mat-label>
            <textarea matInput formControlName="description" 
                      placeholder="Enter album description" 
                      rows="4"></textarea>
          </mat-form-field>

          <div class="upload-section">
            <input type="file" 
                   #fileInput 
                   (change)="onFileSelected($event)" 
                   accept="image/*" 
                   style="display: none">
            <button type="button" 
                    mat-stroked-button 
                    (click)="fileInput.click()"
                    [disabled]="isUploading">
              <mat-icon>add_photo_alternate</mat-icon>
              {{ coverPhoto ? 'Change Cover Photo' : 'Add Cover Photo' }}
            </button>
            <div class="preview" *ngIf="coverPhoto">
              <img [src]="coverPhoto" alt="Cover preview">
              <button type="button" 
                      mat-icon-button 
                      color="warn" 
                      (click)="removeCoverPhoto()"
                      [disabled]="isUploading">
                <mat-icon>close</mat-icon>
              </button>
            </div>
          </div>
        </mat-dialog-content>

        <mat-dialog-actions align="end">
          <button mat-button type="button" (click)="onCancel()">Cancel</button>
          <button mat-raised-button 
                  color="primary" 
                  type="submit"
                  [disabled]="albumForm.invalid || isUploading">
            <mat-icon>add</mat-icon>
            Create Album
          </button>
        </mat-dialog-actions>
      </form>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 24px;
      max-width: 500px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    .upload-section {
      margin: 16px 0;
      .preview {
        margin-top: 16px;
        position: relative;
        width: 200px;
        height: 200px;
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }
        button {
          position: absolute;
          top: -8px;
          right: -8px;
          background: white;
        }
      }
    }
    mat-dialog-actions {
      padding: 16px 0 0;
      button {
        margin-left: 8px;
      }
    }
  `]
})
export class CreateAlbumDialogComponent {
  albumForm: FormGroup;
  coverPhoto: string | null = null;
  isUploading = false;

  constructor(
    private dialogRef: MatDialogRef<CreateAlbumDialogComponent>,
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.albumForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['']
    });
  }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.coverPhoto = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeCoverPhoto(): void {
    this.coverPhoto = null;
  }

  onSubmit(): void {
    if (this.albumForm.valid) {
      this.isUploading = true;
      const formData = new FormData();
      formData.append('title', this.albumForm.get('title')?.value);
      formData.append('description', this.albumForm.get('description')?.value);
      
      if (this.coverPhoto) {
        // Convert base64 to blob
        const byteString = atob(this.coverPhoto.split(',')[1]);
        const mimeString = this.coverPhoto.split(',')[0].split(':')[1].split(';')[0];
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) {
          ia[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([ab], { type: mimeString });
        formData.append('coverPhoto', blob, 'cover.jpg');
      }

      this.http.post(`${environment.apiUrl}/portfolio/albums`, formData).subscribe({
        next: (response) => {
          this.dialogRef.close(response);
        },
        error: (error) => {
          console.error('Failed to create album:', error);
          this.isUploading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 