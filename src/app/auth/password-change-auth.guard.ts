import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { AdminProfileService } from '../shared/service/auth/profile/admin-profile.service';

@Injectable({
  providedIn: 'root'
})
export class PasswordChangeAuthGuard implements CanActivate {
  constructor(
    private adminProfile: AdminProfileService,
    private router: Router,
  ) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    if (!this.adminProfile.isPasswordExpired()) {
      this.router.navigate(['/']);
    }
    return this.adminProfile.isPasswordExpired();
  }
}
