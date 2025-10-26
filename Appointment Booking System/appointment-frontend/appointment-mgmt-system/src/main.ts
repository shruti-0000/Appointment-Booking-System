// src/main.ts (standalone bootstrap)
import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { AppComponent } from './app/app.component';
import { AppRoutingModule } from './app/app-routing.module';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      AppRoutingModule,   // keep your existing routing NgModule
      HttpClientModule,
      ReactiveFormsModule,
      FormsModule,
      CommonModule
    )
  ]
}).catch(err => console.error(err));