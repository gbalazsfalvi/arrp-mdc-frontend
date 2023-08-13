import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { LoginQuery } from 'src/app/shared/service/auth/auth';
import { AuthService } from 'src/app/shared/service/auth/auth.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { ThemeService } from 'src/app/shared/service/theme/theme.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent extends BaseComponent implements OnInit {
  loaderClass: string;
  spinnerLoad = false;
  loginForm = new FormGroup({
    authEmail: new FormControl('', Validators.required),
    authPassword: new FormControl('', Validators.required)
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private notificationService: NotificationService,
    private themeService: ThemeService,
    private translateService: TranslateService
  ) {
    super();
  }

  ngOnInit() {
    sessionStorage.clear();
    this.onThemeChange();
  }

  doLogin() {
    const query: LoginQuery = {
      userName: this.loginForm.get('authEmail').value,
      password: this.loginForm.get('authPassword').value
    };

    if (this.loginForm.valid) {
      this.spinnerLoad = true;
      const authSubscription = this.authService.startAuthentication(query).subscribe(() => {
        this.spinnerLoad = false;
        this.router.navigate(['/home']);

        this.router.navigate(['verify'], { relativeTo: this.route });
      }, () => {
        this.spinnerLoad = false;
        const errorMessage = this.translateService.instant('notification.error.invalid-user');
        this.notificationService.errorMessage(errorMessage);
      });
      this.subManager.add(authSubscription);
    }
  }

  onThemeChange() {
    const sub = this.themeService.themeChange.subscribe(theme => {
      this.loaderClass = theme.loaderClass;
    });
    this.subManager.add(sub);
  }
}
