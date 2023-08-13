import { AfterViewChecked, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { fadeInAnimation } from 'src/app/shared/animations/animations';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AuthService } from 'src/app/shared/service/auth/auth.service';
import { AutoLogoutService } from 'src/app/shared/service/auth/auto-logout.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { ScreenStateService } from 'src/app/shared/service/screen-state.service';
import { Option } from 'src/app/shared/service/theme/option.model';
import { ThemeService } from 'src/app/shared/service/theme/theme.service';


@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  animations: fadeInAnimation
})
export class LayoutComponent implements OnInit, OnDestroy, AfterViewChecked {
  timer;

  private subManager = new Subscription();

  sideNav = new DesktopSideNav();
  options$: Observable<Array<Option>> = this.themeService.getThemeOptions();

  loaderClass: string;
  constructor(
    public loaderService: LoaderService,
    service: ScreenStateService,
    public router: Router,
    private cdf: ChangeDetectorRef,
    private themeService: ThemeService,
    private autoLogoutService: AutoLogoutService,
    private authService: AuthService,
    private adminProfile: AdminProfileService,
    private adminService: AdminService

  ) {
    const screenStateSubscription = service.screenState.subscribe(state => {
      if (state.mobile || state.tablet) {
        this.sideNav = new MobileSideNav();
      }
      if (state.desktop) {
        this.sideNav = new DesktopSideNav();
      }
    });
    const routerEventsSubscription = router.events.subscribe(e => {
      if (e instanceof NavigationStart) {
        this.sideNav.onNavigationStart();
      }
    });
    this.subManager
      .add(screenStateSubscription)
      .add(routerEventsSubscription);
  }
  ngAfterViewChecked(): void {
    this.cdf.detectChanges();
  }
  get getAdminUsername() {
    if (this.adminProfile.getFirstName() && this.adminProfile.getLastName()) {

      return `${this.adminProfile.getFirstName()} ${this.adminProfile.getLastName()}`;

    }
    return this.adminProfile.getUsername();
  }
  ngOnInit() {
    const timerSubscription = this.autoLogoutService.timer.subscribe(time => this.timer = time);
    this.subManager.add(timerSubscription);
    this.onThemeChange();
  }

  ngOnDestroy() {
    this.subManager.unsubscribe();
  }

  onMenuToggled() {
    this.sideNav.state.toggle();
  }
  logout() {
    this.authService.logout().subscribe();
  }
  onSideNavCloseStart() {
    this.sideNav.state.close();
  }
  themeChangeHandler(themeToSet: any) {
    this.themeService.setTheme(themeToSet);
    this.adminProfile.updateProfile({ theme: themeToSet });
    const adminId = this.adminProfile.getAdminId();
    const sub = this.adminService.updateTheme(adminId, themeToSet).subscribe();
    this.subManager.add(sub);
  }
  openProfile() {
    this.router.navigate(['profile']);
  }

  onThemeChange() {
    const sub = this.themeService.themeChange.subscribe(theme => {
      this.loaderClass = theme.loaderClass;
    });
    this.subManager.add(sub);
  }
}

enum SideNavDisplay {
  side = 'side',
  over = 'over',
  push = 'push'
}

class SideNavState {
  constructor(
    public opened: boolean,
    public display: SideNavDisplay
  ) { }
  toggle() {
    this.opened = !this.opened;
  }
  close() {
    this.opened = false;
  }
}

interface SideNav {
  state: SideNavState;
  onNavigationStart();
}

class DesktopSideNav implements SideNav {
  state = new SideNavState(true, SideNavDisplay.side);
  onNavigationStart() { }
}

class MobileSideNav implements SideNav {
  state = new SideNavState(false, SideNavDisplay.over);
  onNavigationStart() {
    this.state.close();
  }
}
