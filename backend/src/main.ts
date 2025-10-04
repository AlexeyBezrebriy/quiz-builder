import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { seedQuizzes } from './database/seeders/quiz.seeder';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  await seedQuizzes();

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}
bootstrap();
