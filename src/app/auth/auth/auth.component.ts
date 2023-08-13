import { Component, OnInit } from '@angular/core';
import { pageAnimation } from 'src/app/shared/animations/animations';
import { ChangeLangService } from 'src/app/shared/service/lang-switcher/lang-switcher.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
  animations: pageAnimation

})
export class AuthComponent implements OnInit {

  brand = environment.brand;
  vendor = environment.vendor;
  copyright = environment.copyright;

  currentLanguage = localStorage.getItem('locale') || 'en';

  constructor(
    public changeLangService: ChangeLangService
  ) { }

  ngOnInit() {
    localStorage.setItem('locale', this.currentLanguage);
  }

  changeLanguage() {

  }
  ngAfterViewInit(): void {
    localStorage.setItem('locale', this.currentLanguage);
    setTimeout(() => this.changeLangService.changeLanguage(this.currentLanguage), 100);
  }
}