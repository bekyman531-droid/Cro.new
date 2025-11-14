import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { UserRepository } from './repositories/user.repository';
import { WalletRepository } from './repositories/wallet.repository';

@Global()
@Module({
  providers: [DatabaseService, UserRepository, WalletRepository],
  exports: [DatabaseService, UserRepository, WalletRepository],
})
export class DatabaseModule {}