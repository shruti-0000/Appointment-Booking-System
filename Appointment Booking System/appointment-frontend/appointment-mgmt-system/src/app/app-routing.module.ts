import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// ✅ Corrected imports (Angular paths are case-sensitive)
import { LoginComponent } from './component/Admin Dashboard/login/login.component';
import { DoctorsComponent } from './component/Admin Dashboard/doctors/doctors.component';
import { StaffComponent } from './component/Admin Dashboard/staff/staff.component';
import { ViewStatusComponent } from './component/Admin Dashboard/view-status/view-status.component';
import { CalendarComponent } from './component/Doctor-Staff Dashboard/calendar/calendar.component';

// ✅ Correct LandingComponent path
import { LandingComponent } from './component/LandingPage/LandingPage.component';

// Standalone appointment components
import { AppointmentListComponent } from './component/Doctor-Staff Dashboard/appointment-list/appointment-list.component';
import { AppointmentCreateComponent } from './component/Doctor-Staff Dashboard/appointment-create/appointment-create.component';
import { AppointmentEditComponent } from './component/Doctor-Staff Dashboard/appointment-edit/appointment-edit.component';
import { AppointmentViewComponent } from './component/Doctor-Staff Dashboard/appointment-view/appointment-view.component';

const routes: Routes = [
  // 👇 Default route → Landing Page
  { path: '', component: LandingComponent, pathMatch: 'full' },

  // 👇 Admin / Doctor / Staff routes
  { path: 'login', component: LoginComponent },
  { path: 'doctors', component: DoctorsComponent },
  { path: 'staff', component: StaffComponent },
  { path: 'view-status', component: ViewStatusComponent },
  { path: 'calendar', component: CalendarComponent },

  // 👇 Staff appointment management routes
  { path: 'staff/appointments', component: AppointmentListComponent },
  { path: 'staff/appointments/new', component: AppointmentCreateComponent },
  { path: 'staff/appointments/:id', component: AppointmentViewComponent },
  { path: 'staff/appointments/:id/edit', component: AppointmentEditComponent },

  // 👇 Wildcard redirect
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
