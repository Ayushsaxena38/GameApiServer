import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
// 'jwt' matches the name usually defined in the Strategy (default is 'jwt')
export class JwtAuthGuard extends AuthGuard('jwt') {}