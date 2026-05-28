import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateAppointmentDto) {
    return this.prisma.appointment.create({
      data: {
        patientName: dto.patientName,
        doctorName: dto.doctorName,
        date: dto.date,
        type: dto.type,
        notes: dto.notes,
        userId,
      },
    });
  }

  async findAll() {
    return this.prisma.appointment.findMany({
      include: {
        user: true,
      },
    });
  }

  async update(id: number, dto: UpdateAppointmentDto) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment não encontrado');
    }

    return this.prisma.appointment.update({
      where: { id },
      data: dto,
    });
  }

  async cancel(id: number) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment não encontrado');
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        status: 'CANCELED',
      },
    });
  }

  // FUNÇÃO ADICIONADA PARA A OPÇÃO 1:
  async remove(id: number) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment não encontrado');
    }

    // Deleta permanentemente do banco de dados usando o Prisma
    return this.prisma.appointment.delete({
      where: { id },
    });
  }
}