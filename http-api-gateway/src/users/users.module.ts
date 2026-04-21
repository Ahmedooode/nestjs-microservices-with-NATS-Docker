import { Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { NatsClientModule } from '../../src/nats-client/nats-client.modules';

@Module({
  imports: [NatsClientModule],
  controllers: [UserController],
  providers: [],
})
export class usersModule {}
