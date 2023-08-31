import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { ScreenStateService } from 'src/app/shared/service/screen-state.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-layout-header',
  templateUrl: './layout-header.component.html',
  styleUrls: ['./layout-header.component.scss']
})
export class LayoutHeaderComponent extends BaseComponent implements OnInit {
  email = 'asd';
  phone1 = '066/123456';
  phone2 = '066/123456';
  shortName = 'MDC Admin';

  agencyStreet;
  agencyTown;

  constructor(
    private translateService: TranslateService,
    stateService: ScreenStateService) {
    super(stateService);
  }

  ngOnInit(): void {
    this.initAgencyAddress();
  }


  initAgencyAddress() {
    const currentLang = localStorage.getItem('lang') || environment.defaultLanguage;
    this.setAgencyAddressByLang(currentLang);
    const sub = this.translateService.onLangChange.subscribe(langEvent => {
      this.setAgencyAddressByLang(langEvent.lang);
    });
    this.subManager.add(sub);
  }

  setAgencyAddressByLang(lang: string) {
    this.agencyStreet = 'Fo utca 1';
    this.agencyTown = 'Senta';

  }

}
