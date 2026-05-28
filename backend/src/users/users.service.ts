import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async approveUser(id: number) {
    return this.prisma.user.update({
      where: {
        id,
      },
      data: {
        status: 'APPROVED',
      },
    });
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async removeUser(id: number) {
    return this.prisma.user.delete({
      where: {
        id,
      },
    });
  }
}