import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService } from '../../../service/appointment.service';
import { AppointmentDetail } from '../../../model/Appointment.model';
import { AppointmentFormComponent } from '../appointment-form/appointment-form.component';

@Component({
  selector: 'app-appointment-edit',
  standalone: true,
  imports: [CommonModule, AppointmentFormComponent],
  template: `
    <h2>Edit Appointment</h2>
    <app-appointment-form *ngIf="model" [model]="model" (submitForm)="save($event)"></app-appointment-form>
  `
})
export class AppointmentEditComponent implements OnInit {
  model?: AppointmentDetail;

  constructor(private api: AppointmentService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.get(id).subscribe(m => this.model = m);
  }

  save(formValue: any) {
    if (!this.model) return;
    this.api.update(this.model.id, { ...formValue, version: this.model.version })
      .subscribe(res => {
        alert('Updated');
        this.router.navigate(['/staff/appointments', res.id]);
      });
  }
}