import { AppointmentStatus } from '@prisma/client';

export class UpdateAppointmentDto {
  patientName?: string;
  doctorName?: string;
  date?: Date;
  type?: string;
  notes?: string;
  status?: AppointmentStatus;
}