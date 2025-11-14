import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BonusesService } from './bonuses.service';
import { BonusesController } from './bonuses.controller';
import { Bonus } from './entities/bonus.entity';
import { UserBonus } from './entities/user-bonus.entity';
import { User } from '../users/entities/user.entity';
import { WalletModule } from '../wallet/wallet.module';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Bonus, UserBonus, User]),
    WalletModule,
    NotificationsModule,
  ],
  controllers: [BonusesController],
  providers: [BonusesService],
  exports: [BonusesService],
})
export class BonusesModule {}
