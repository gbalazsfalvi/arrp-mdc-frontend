import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Option } from './option.model';
import { THEMES } from './themes.config';


@Injectable({ providedIn: 'root' })
export class ThemeService {

  themeChange = new BehaviorSubject<ThemeChangeData>({ theme: environment.defaultTheme, loaderClass: `loader-spinner-${environment.defaultTheme}` });
  constructor(
    @Inject(DOCUMENT) private document: Document
  ) { }

  getThemeOptions(): Observable<Array<Option>> {
    const options: Option[] = [
      this.initOption('Blue', 'blue'),
      this.initOption('Green', 'green'),
      this.initOption('Ocean', 'ocean'),
      this.initOption('Rose', 'rose'),
      this.initOption('Orange', 'orange'),
      this.initOption('Yellow', 'yellow'),
      this.initOption('Deep ocean', 'deepOcean'),
      this.initOption('Wood', 'wood'),
      this.initOption('Purple', 'purple'),
    ];
    return of(options);
  }

  setDefaultTheme() {
    const defaultTheme = localStorage.getItem('theme') || environment.defaultTheme;
    this.setTheme(defaultTheme);
  }

  setTheme(themeToSet: string) {
    this.setTHEME(themeToSet);
    localStorage.setItem('theme', themeToSet);
  }
  private setTHEME(themeNAME: string) {
    const theme = THEMES[themeNAME];
    Object.keys(theme).forEach((key) => {
      this.document.documentElement.style.setProperty(`--${key}`, theme[key]);
      this.document.documentElement.style.setProperty(`--${key}-rgb`, this.hexToRgb(theme[key]));

    });
    this.document.documentElement.style.setProperty(`--swiper-theme-color`, this.getProperty(themeNAME, 'primary'));
    this.handleThemeChanger(themeNAME);
  }

  handleThemeChanger(theme: string) {
    const data: ThemeChangeData = { theme, loaderClass: `loader-spinner-${theme}` };
    this.themeChange.next(data);
  }

  private getProperty(themeNAME, keyName) {
    const theme = THEMES[themeNAME];
    return theme[keyName];
  }

  private initOption(name: string, value: string): Option {
    return {
      label: name,
      value,
      headingColor: this.getProperty(value, 'primary'),
      backgroundColor: this.getProperty(value, 'secondary'),
      buttonColor: this.getProperty(value, 'primary-active'),
    };
  }

  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return r + ',' + g + ',' + b; // return 23,14,45 -> reformat if needed
    }
    return null;
  }
}

export interface ThemeChangeData {
  theme?: string;
  loaderClass?: string;
}
