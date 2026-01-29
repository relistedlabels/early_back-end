import { Injectable } from '@nestjs/common';
import { CreateRentalDto } from './dto/create-rental.dto';
import { UpdateRentalDto } from './dto/update-rental.dto';
import { PrismaService } from 'src/services/prisma/prisma.service';
import { userEntity } from '../auth/auth.types';

@Injectable()
export class RentalService {
  constructor(private readonly prisma: PrismaService) {}

  create(createRentalDto: CreateRentalDto) {
    return 'This action adds a new rental';
  }

  findAll() {
    return this.prisma.rental.findMany({
      include: {
        product: true,
        user: {
          include: {
            profile: true,
          },
        },
        order: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByLister(user: userEntity) {
    return this.prisma.rental.findMany({
      where: {
        curatorId: user.id,
      },
      include: {
        product: true,
        user: {
          include: {
            profile: true,
          },
        },
        order: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByProduct(productId: string, user: userEntity) {
    return this.prisma.rental.findMany({
      where: {
        productId: productId,
        curatorId: user.id,
      },
      include: {
        product: true,
        user: {
          include: {
            profile: true,
          },
        },
        order: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.rental.findUnique({
      where: { id },
      include: {
        product: true,
        user: {
          include: {
            profile: true,
          },
        },
        order: true,
      },
    });
  }

  update(id: number, updateRentalDto: UpdateRentalDto) {
    return `This action updates a #${id} rental`;
  }

  remove(id: number) {
    return `This action removes a #${id} rental`;
  }
}
