import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // A MÁGICA ESTÁ AQUI: Permite que o seu React converse com o NestJS sem ser bloqueado
  app.enableCors();

  // Garante que o servidor vai rodar na porta 3000, batendo com a sua api.js do front
  await app.listen(3000);
}
bootstrap();