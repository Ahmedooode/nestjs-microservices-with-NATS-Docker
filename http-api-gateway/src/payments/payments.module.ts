import { NatsClientModule } from '@/nats-client/nats-client.modules';
import { Module } from '@nestjs/common';
import { PaymentsController } from './payment.controller';

@Module({
  imports: [NatsClientModule],
  controllers: [PaymentsController],
  providers: [],
})
export class PaymentsModule {}
