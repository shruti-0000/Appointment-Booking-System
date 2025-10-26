import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {
  AppointmentDetail, AppointmentSummary,
  CreateAppointmentDto, UpdateAppointmentDto, StatusChangeDto
} from '../model/Appointment.model';

const API = 'http://localhost:8080/api/appointments';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  constructor(private http: HttpClient) {}

  list(params: any) {
    let p = new HttpParams();
    Object.entries(params || {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    });
    return this.http.get<AppointmentSummary[]>(API, { params: p });
  }

  get(id: number) {
    return this.http.get<AppointmentDetail>('${API}/${id}');
  }

  create(dto: CreateAppointmentDto) {
    return this.http.post<AppointmentDetail>(API, dto);
  }

  update(id: number, dto: UpdateAppointmentDto) {
    return this.http.put<AppointmentDetail>('${API}/${id}', dto);
  }

  changeStatus(id: number, dto: StatusChangeDto) {
    return this.http.patch<AppointmentDetail>('${API}/${id}/status', dto);
  }

  delete(id: number, version: number) {
    return this.http.delete('${API}/${id}?version=${version}');
  }
}