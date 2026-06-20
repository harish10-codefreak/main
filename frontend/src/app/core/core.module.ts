import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

// Services
import { AuthService } from './services/auth.service';
import { AuthGuard } from './guards/auth.guard';
import { PhotographerGuard } from './guards/photographer.guard';
import { AuthInterceptor } from './interceptors/auth.interceptor';

// Components
import { AppComponent } from './components/app/app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    NotFoundComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    HttpClientModule
  ],
  exports: [
    AppComponent,
    NavbarComponent,
    NotFoundComponent
  ],
  providers: [
    AuthService,
    AuthGuard,
    PhotographerGuard,
    AuthInterceptor
  ]
})
export class CoreModule { } 