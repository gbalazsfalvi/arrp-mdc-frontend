import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { PasswordRulesValidation } from 'src/app/auth/password-rules-validation';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-password-change-modal',
  templateUrl: './password-change-modal.component.html',
  styleUrls: ['./password-change-modal.component.scss']
})
export class PasswordChangeModalComponent implements OnInit, OnDestroy {

  changePasswordForm;
  hideOldPass = true;
  hidePass = true;
  hideConfPass = true;

  private subManager = new Subscription();

  constructor(
    private adminService: AdminService,
    private notify: NotificationService,
    private translateService: TranslateService,
    private dialogRef: MatDialogRef<PasswordChangeModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Admin) {
    this.changePasswordForm = new FormGroup({
      password: new FormControl('', [Validators.required]),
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
    const changePassSub = this.adminService.changePassword(
      this.data.id,
      this.changePasswordForm.get('password').value,
      this.changePasswordForm.get('newPassword').value
    ).subscribe(() => {
      const successMessage = this.translateService.instant('notification.auth.change-current-password.success');
      this.notify.successMessage(successMessage);
      this.dialogRef.close();
    }, () => {
      const contactAdminOnError = this.translateService.instant('notification.global.alert.contact-admin');
      const errorMessage = this.translateService.instant('notification.auth.change-current-password.error');
      this.notify.errorMessage(`${errorMessage}\n${contactAdminOnError}`);
    });
    this.subManager.add(changePassSub);
  }

}
