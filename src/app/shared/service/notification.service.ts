import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {

  constructor(
    private notification: MatSnackBar,
    private translateService: TranslateService
  ) { }

  successMessage(message: string, duration?: number) {
    const successMessage = this.translateService.instant(message);
    this.notification.open(successMessage, null, {
      duration: duration || 3000,
      verticalPosition: 'top',
      panelClass: 'success-dialog'
    });
  }
  errorMessage(message: string, duration?: number) {
    const errorMessage = this.translateService.instant(message);
    this.notification.open(errorMessage, null, {
      duration: duration || 5000,
      verticalPosition: 'top',
      panelClass: 'error-dialog'
    });
  }
  errorMessageWithRc(message: string, rc: number, duration?: number) {
    const errorMessage = this.translateService.instant(message, { errorCode: rc });
    this.notification.open(errorMessage, null, {
      duration: duration || 5000,
      verticalPosition: 'top',
      panelClass: 'error-dialog'
    });
  }
  errorMessageByRc(rc: number, duration?: number) {
    const errorMessage = this.translateService.instant(this.getMessageCodeByRc(rc), { errorCode: rc });
    this.notification.open(errorMessage, null, {
      duration: duration || 5000,
      verticalPosition: 'top',
      panelClass: 'error-dialog'
    });
  }

  private getMessageCodeByRc(rc: number): string {
    switch (rc) {
      case 451: return 'notification.license.import.custom.license-file-is-invalid';
      case 452: return 'notification.license.import.custom.license-is-invalid';
      case 455: return 'notification.license.import.custom.license-is-not-expired';
      case 462: return 'notification.license.import.custom.licenses-in-use';
    }
    return 'notification.license.import.error';
  }
}
