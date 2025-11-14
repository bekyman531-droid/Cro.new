import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class HealthService {
  constructor(private readonly database: DatabaseService) {}

  async checkDatabase(): Promise<boolean> {
    return this.database.healthCheck();
  }

  async checkApplication(): Promise<boolean> {
    return true;
  }
}