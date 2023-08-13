import { Component, Input, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { UiLanguage } from 'src/app/shared/openapi';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { ChangeLangService } from 'src/app/shared/service/lang-switcher/lang-switcher.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-change-lang',
  templateUrl: './change-lang.component.html',
  styleUrls: ['./change-lang.component.scss']
})
export class ChangeLangComponent extends BaseComponent implements OnInit {
  @Input() showTitle = false;
  currentLang: string;
  constructor(
    private changeLangService: ChangeLangService,
    private translateService: TranslateService,
    private adminService: AdminService,
    private profileService: AdminProfileService
  ) {
    super();
  }

  ngOnInit(): void {
    const currentLanguage = this.changeLangService.getCurrentLanguage();
    this.translateService.use(currentLanguage);
    this.currentLang = localStorage.getItem('locale') || environment.defaultLanguage;
  }

  changeLanguage(lang: string) {
    this.changeLangService.changeLanguage(lang);
    this.currentLang = localStorage.getItem('locale') || environment.defaultLanguage;
    this.profileService.updateProfile({ language: lang });
    const adminId = this.profileService.getAdminId();
    const uiLanguage = this.toUiLanguage(lang);
    const changeLang = this.adminService.updateLanguage(adminId, uiLanguage).subscribe();
    this.subManager.add(changeLang);
  }

  toUiLanguage(lang: string): UiLanguage {
    switch (lang) {
      case 'hu':
        return UiLanguage.HU
      case 'en':
        return UiLanguage.EN
      default:
        return environment.defaultLanguage === 'hu' ? UiLanguage.HU : UiLanguage.EN;
    }
  }
}
