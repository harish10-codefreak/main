import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-photographer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MatDividerModule,
    MatProgressBarModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-grid-list cols="2" rowHeight="350px" gutterSize="16px">
        <!-- Portfolio Overview -->
        <mat-grid-tile>
          <mat-card class="dashboard-card">
            <mat-card-header>
              <mat-card-title>Portfolio Overview</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="stat-container">
                <div class="stat-item">
                  <span class="stat-value">0</span>
                  <span class="stat-label">Total Photos</span>
                </div>
                <div class="stat-item">
                  <span class="stat-value">0</span>
                  <span class="stat-label">Albums</span>
                </div>
                <div class="stat-item">
                  <span class="stat-value">0</span>
                  <span class="stat-label">Categories</span>
                </div>
              </div>
              <mat-divider class="my-4"></mat-divider>
              <button mat-raised-button color="primary" routerLink="/portfolio">
                <mat-icon>photo_library</mat-icon>
                Manage Portfolio
              </button>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <!-- Recent Activity -->
        <mat-grid-tile>
          <mat-card class="dashboard-card">
            <mat-card-header>
              <mat-card-title>Recent Activity</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="activity-list">
                <p class="no-activity">No recent activity</p>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <!-- Storage Usage -->
        <mat-grid-tile>
          <mat-card class="dashboard-card">
            <mat-card-header>
              <mat-card-title>Storage Usage</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="storage-info">
                <p>Used: 0 MB of 1000 MB</p>
                <mat-progress-bar mode="determinate" value="0"></mat-progress-bar>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <!-- Quick Actions -->
        <mat-grid-tile>
          <mat-card class="dashboard-card">
            <mat-card-header>
              <mat-card-title>Quick Actions</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="quick-actions">
                <button mat-raised-button color="accent" routerLink="/portfolio/upload">
                  <mat-icon>cloud_upload</mat-icon>
                  Upload Photos
                </button>
                <button mat-raised-button color="accent" routerLink="/portfolio/albums">
                  <mat-icon>create_new_folder</mat-icon>
                  Create Album
                </button>
                <button mat-raised-button color="accent" routerLink="/portfolio/categories">
                  <mat-icon>category</mat-icon>
                  Manage Categories
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>
      </mat-grid-list>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
    }
    .dashboard-card {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    mat-card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .stat-container {
      display: flex;
      justify-content: space-around;
      margin: 20px 0;
    }
    .stat-item {
      text-align: center;
    }
    .stat-value {
      display: block;
      font-size: 2rem;
      font-weight: 500;
      color: #1976d2;
    }
    .stat-label {
      color: rgba(0, 0, 0, 0.6);
    }
    .my-4 {
      margin: 2rem 0;
    }
    .activity-list {
      height: 200px;
      overflow-y: auto;
    }
    .no-activity {
      text-align: center;
      color: rgba(0, 0, 0, 0.6);
      margin-top: 80px;
    }
    .storage-info {
      margin: 20px 0;
    }
    .quick-actions {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    button {
      width: 100%;
    }
    mat-icon {
      margin-right: 8px;
    }
  `]
})
export class PhotographerDashboardComponent implements OnInit {
  constructor() {}

  ngOnInit() {
    // TODO: Implement dashboard data loading
  }
} 