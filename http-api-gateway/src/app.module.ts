import { Module } from '@nestjs/common';

import { usersModule } from './users/users.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [usersModule, PaymentsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
