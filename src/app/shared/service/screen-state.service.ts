import { Injectable } from '@angular/core';
import { fromEvent, Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';


export type ScreenState = Readonly<{
  mobile: boolean,
  tablet: boolean,
  desktop: boolean
}>;



@Injectable({
  providedIn: 'root'
})
export class ScreenStateService {
  public MOBILE_MAX_WIDTH = 993;
  public TABLET_MAX_WIDTH = 993;
  public readonly screenState: Observable<ScreenState>;

  constructor() {
    this.screenState = fromEvent(window, 'resize')
      .pipe(
        map(_ => window.innerWidth),
        debounceTime(200),
        distinctUntilChanged(),
        startWith(window.innerWidth),
        map(width => ({
          mobile: width < this.MOBILE_MAX_WIDTH,
          tablet: width >= this.MOBILE_MAX_WIDTH && width < this.TABLET_MAX_WIDTH,
          desktop: width >= this.TABLET_MAX_WIDTH
        }))
      );
  }
}
