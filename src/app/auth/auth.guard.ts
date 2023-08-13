import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AdminProfileService } from '../shared/service/auth/profile/admin-profile.service';


@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private profileService: AdminProfileService,
    private router: Router
  ) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    if (!this.profileService.isAuthenticated()) {
      this.router.navigate(['login']);
    }
    if (this.profileService.isPasswordExpired()) {
      this.router.navigate(['login/change-password']);
    }
    return this.profileService.isAuthenticated() && !this.profileService.isPasswordExpired();
  }
}
