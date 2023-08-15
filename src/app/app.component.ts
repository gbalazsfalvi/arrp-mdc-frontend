import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { environment } from 'src/environments/environment';
import { BaseComponent } from './shared/common/base-component';
import { AdminService } from './shared/service/admin/admin.service';
import { AdminProfileService } from './shared/service/auth/profile/admin-profile.service';
import { ThemeService } from './shared/service/theme/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent extends BaseComponent implements OnInit {

  currentLanguage = localStorage.getItem('locale') || 'hu';
  constructor(
    private title: Title,
    private changeDetectorRef: ChangeDetectorRef,
    private adminService: AdminService,
    private profileService: AdminProfileService,
    private translate: TranslateService,
    private themeService: ThemeService
  ) {
    super();
  }

  ngOnInit() {
    this.themeService.setDefaultTheme();
    const transSub = this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
      this.currentLanguage = event.lang;
      this.changeDetectorRef.detectChanges();
      localStorage.setItem('locale', this.currentLanguage);
      this.initLocalizations();
    });
    this.subManager.add(transSub);
    this.initLocalizations();
    if (this.profileService.getAdminId()) {
      setTimeout(() => {
        const getAdminSub = this.adminService.refreshByIds([this.profileService.getAdminId()]).subscribe(() => {
          const admin = this.adminService.getById(this.profileService.getAdminId());
          this.profileService.updateProfile({
            ownedPermissions: admin.ownedPermissions
          });
        });
        this.subManager.add(getAdminSub);
      }, 2000);
    }
  }

  private initLocalizations() {
    moment.locale(this.currentLanguage);
    const currentLanguage = localStorage.getItem('locale') || environment.defaultLanguage;
    this.translate.use(currentLanguage);
    this.translate.get('brand.title').subscribe((text: string) => {
      const titleMessage = 'MDT Admin'
      this.title.setTitle(titleMessage);
    });
  }
}
