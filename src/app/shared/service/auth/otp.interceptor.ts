import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { OtpService } from './otp/otp.service';
import { AdminProfileService } from './profile/admin-profile.service';
import { mergeMap } from 'rxjs/operators';
import { AutoLogoutService } from './auto-logout.service';


@Injectable()
export class OtpInterceptor implements HttpInterceptor {

  constructor(
    private autoLogoutService: AutoLogoutService,
    private otpService: OtpService,
    private accountProfile: AdminProfileService,
  ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.autoLogoutService.reset();
    const defaultLanguage = localStorage.getItem('locale') || 'en';
    let request = req.clone({
      headers: req.headers.append('Accept-Language', defaultLanguage)
    });
    const notAuthenticate = !req.url.includes('service/auth/login');
    if (req.url.indexOf('service') >= 0 && notAuthenticate) {
      return from(this.otpService.nextOtp()).pipe(
        mergeMap((nextOtp: number) => {
          const username = this.accountProfile.getUsername();
          const token = btoa(username + ':' + nextOtp);
          request = request.clone({
            headers: request.headers.append('X-Authentication-Token', token)
          });
          return next.handle(request);
        }));
    } else {
      return next.handle(request);
    }
  }
}


