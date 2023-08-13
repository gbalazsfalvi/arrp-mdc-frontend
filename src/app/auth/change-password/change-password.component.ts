import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { ChangeExpiredPasswordRequest } from 'src/app/shared/openapi/model/changeExpiredPasswordRequest';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { PasswordRulesValidation } from '../password-rules-validation';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit, OnDestroy {

  private subManager = new Subscription();

  changePasswordForm;
  hideOldPass = true;
  hidePass = true;
  hideConfPass = true;

  constructor(
    private adminService: AdminService,
    private notify: NotificationService,
    private adminProfile: AdminProfileService,
    private router: Router,
    private translateService: TranslateService
  ) {
    this.changePasswordForm = new FormGroup({
      newPassword: new FormControl('', [Validators.required]),
      confirmPassword: new FormControl('', [Validators.required]),
    }, {
      validators: PasswordRulesValidation.MatchPasswordRules
    });
  }

  ngOnInit() {
    const currentLanguage = localStorage.getItem('locale') || 'hu';
    this.translateService.use(currentLanguage);
  }

  ngOnDestroy() {
    this.subManager.unsubscribe();
  }

  save() {
    const changePassSub = this.adminService.changeExpiredPassword(
      {newPassword: this.changePasswordForm.get('newPassword').value}
      )
      .subscribe(() => {
        this.updatePasswordExpiration(false);
        const successMessage = this.translateService.instant('notification.auth.change-password.success');
        this.notify.successMessage(successMessage);
        this.router.navigate(['']);
      }, () => {
        const contactAdminOnError = this.translateService.instant('notification.global.alert.contact-admin');
        const errorMessage = this.translateService.instant('notification.auth.change-password.error');
        this.notify.errorMessage(`${errorMessage}\n${contactAdminOnError}`);
      });
    this.subManager.add(changePassSub);
  }

  private updatePasswordExpiration(changePasswordNeeded: boolean) {
    this.adminProfile.updateProfile({
      isPasswordExpired: changePasswordNeeded
    });
  }

}

