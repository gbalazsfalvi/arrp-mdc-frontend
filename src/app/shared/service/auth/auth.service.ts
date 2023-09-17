import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { resetStores } from '@datorama/akita';
import * as crypto from 'crypto-js';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthAdminControllerService, VerifyResponse } from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { LoginQuery } from './auth';
import { OtpService } from './otp/otp.service';
import { AdminProfileService } from './profile/admin-profile.service';
import { AdminProfile } from './profile/admin-profiles';
@Injectable()
export class AuthService {

  constructor(
    private controller: AuthAdminControllerService,
    private otpService: OtpService,
    private profileService: AdminProfileService,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  startAuthentication(query: LoginQuery): Observable<void> {
    const basicAuthorization = this.authorizationToken(query.userName, query.password);
    this.profileService.createProfile({
      username: query.userName,
      authorization: basicAuthorization
    });
    const passwordHash = query.password ? this.profileService.getHashedPassword() : null;

    this.controller.configuration.username = query.userName;
    this.controller.configuration.password = passwordHash;
    this.controller.defaultHeaders = new HttpHeaders().append('Authorization', 'Basic ' + basicAuthorization);
    return this.controller.login('response').pipe(map(() => { }));

  }

  resendVerificationCode(): Observable<void> {
    this.controller.defaultHeaders = new HttpHeaders().append('Authorization', 'Basic ' + this.profileService.getAuthorization());
    return this.controller.login('response').pipe(map(() => { }));
  }

  startVerify(code: string): Observable<VerifyResponse> {
    this.initOtpSession(code);
    return this.controller.verify().pipe(map(response => {
      const isPasswordExpired: boolean = !!response.adminProfile.passwordExpired;
      const profile: AdminProfile = {
        id: response.adminProfile.id,
        username: response.adminProfile.username,
        authOtp: code,
        firstName: response.adminProfile.firstName,
        lastName: response.adminProfile.lastName,
        email: response.adminProfile.email,
        isPasswordExpired,
        role: response.adminProfile.role,
        ownedPermissions: response.adminProfile.ownedPermissions,
        language: response.adminProfile.language.toString().toLowerCase(),
        theme: response.adminProfile.theme,
        job: response.adminProfile.job,
        trainer: response.adminProfile.trainer
      }
      this.profileService.updateProfile(profile);
      return response;
    }));
  }

  logout(): Observable<void> {
    this.router.navigate(['login']);
    return of().pipe(
      map(() => {
        this.profileService.destroy();
        sessionStorage.clear();
        this.dialog.closeAll();
        resetStores();
        indexedDB.deleteDatabase(environment.dbSchemaName);
        indexedDB.deleteDatabase('localforage');
      }, () => {
        this.profileService.destroy();
        sessionStorage.clear();
        this.dialog.closeAll();
        resetStores();
        indexedDB.deleteDatabase(environment.dbSchemaName);
        indexedDB.deleteDatabase('localforage');
      }));
  }

  isAuthenticated(): boolean {
    return !!this.profileService.getAuthOtp() && !!this.profileService.getFirstName();
  }

  private initOtpSession(code: string) {
    this.otpService.init(code, 0);
  }

  private authorizationToken(userId, password) {
    const hash = sha1Hash(password);
    const passwordHash = password && hash;
    const token = `${userId}:${passwordHash}`;
    return `${btoa(token)}`;
  }


}

export function sha1Hash(str) {
  return crypto.SHA1(str).toString();
}


// export function sha1Hash(str) {
//   const strBuf = new TextEncoder().encode(str);
//   return window.crypto.subtle.digest('sha-1', strBuf)
//     .then(hash => {
//       let result = '';
//       const view = new DataView(hash);
//       for (let i = 0; i < hash.byteLength; i += 4) {
//         result += ('00000000' + view.getUint32(i).toString(16)).slice(-8);
//       }
//       return result;
//     });
// }


export interface OtpParam {
  otpKey: string;
  otpCounter: number;
}
