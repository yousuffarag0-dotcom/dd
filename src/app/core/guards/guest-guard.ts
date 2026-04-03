import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { STORED_KEYS } from '../constants/storedkeys';

export const guestGuard: CanActivateFn = (route, state) => {
 const router = inject(Router);
  const plat_id = inject(PLATFORM_ID);

  const token = localStorage.getItem(STORED_KEYS.userToken);


  if (isPlatformBrowser(plat_id)) {

    if (token) {
      return router.parseUrl('/home');
    }
  }




  return true;
};
