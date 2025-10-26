import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AppointmentService } from '../../../service/appointment.service';
import { CreateAppointmentDto } from '../../../model/Appointment.model';
import { AppointmentFormComponent } from '../appointment-form/appointment-form.component';

@Component({
  selector: 'app-appointment-create',
  standalone: true,
  imports: [CommonModule, AppointmentFormComponent],
  template: `
    <h2>New Appointment</h2>
    <app-appointment-form (submitForm)="save($event)"></app-appointment-form>
  `
})
export class AppointmentCreateComponent {
  constructor(private api: AppointmentService, private router: Router) {}

  save(dto: CreateAppointmentDto) {
    this.api.create(dto).subscribe(a => {
        this.router.navigate(['/staff/appointments'], { state: { created: true } });
      });
  }
}