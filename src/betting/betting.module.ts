import { Module } from '@nestjs/common';
import { BettingController } from './controllers/betting.controller';
import { BettingService } from './services/betting.service';

@Module({
  controllers: [BettingController],
  providers: [BettingService],
  exports: [BettingService],
})
export class BettingModule {}