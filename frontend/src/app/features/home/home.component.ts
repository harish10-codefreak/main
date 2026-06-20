import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    RouterLink,
    MatIconModule
  ],
  template: `
    <div class="home-container">
      <section class="hero">
        <div class="hero-content">
          <h1>Capture & Share Your Vision</h1>
          <p class="subtitle">Join our community of photographers and showcase your work to the world</p>
          <div class="cta-buttons">
            <button mat-raised-button color="primary" routerLink="/auth/register" class="cta-button">
              <mat-icon>camera_alt</mat-icon>
              Get Started
            </button>
            <button mat-stroked-button color="primary" routerLink="/auth/login" class="cta-button">
              <mat-icon>login</mat-icon>
              Sign In
            </button>
          </div>
        </div>
        <div class="hero-image">
          <img src="assets/images/hero-image.jpg" alt="Photography showcase">
        </div>
      </section>

      <section class="features">
        <h2>Why Choose PhotoHub?</h2>
        <div class="feature-grid">
          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon class="feature-icon">photo_library</mat-icon>
              <mat-card-title>Share Your Work</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Upload and showcase your photography portfolio with our easy-to-use platform</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon class="feature-icon">search</mat-icon>
              <mat-card-title>Discover Artists</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Explore amazing photography from talented artists around the world</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon class="feature-icon">people</mat-icon>
              <mat-card-title>Connect</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Connect with other photographers and photography enthusiasts</p>
            </mat-card-content>
          </mat-card>
        </div>
      </section>

      <section class="stats">
        <div class="stat-item">
          <h3>10K+</h3>
          <p>Active Photographers</p>
        </div>
        <div class="stat-item">
          <h3>100K+</h3>
          <p>Photos Shared</p>
        </div>
        <div class="stat-item">
          <h3>50K+</h3>
          <p>Happy Users</p>
        </div>
      </section>

      <section class="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join our community today and start sharing your photography with the world</p>
        <button mat-raised-button color="accent" routerLink="/auth/register" class="cta-button">
          <mat-icon>camera_alt</mat-icon>
          Start Sharing Now
        </button>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    .hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      margin-bottom: 6rem;
    }

    .hero-content {
      text-align: left;
    }

    .hero h1 {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      background: linear-gradient(45deg, #2196F3, #673AB7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .subtitle {
      font-size: 1.25rem;
      color: #666;
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
    }

    .cta-button {
      padding: 0.75rem 1.5rem;
      font-size: 1.1rem;
    }

    .hero-image img {
      width: 100%;
      height: auto;
      border-radius: 1rem;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }

    .features {
      margin-bottom: 6rem;
    }

    .features h2 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 3rem;
      color: #333;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .feature-card {
      padding: 2rem;
      transition: transform 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-5px);
    }

    .feature-icon {
      font-size: 2.5rem;
      width: 2.5rem;
      height: 2.5rem;
      color: #2196F3;
      margin-bottom: 1rem;
    }

    .feature-card mat-card-title {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-bottom: 6rem;
      text-align: center;
    }

    .stat-item h3 {
      font-size: 2.5rem;
      color: #2196F3;
      margin-bottom: 0.5rem;
    }

    .stat-item p {
      color: #666;
      font-size: 1.1rem;
    }

    .cta-section {
      text-align: center;
      padding: 4rem 2rem;
      background: linear-gradient(45deg, #2196F3, #673AB7);
      border-radius: 1rem;
      color: white;
    }

    .cta-section h2 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .cta-section p {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .cta-section .cta-button {
      background: white;
      color: #2196F3;
      font-size: 1.2rem;
      padding: 1rem 2rem;
    }

    @media (max-width: 768px) {
      .hero {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .hero h1 {
        font-size: 2.5rem;
      }

      .stats {
        grid-template-columns: 1fr;
      }

      .cta-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class HomeComponent {} 