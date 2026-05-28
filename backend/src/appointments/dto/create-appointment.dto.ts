export class CreateAppointmentDto {
  patientName!: string;
  doctorName!: string;
  date!: Date;
  type!: string;
  notes?: string;
}