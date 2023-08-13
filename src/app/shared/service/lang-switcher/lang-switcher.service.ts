import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class ChangeLangService {
  private currentLanguage = localStorage.getItem('locale') || environment.defaultLanguage;
  constructor(
    private translate: TranslateService
  ) {
    this.translate.use(this.currentLanguage);
  }

  changeLanguage(language: string) {
    localStorage.setItem('locale', language);
    this.currentLanguage = localStorage.getItem('locale');
    this.translate.use(language);
    moment.locale(language);
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }
}
