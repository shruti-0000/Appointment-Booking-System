export enum AppointmentStatus {
    SCHEDULED = 'SCHEDULED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    NO_SHOW = 'NO_SHOW'
  }
  
  export interface AppointmentSummary {
    id: number;
    patientName: string;
    doctorName: string;
    startTime: string;
    endTime: string;
    status: AppointmentStatus;
  }
  
  export interface AppointmentDetail extends AppointmentSummary {
    patientId: number;
    doctorId: number;
    notes?: string;
    version: number;
  }
  
  export interface CreateAppointmentDto {
    patientId: number;
    doctorId: number;
    startTime: string;
    endTime: string;
    notes?: string;
  }
  
  export interface UpdateAppointmentDto {
    startTime?: string;
    endTime?: string;
    notes?: string;
    version: number;
  }
  
  export interface StatusChangeDto {
    status: AppointmentStatus;
    reason?: string;
    version: number;
  }