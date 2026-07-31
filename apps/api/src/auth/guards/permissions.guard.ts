import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions =
      this.reflector.getAllAndOverride<string[]>(
        PERMISSIONS_KEY,
        [
          context.getHandler(),
          context.getClass(),
        ],
      );

    if (!requiredPermissions) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    console.log('USER IN GUARD:', user);

    if (user?.role === 'SUPER_ADMIN') {
      return true;
    }

    const userPermissions = user.permissions || [];

    console.log('REQUIRED:', requiredPermissions);
    console.log('USER PERMISSIONS:', userPermissions);

    return requiredPermissions.every(
      (permission) =>
        userPermissions.includes(permission),
    );
  }
}