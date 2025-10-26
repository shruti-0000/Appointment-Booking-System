import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentDetail, CreateAppointmentDto } from '../../../model/Appointment.model';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.css']
})
export class AppointmentFormComponent {
  @Input()  model?: AppointmentDetail;
  @Output() submitForm = new EventEmitter<CreateAppointmentDto>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      patientId: [null, Validators.required],
      doctorId:  [null, Validators.required],
      startTime: ['', Validators.required],
      endTime:   ['', Validators.required],
      notes:     ['']
    });
  }

  ngOnInit() {
    if (this.model) this.form.patchValue(this.model);
  }

  submit() {
    if (this.form.valid) this.submitForm.emit(this.form.value as CreateAppointmentDto);
    else this.form.markAllAsTouched();
  }
}