import { Transport, RmqOptions } from '@nestjs/microservices';

export const rabbitmqConfig = (queue: string): RmqOptions => ({
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://guest:guest@localhost:5672'],
    queue,
    queueOptions: { durable: false },
  },
});
