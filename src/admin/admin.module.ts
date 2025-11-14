import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { UsersModule } from '../users/users.module';
import { TransactionsModule } from '../transactions/transactions.module';
import { WalletModule } from '../wallet/wallet.module';
import { BettingModule } from '../betting/betting.module';
import { GamesModule } from '../games/games.module';
import { ReferralsModule } from '../referrals/referrals.module';
import { BonusesModule } from '../bonuses/bonuses.module';
import { KycModule } from '../kyc/kyc.module';

@Module({
  imports: [
    UsersModule,
    TransactionsModule,
    WalletModule,
    BettingModule,
    GamesModule,
    ReferralsModule,
    BonusesModule,
    KycModule,
  ],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {}
