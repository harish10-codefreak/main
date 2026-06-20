import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { PhotoService, Photo } from '../../../../core/services/photo.service';
import { CategoryService, Category } from '../../../../core/services/category.service';
import { AlbumService, Album } from '../../../../core/services/album.service';

@Component({
  selector: 'app-edit-photo-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSelectModule
  ],
  template: `
    <h2 mat-dialog-title>Edit Photo</h2>
    <mat-dialog-content>
      <form [formGroup]="editForm" class="edit-form">
        <img [src]="data.photo.url" class="photo-preview">
        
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
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()" [disabled]="editForm.invalid">
        Save Changes
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .edit-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 16px 0;
    }
    .photo-preview {
      width: 100%;
      max-height: 300px;
      object-fit: contain;
      border-radius: 4px;
    }
    .full-width {
      width: 100%;
    }
  `]
})
export class EditPhotoDialogComponent {
  editForm: FormGroup;
  categories: Category[] = [];
  albums: Album[] = [];
  tags: string[] = [];

  constructor(
    private dialogRef: MatDialogRef<EditPhotoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { photo: Photo },
    private fb: FormBuilder,
    private photoService: PhotoService,
    private categoryService: CategoryService,
    private albumService: AlbumService
  ) {
    this.editForm = this.fb.group({
      title: [data.photo.title, Validators.required],
      description: [data.photo.description],
      categoryId: [data.photo.categoryId],
      albumId: [data.photo.albumId]
    });

    this.tags = [...data.photo.tags];
    this.loadCategories();
    this.loadAlbums();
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

  onSave() {
    if (this.editForm.valid) {
      const updatedPhoto: Partial<Photo> = {
        ...this.editForm.value,
        tags: this.tags
      };

      this.photoService.updatePhoto(this.data.photo.id, updatedPhoto).subscribe({
        next: (photo) => {
          this.dialogRef.close(photo);
        },
        error: (error) => {
          // Handle error
        }
      });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }

  private loadCategories() {
    this.categoryService.getCategories(this.data.photo.portfolioId).subscribe({
      next: (categories) => this.categories = categories
    });
  }

  private loadAlbums() {
    this.albumService.getAlbums(this.data.photo.portfolioId).subscribe({
      next: (albums) => this.albums = albums
    });
  }
} 