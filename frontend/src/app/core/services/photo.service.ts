import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Photo {
  id: number;
  portfolioId: number;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  tags: string[];
  categoryId?: number;
  albumId?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UploadProgress {
  progress: number;
  status: 'uploading' | 'complete' | 'error';
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private apiUrl = `${environment.apiUrl}/photos`;

  constructor(private http: HttpClient) {}

  getPhotos(portfolioId: number): Observable<Photo[]> {
    return this.http.get<Photo[]>(`${this.apiUrl}/portfolio/${portfolioId}`);
  }

  getPhoto(id: number): Observable<Photo> {
    return this.http.get<Photo>(`${this.apiUrl}/${id}`);
  }

  getPhotosByAlbum(albumId: number): Observable<Photo[]> {
    return this.http.get<Photo[]>(`${this.apiUrl}/album/${albumId}`);
  }

  uploadPhoto(file: File, portfolioId: number, metadata: Partial<Photo>): Observable<UploadProgress> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('portfolioId', portfolioId.toString());
    formData.append('metadata', JSON.stringify(metadata));

    return this.http.post<Photo>(`${this.apiUrl}/upload`, formData, {
      reportProgress: true,
      observe: 'events'
    }).pipe(
      map(event => this.getUploadProgress(event))
    );
  }

  updatePhoto(id: number, photo: Partial<Photo>): Observable<Photo> {
    return this.http.put<Photo>(`${this.apiUrl}/${id}`, photo);
  }

  deletePhoto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private getUploadProgress(event: HttpEvent<any>): UploadProgress {
    switch (event.type) {
      case HttpEventType.UploadProgress:
        const progress = Math.round(100 * event.loaded / (event.total || event.loaded));
        return { progress, status: 'uploading' };
      case HttpEventType.Response:
        return { progress: 100, status: 'complete' };
      default:
        return { progress: 0, status: 'uploading' };
    }
  }
} 