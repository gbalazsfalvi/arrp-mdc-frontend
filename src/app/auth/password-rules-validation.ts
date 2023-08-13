import { AbstractControl } from '@angular/forms';
export class PasswordRulesValidation {

  static MatchPasswordRules(AC: AbstractControl) {
    const newPassword: string = AC.get('newPassword').value; // to get value in input tag
    const confirmPassword = AC.get('confirmPassword').value; // to get value in input tag
    if (newPassword && newPassword.length < 6) {
      AC.get('newPassword').setErrors({ PasswordLength: true });
    } else if (newPassword && !newPassword.match('.*[A-Z].*')) {
      AC.get('newPassword').setErrors({ CapitalLetter: true });
    } else if (newPassword && !newPassword.match('.*[a-z].*')) {
      AC.get('newPassword').setErrors({ SmallLetter: true });
    } else if (newPassword && !newPassword.match('.*\\d.*')) {
      AC.get('newPassword').setErrors({ Number: true });
    } else if (confirmPassword && newPassword !== confirmPassword) {
      AC.get('confirmPassword').setErrors({ MatchPassword: true });
    } else {
      return null;
    }
  }
}
