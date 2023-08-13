import { Directive, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { BreadcrumbItem } from 'src/app/common-base/breadcrumb/breadcrumb.component';
import { ScreenStateService } from '../service/screen-state.service';

@Directive()
// tslint:disable-next-line:directive-class-suffix
export class BaseComponent implements OnDestroy {
  public isMobile = false;
  subManager = new Subscription();
  public breadcrumbItemList: BreadcrumbItem[];

  constructor(
    screenStateService?: ScreenStateService
  ) {
    if (screenStateService) {
      this.isMobile = window.innerWidth < screenStateService.MOBILE_MAX_WIDTH;
      const screenSub = screenStateService.screenState.subscribe(state => {
        if (state.desktop) {
          this.isMobile = false;
        } else {
          this.isMobile = true;
        }
      });
      this.subManager.add(screenSub);
    }
  }
  ngOnDestroy(): void {
    this.subManager.unsubscribe();
  }
  
}
