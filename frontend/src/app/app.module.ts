import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

// Core Modules
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';

// Feature Modules
import { AuthModule } from './features/auth/auth.module';
import { PhotographerModule } from './features/photographer/photographer.module';
import { PortfolioModule } from './features/portfolio/portfolio.module';
import { UserModule } from './features/user/user.module';

// Components
import { AppComponent } from './app.component';
import { NavbarComponent } from './core/components/navbar/navbar.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    
    // Core & Shared
    CoreModule,
    SharedModule,
    
    // Feature Modules
    AuthModule,
    PhotographerModule,
    PortfolioModule,
    UserModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { } 