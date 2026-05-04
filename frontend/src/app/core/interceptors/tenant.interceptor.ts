import { HttpInterceptorFn } from '@angular/common/http';

export const tenantInterceptor: HttpInterceptorFn = (req, next) => {
  const tenantId = localStorage.getItem('tenant_id') || '11111111-1111-1111-1111-111111111111';
  const token = localStorage.getItem('access_token') || '';

  const cloned = req.clone({
    setHeaders: {
      'X-Tenant-Id': tenantId,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  return next(cloned);
};
