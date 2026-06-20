import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AlbumService } from '../../../../core/services/album.service';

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
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <h2 mat-dialog-title>Create New Album</h2>
    <form [formGroup]="albumForm" (ngSubmit)="onSubmit()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Title</mat-label>
          <input matInput formControlName="title" placeholder="Enter album title">
          <mat-error *ngIf="albumForm.get('title')?.hasError('required')">
            Title is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3" 
                    placeholder="Enter album description"></textarea>
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" 
                [disabled]="albumForm.invalid || isLoading">
          <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
          <span *ngIf="!isLoading">Create</span>
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [`
    mat-dialog-content {
      min-width: 400px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
    mat-dialog-actions {
      padding: 16px 0;
    }
  `]
})
export class CreateAlbumDialogComponent {
  albumForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private albumService: AlbumService,
    private dialogRef: MatDialogRef<CreateAlbumDialogComponent>,
    private snackBar: MatSnackBar
  ) {
    this.albumForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.albumForm.valid) {
      this.isLoading = true;
      this.albumService.createAlbum(this.albumForm.value).subscribe({
        next: (album) => {
          this.isLoading = false;
          this.dialogRef.close(album);
          this.snackBar.open('Album created successfully', 'Close', { duration: 3000 });
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Error creating album:', error);
          this.snackBar.open('Failed to create album', 'Close', { duration: 3000 });
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
} 