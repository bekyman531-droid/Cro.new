import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { BullModule } from '@nestjs/bull';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { WalletModule } from './wallet/wallet.module';
import { GamesModule } from './games/games.module';
import { BettingModule } from './betting/betting.module';
import { TransactionsModule } from './transactions/transactions.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ReferralsModule } from './referrals/referrals.module';
import { BonusesModule } from './bonuses/bonuses.module';
import { AdminModule } from './admin/admin.module';
import { KycModule } from './kyc/kyc.module';
import { HealthModule } from './health/health.module';

import { User } from './users/entities/user.entity';
import { Wallet } from './wallet/entities/wallet.entity';
import { Transaction } from './transactions/entities/transaction.entity';
import { Bet } from './betting/entities/bet.entity';
import { Game } from './games/entities/game.entity';
import { GameSession } from './games/entities/game-session.entity';
import { Notification } from './notifications/entities/notification.entity';
import { Referral } from './referrals/entities/referral.entity';
import { Bonus } from './bonuses/entities/bonus.entity';
import { UserBonus } from './bonuses/entities/user-bonus.entity';
import { KycDocument } from './kyc/entities/kyc-document.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get('DATABASE_URL');
        
        if (databaseUrl) {
          return {
            type: 'postgres',
            url: databaseUrl,
            entities: [
              User,
              Wallet,
              Transaction,
              Bet,
              Game,
              GameSession,
              Notification,
              Referral,
              Bonus,
              UserBonus,
              KycDocument,
            ],
            synchronize: process.env.NODE_ENV === 'development',
            logging: process.env.NODE_ENV === 'development',
            ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
          };
        }
        
        return {
          type: 'postgres',
          host: configService.get('DATABASE_HOST') || configService.get('DB_HOST') || 'localhost',
          port: parseInt(configService.get('DATABASE_PORT') || configService.get('DB_PORT') || '5432'),
          username: configService.get('DATABASE_USER') || configService.get('DB_USERNAME') || 'postgres',
          password: configService.get('DATABASE_PASSWORD') || configService.get('DB_PASSWORD') || 'password',
          database: configService.get('DATABASE_NAME') || configService.get('DB_DATABASE') || 'betting_platform',
          entities: [
            User,
            Wallet,
            Transaction,
            Bet,
            Game,
            GameSession,
            Notification,
            Referral,
            Bonus,
            UserBonus,
            KycDocument,
          ],
          synchronize: process.env.NODE_ENV === 'development',
          logging: process.env.NODE_ENV === 'development',
        };
      },
      inject: [ConfigService],
    }),

    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const redisUrl = configService.get('REDIS_URL');
        
        if (redisUrl) {
          return {
            redis: redisUrl,
          };
        }
        
        return {
          redis: {
            host: configService.get('REDIS_HOST') || 'localhost',
            port: parseInt(configService.get('REDIS_PORT') || '6379'),
          },
        };
      },
      inject: [ConfigService],
    }),

    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.RATE_LIMIT_TTL) || 60,
        limit: parseInt(process.env.RATE_LIMIT_MAX) || 100,
      },
    ]),

    HealthModule,
    AuthModule,
    UsersModule,
    WalletModule,
    GamesModule,
    BettingModule,
    TransactionsModule,
    NotificationsModule,
    ReferralsModule,
    BonusesModule,
    AdminModule,
    KycModule,
  ],
})
export class AppModule {}
