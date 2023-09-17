import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';

@Injectable()
export class CreateGuard implements CanActivate {
  constructor(
    private adminProfileService: AdminProfileService,
    private router: Router
  ) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    const hasRole = this.adminProfileService.isTag();
    console.log(hasRole);
    
    if (hasRole) {
      return true;
    } else {
      this.router.navigate(['/']);
      return false;
    }
  }
}
