import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { AuthService } from 'src/app/shared/service/auth/auth.service';
import { ChangeLangService } from 'src/app/shared/service/lang-switcher/lang-switcher.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { ThemeService } from 'src/app/shared/service/theme/theme.service';

@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.scss']
})
export class VerifyComponent extends BaseComponent implements OnInit {
  loaderClass: string;
  public mask = [
    /[A-Za-z0-9]/, /[A-Za-z0-9]/, '-', /[A-Za-z0-9]/, /[A-Za-z0-9]/, '-', /[A-Za-z0-9]/, /[A-Za-z0-9]/, '-', /[A-Za-z0-9]/, /[A-Za-z0-9]/
  ];
  validateForm = new FormGroup({
    otpCode: new FormControl('', Validators.required)
  });
  spinnerLoad = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService,
    private changeLangService: ChangeLangService,
    private themeService: ThemeService,
    private translateService: TranslateService
  ) {
    super();
  }

  ngOnInit() {
    this.onThemeChange();
  }

  doVerify() {
    if (this.validateForm.valid) {
      this.spinnerLoad = true;
      const authSubscription = this.authService.startVerify(this.getCode()).subscribe(response => {
        if (response.adminProfile.language === 'HU') {
          this.changeLangService.changeLanguage('hu');
        } else if (response.adminProfile.language === 'EN') {
          this.changeLangService.changeLanguage('en');
        }
        this.themeService.setTheme(response.adminProfile.theme);
        this.spinnerLoad = false;
        this.router.navigate(['/home']);
      }, (error) => {
        this.spinnerLoad = false;
        const errorMessage = this.translateService.instant('notification.error.invalid-user');
        this.notificationService.errorMessage(errorMessage);
      });
      this.subManager.add(authSubscription);
    }
  }

  resend() {
    this.spinnerLoad = true;
    const authSubscription = this.authService.resendVerificationCode().subscribe(() => {
      this.spinnerLoad = false;
      const errorMessage = this.translateService.instant('notification.info.resend-verification-code');
      this.notificationService.successMessage(errorMessage);
    }, () => {
      this.spinnerLoad = false;
      const errorMessage = this.translateService.instant('notification.error.invalid-user');
      this.notificationService.errorMessage(errorMessage);
    });
    this.subManager.add(authSubscription);
  }

  private getCode() {
    let code: string = this.validateForm.get('otpCode').value;
    code = code.split('-').join('').trim();
    return code;
  }

  onThemeChange() {
    const sub = this.themeService.themeChange.subscribe(theme => {
      this.loaderClass = theme.loaderClass;
    });
    this.subManager.add(sub);
  }

}
