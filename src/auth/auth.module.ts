import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { JwtCustomModule } from './jwt/jwt.module';
import { JwtStrategy } from './jwt/strategies/jwt.strategy';

@Module({
  imports:[
    UsersModule,
    PassportModule,
    JwtCustomModule
  ],
  providers: [AuthService , JwtStrategy],
  controllers: [AuthController]
})
export class AuthModule {}
