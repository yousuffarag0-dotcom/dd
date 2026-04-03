import { MainLayoutComponent } from './../../../layouts/main-layout/main-layout.component';
import { LoginComponent } from './../../login/login.component';
import { NotfoundComponent } from './../../../../features/notfound/notfound.component';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, mergeApplicationConfig } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { UserData, UserDataResponse } from '../../models/user/user-data.interface';
import { jwtDecode } from 'jwt-decode';
import { STORED_KEYS } from '../../../constants/storedkeys';

import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);


  UserDataDecoded: any = null;

  sendregisterData(userData: UserData): Observable<UserDataResponse> {
    return this.httpClient.post<UserDataResponse>(environment.base_url + 'auth/signup', userData);
  };

  sendLonginData(userData: UserData): Observable<UserDataResponse> {
    return this.httpClient.post<UserDataResponse>(environment.base_url + 'auth/signin', userData)
  }

  decodeUserToken(): void {
    if (localStorage.getItem(STORED_KEYS.userToken)) {
      this.UserDataDecoded = jwtDecode(localStorage.getItem(STORED_KEYS.userToken)!);

      console.log(this.UserDataDecoded, " user-data ");
    }



    


  }
  
    userLogOut():void{
    localStorage.removeItem(STORED_KEYS.userToken);
    this.router.navigate(['/login']);
  
  }
}

