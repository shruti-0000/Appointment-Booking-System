import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AppointmentService } from '../../../service/appointment.service';
import { AppointmentSummary } from '../../../model/Appointment.model';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {
  appointments: AppointmentSummary[] = [];
  loading = false;

  constructor(private api: AppointmentService, private router: Router) {}

  ngOnInit() {
    // Check if navigation came with success flag
    const nav = this.router.getCurrentNavigation();
    const created = nav?.extras?.state?.['created'];
    if (created) alert('✅ Appointment created successfully!');
    this.load();
  }

  load() {
    this.loading = true;
    this.api.list({}).subscribe({
      next: res => { this.appointments = res; this.loading = false; },
      error: _ => this.loading = false
    });
  }

  view(id: number) { this.router.navigate(['/staff/appointments', id]); }
  create() { this.router.navigate(['/staff/appointments/new']); }
}