import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType, HttpHeaders } from '@angular/common/http';
import { Observable, map, filter } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Album, Photo } from '../models/album.model';

@Injectable({
  providedIn: 'root'
})
export class AlbumService {
  private apiUrl = `${environment.apiUrl}/portfolio/albums`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAlbums(): Observable<Album[]> {
    return this.http.get<Album[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getAlbum(id: number): Observable<Album> {
    return this.http.get<Album>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  createAlbum(album: Partial<Album>): Observable<Album> {
    return this.http.post<Album>(this.apiUrl, album, { headers: this.getHeaders() });
  }

  updateAlbum(id: number, album: Partial<Album>): Observable<Album> {
    return this.http.put<Album>(`${this.apiUrl}/${id}`, album, { headers: this.getHeaders() });
  }

  deleteAlbum(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  uploadPhoto(albumId: number, photo: File, title: string, description: string): Observable<Album> {
    const formData = new FormData();
    formData.append('photo', photo, photo.name);
    formData.append('title', title);
    formData.append('caption', description);

    return this.http.post<Album>(`${this.apiUrl}/${albumId}/photos`, formData, {
      headers: this.getHeaders(),
      reportProgress: true,
      observe: 'events'
    }).pipe(
      map(event => {
        if (event.type === HttpEventType.UploadProgress) {
          const progress = Math.round(100 * event.loaded / (event.total || event.loaded));
          // You can emit progress updates here if needed
          return null;
        } else if (event.type === HttpEventType.Response) {
          return event.body as Album;
        }
        return null;
      }),
      filter((response): response is Album => response !== null)
    );
  }

  updatePhoto(albumId: number, photoId: number, photo: Partial<Photo>): Observable<Album> {
    return this.http.put<Album>(`${this.apiUrl}/${albumId}/photos/${photoId}`, photo, { headers: this.getHeaders() });
  }

  deletePhoto(albumId: number, photoId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${albumId}/photos/${photoId}`, { headers: this.getHeaders() });
  }
} 