import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CategoryService, Category } from '../../../../core/services/category.service';
import { CreateCategoryDialogComponent } from '../dialogs/create-category-dialog.component';

@Component({
  selector: 'app-categories',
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
    <div class="categories-container">
      <div class="header">
        <h1>Categories</h1>
        <button mat-raised-button color="primary" (click)="openCreateCategoryDialog()">
          <mat-icon>add</mat-icon>
          Create Category
        </button>
      </div>

      <div class="categories-grid">
        <mat-card *ngFor="let category of categories" class="category-card">
          <mat-card-content>
            <h2>{{category.name}}</h2>
            <p>{{category.description}}</p>
            <p class="photo-count">{{category.photoCount}} photos</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="primary" (click)="editCategory(category)">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
            <button mat-button color="warn" (click)="deleteCategory(category)">
              <mat-icon>delete</mat-icon>
              Delete
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .categories-container {
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }
    .category-card {
      transition: transform 0.2s;
    }
    .category-card:hover {
      transform: translateY(-5px);
    }
    .photo-count {
      color: #666;
      font-size: 14px;
    }
  `]
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];

  constructor(
    private categoryService: CategoryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getCategories(1).subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => this.snackBar.open('Failed to load categories', 'Close', { duration: 3000 })
    });
  }

  openCreateCategoryDialog() {
    const dialogRef = this.dialog.open(CreateCategoryDialogComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.categories.push(result);
        this.snackBar.open('Category created successfully', 'Close', { duration: 3000 });
      }
    });
  }

  editCategory(category: Category) {
    const dialogRef = this.dialog.open(CreateCategoryDialogComponent, {
      width: '500px',
      data: category
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const index = this.categories.findIndex(c => c.id === result.id);
        if (index !== -1) {
          this.categories[index] = result;
        }
        this.snackBar.open('Category updated successfully', 'Close', { duration: 3000 });
      }
    });
  }

  deleteCategory(category: Category) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.deleteCategory(category.id).subscribe({
        next: () => {
          this.categories = this.categories.filter(c => c.id !== category.id);
          this.snackBar.open('Category deleted successfully', 'Close', { duration: 3000 });
        },
        error: (error) => this.snackBar.open('Failed to delete category', 'Close', { duration: 3000 })
      });
    }
  }
} 