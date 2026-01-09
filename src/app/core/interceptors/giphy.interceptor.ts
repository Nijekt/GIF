import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment.main';

export const giphyInterceptor: HttpInterceptorFn = (req, next) => {
  const authReq = req.clone({
    setParams: {
      api_key: environment.apiKey,
    },
  });

  return next(authReq);
};
