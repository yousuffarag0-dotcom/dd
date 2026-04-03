import { HttpInterceptorFn } from '@angular/common/http';
import { Token } from '@angular/compiler';
import { STORED_KEYS } from '../../constants/storedkeys';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const headersInterceptor: HttpInterceptorFn = (req, next) => {

  const plat_id = inject(PLATFORM_ID)

  if (isPlatformBrowser(plat_id)) {

    const token = localStorage.getItem(STORED_KEYS.userToken)

    if (token) {
      if (req.url.includes('cart') || req.url.includes('orders')) {
        req = req.clone({
          setHeaders: {
            token: token ,
            
          }
        })
      }


    }
  }

  return next(req);
};
