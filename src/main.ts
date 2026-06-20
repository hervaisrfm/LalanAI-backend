// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: false,
        transform: true,
      }),
    );

    app.enableCors();

    const config = new DocumentBuilder()
      .setTitle('Hackathon Transport API')
      .setDescription('API documentation for urban transport assistant')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api-docs', app, document);

    const port = process.env.PORT ?? 3000;
    await app.listen(port);

    console.log(`🚀 Server running on: http://localhost:${port}`);
    console.log(`📚 Swagger: http://localhost:${port}/api-docs`);
  } catch (error) {
    console.error('❌ Error starting server:', error);
  }
}
bootstrap();
