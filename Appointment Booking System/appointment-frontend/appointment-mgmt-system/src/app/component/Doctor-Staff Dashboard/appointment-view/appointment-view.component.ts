import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService } from '../../../service/appointment.service';
import { AppointmentDetail } from '../../../model/Appointment.model';

@Component({
  selector: 'app-appointment-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-view.component.html',
  styleUrls: ['./appointment-view.component.css']
})
export class AppointmentViewComponent implements OnInit {
  appointment?: AppointmentDetail;

  constructor(private api: AppointmentService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() { this.load(); }

  load() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.get(id).subscribe(a => this.appointment = a);
  }

  edit() { this.router.navigate(['/staff/appointments', this.appointment?.id, 'edit']); }

  delete() {
    if (!this.appointment) return;
    if (!confirm('Delete this appointment?')) return;
    this.api.delete(this.appointment.id, this.appointment.version).subscribe(() => {
      alert('Deleted');
      this.router.navigate(['/staff/appointments']);
    });
  }
}