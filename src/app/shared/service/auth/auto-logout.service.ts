import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { NotificationService } from '../notification.service';
import { AuthService } from './auth.service';

const MINUTES_UNITL_AUTO_LOGOUT = 60; // in mins
const CHECK_INTERVAL = 1000; // in ms
const STORE_KEY = 'lastAction';
@Injectable()
export class AutoLogoutService {

  public timer = new BehaviorSubject<number>(0);

  constructor(
    private authService: AuthService,
    private notify: NotificationService,
    // private translateService: TranslateService
  ) {
    this.check();
    this.initInterval();
    this.setLastAction(Date.now());
  }

  public getLastAction() {
    return Number(sessionStorage.getItem(STORE_KEY));
  }
  public setLastAction(lastAction: number) {
    sessionStorage.setItem(STORE_KEY, lastAction.toString());
  }

  reset() {
    this.setLastAction(Date.now());
  }

  initInterval() {
    setInterval(() => {
      this.check();
    }, CHECK_INTERVAL);
  }

  check() {
    if (this.authService.isAuthenticated()) {
      const now = Date.now();
      const timeleft = this.getLastAction() + MINUTES_UNITL_AUTO_LOGOUT * 60 * 1000 - 5000;
      const diff = timeleft - now;
      this.timer.next(diff);
      const isTimeout = diff < 0;
      if (isTimeout) {
        const currentLanguage = localStorage.getItem('locale') || 'hu';
        // this.translateService.use(currentLanguage);
        this.authService.logout().subscribe();
      }
    }
  }
}
