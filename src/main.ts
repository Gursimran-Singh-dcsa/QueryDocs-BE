import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { RolesService } from './roles/roles.service';
import { UserService } from './user/user.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const roleService = app.get(RolesService);
  const userService = app.get(UserService);

  await roleService.seedRoles();
  await userService.seedSuperAdmin();

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('QueryDocs API')
    .setDescription(
      'QueryDocs Backend API - Complete CRUD operations for users, projects, roles, and project assignments',
    )
    .setVersion('1.0.0')
    .addTag('Users', 'User management endpoints')
    .addTag('Projects', 'Project management endpoints')
    .addTag('Roles', 'Role management endpoints')
    .addTag('Project Users', 'Project user assignment endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  const port = process.env.PORT ?? 3000;
  console.log('server started at port ', port);
  await app.listen(port);
}
bootstrap();
