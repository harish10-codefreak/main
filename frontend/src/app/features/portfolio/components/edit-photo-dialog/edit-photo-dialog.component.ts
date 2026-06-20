import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AlbumService } from '../../../../core/services/album.service';
import { Photo } from '../../../../core/models/album.model';

@Component({
  selector: 'app-edit-photo-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule
  ],
  template: `
    <div class="p-6">
      <h2 mat-dialog-title class="text-xl font-bold mb-4">Edit Photo</h2>
      
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <mat-form-field appearance="outline" class="w-full mb-4">
          <mat-label>Title</mat-label>
          <input matInput formControlName="title" placeholder="Enter photo title">
          <mat-error *ngIf="form.get('title')?.hasError('required')">
            Title is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="w-full mb-4">
          <mat-label>Caption</mat-label>
          <textarea matInput formControlName="caption" rows="3" placeholder="Enter photo caption"></textarea>
        </mat-form-field>

        <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

        <div mat-dialog-actions class="flex justify-end gap-2 mt-4">
          <button mat-button type="button" (click)="onCancel()">Cancel</button>
          <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid || loading">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  `
})
export class EditPhotoDialogComponent {
  form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditPhotoDialogComponent>,
    private albumService: AlbumService,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { photo: Photo }
  ) {
    this.form = this.fb.group({
      title: [data.photo.title, [Validators.required]],
      caption: [data.photo.caption]
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.loading = true;
      const updatedPhoto = {
        ...this.data.photo,
        title: this.form.value.title,
        caption: this.form.value.caption
      };

      this.albumService.updatePhoto(this.data.photo.albumId, this.data.photo.id, updatedPhoto).subscribe({
        next: () => {
          this.snackBar.open('Photo updated successfully', 'Close', { duration: 3000 });
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.error('Error updating photo:', error);
          this.snackBar.open('Failed to update photo', 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 