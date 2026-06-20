import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Category {
  id: number;
  portfolioId: number;
  name: string;
  description: string;
  photoCount: number;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  getCategories(portfolioId: number): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/portfolio/${portfolioId}`);
  }

  getCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/${id}`);
  }

  createCategory(category: Partial<Category>): Observable<Category> {
    return this.http.post<Category>(this.apiUrl, category);
  }

  updateCategory(id: number, category: Partial<Category>): Observable<Category> {
    return this.http.put<Category>(`${this.apiUrl}/${id}`, category);
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  addPhotoToCategory(categoryId: number, photoId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${categoryId}/photos`, { photoId });
  }

  removePhotoFromCategory(categoryId: number, photoId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${categoryId}/photos/${photoId}`);
  }
} 