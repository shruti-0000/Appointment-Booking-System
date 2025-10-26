import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Admin dashboard
import { SidebarComponent } from './component/Admin Dashboard/sidebar/sidebar.component';
import { DoctorsComponent } from './component/Admin Dashboard/doctors/doctors.component';
import { StaffComponent } from './component/Admin Dashboard/staff/staff.component';
import { ViewStatusComponent } from './component/Admin Dashboard/view-status/view-status.component';
import { LoginComponent } from './component/Admin Dashboard/login/login.component';

// Doctor/Staff dashboard
import { DoctorStaffSidebarComponent } from './component/Doctor-Staff Dashboard/doctor-staff-sidebar/doctor-staff-sidebar.component';
import { CalendarComponent } from './component/Doctor-Staff Dashboard/calendar/calendar.component';

// Staff Appointments (CRUD + form)
import { AppointmentListComponent } from './component/Doctor-Staff Dashboard/appointment-list/appointment-list.component';
import { AppointmentCreateComponent } from './component/Doctor-Staff Dashboard/appointment-create/appointment-create.component';
import { AppointmentEditComponent } from './component/Doctor-Staff Dashboard/appointment-edit/appointment-edit.component';
import { AppointmentViewComponent } from './component/Doctor-Staff Dashboard/appointment-view/appointment-view.component';
import { AppointmentFormComponent } from './component/Doctor-Staff Dashboard/appointment-form/appointment-form.component';

// Routing + root
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent,
    // Admin
    SidebarComponent,
    DoctorsComponent,
    StaffComponent,
    ViewStatusComponent,
    LoginComponent,
    // Doctor/Staff
    DoctorStaffSidebarComponent,
    CalendarComponent,
    // Staff appointments
    AppointmentListComponent,
    AppointmentCreateComponent,
    AppointmentEditComponent,
    AppointmentViewComponent,
    AppointmentFormComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,          // <-- gives you *ngIf/*ngFor and |date pipe
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}