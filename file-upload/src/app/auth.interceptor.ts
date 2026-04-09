import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  if (req.url.includes('amazonaws.com')) {
    return next(req);
  }

  // 🔐 Basic Auth (from backend config)
  const username = 'admin';
  const password = '1234';
  const authHeader = 'Basic ' + btoa(`${username}:${password}`);

  // Clone request and add header
  const authReq = req.clone({
    setHeaders: {
      Authorization: authHeader
    }
  });

  return next(authReq);
};