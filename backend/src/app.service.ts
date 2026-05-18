import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

const SEED_USERS = [
  { name: 'Anna Kowalska',   role: 'Admin',     active: true  },
  { name: 'Jan Nowak',       role: 'User',      active: true  },
  { name: 'Maria Wiśniewska', role: 'Moderator', active: false },
  { name: 'Tomasz Dąbrowski', role: 'User',      active: true  },
];

@Injectable()
export class AppService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.userRepo.count();
    if (count === 0) {
      await this.userRepo.save(SEED_USERS);
    }
  }

  async getMockData() {
    const users = await this.userRepo.find();
    return {
      title: 'Lista użytkowników',
      generatedAt: new Date().toISOString(),
      users,
    };
  }
}
