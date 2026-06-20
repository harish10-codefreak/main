import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-toolbar color="primary">
      <span routerLink="/" class="logo">PhotoHub</span>
      <span class="spacer"></span>
      <ng-container *ngIf="isLoggedIn; else notLoggedIn">
        <button mat-button routerLink="/dashboard" routerLinkActive="active">
          <mat-icon>dashboard</mat-icon>
          Dashboard
        </button>
        <button mat-button routerLink="/portfolio" routerLinkActive="active">
          <mat-icon>photo_library</mat-icon>
          Portfolio
        </button>
        <button mat-button routerLink="/profile" routerLinkActive="active">
          <mat-icon>person</mat-icon>
          Profile
        </button>
        <button mat-button (click)="logout()">
          <mat-icon>exit_to_app</mat-icon>
          Logout
        </button>
      </ng-container>
      <ng-template #notLoggedIn>
        <button mat-button routerLink="/login" routerLinkActive="active">
          <mat-icon>login</mat-icon>
          Login
        </button>
        <button mat-button routerLink="/register" routerLinkActive="active">
          <mat-icon>person_add</mat-icon>
          Register
        </button>
      </ng-template>
    </mat-toolbar>
  `,
  styles: [`
    .logo {
      font-size: 1.5rem;
      font-weight: 500;
      cursor: pointer;
    }
    .spacer {
      flex: 1 1 auto;
    }
    .active {
      background: rgba(255, 255, 255, 0.1);
    }
    button {
      margin: 0 8px;
    }
    mat-icon {
      margin-right: 4px;
    }
  `]
})
export class NavbarComponent {
  isLoggedIn = false; // This should be managed by auth service

  logout() {
    // Implement logout logic
  }
} 