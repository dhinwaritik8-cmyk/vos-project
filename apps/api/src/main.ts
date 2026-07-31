import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app =
    await NestFactory.create<NestExpressApplication>(
      AppModule,
    );

  app.setGlobalPrefix('api');
  app.enableCors({
  origin: process.env.FRONTEND_URL
    ? ["http://localhost:3000", process.env.FRONTEND_URL]
    : ["http://localhost:3000"],
  credentials: true,
});

 app.useStaticAssets(
  join(
    process.cwd(),
    'uploads'
  ),
  {
    prefix:'/uploads/',
  },
);

  app.useGlobalPipes(
    new ValidationPipe(),
  );

  const port = Number(process.env.PORT) || 3005;

  await app.listen(port);

  console.log(
    `🚀 API running on port ${port}`,
  );
}

bootstrap();