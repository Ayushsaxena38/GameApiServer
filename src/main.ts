// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // 1. Import Swagger

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: '*',
    methods: '*',
    credentials: true,
  });

  app.use((req, res, next) => {
    console.log(`Incoming Request: ${req.method} ${req.url}`);
    next();
  });

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  // 2. Configure Swagger
  const config = new DocumentBuilder()
    .setTitle('Game API')
    .setDescription('The Games API description')
    .setVersion('1.0')
    .addBearerAuth() // Adds the "Authorize" button for JWT
    .addTag('auth')  // Optional: organizing tags
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document); // 3. Swagger UI will be available at /api/docs

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();