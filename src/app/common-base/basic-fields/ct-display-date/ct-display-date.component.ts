import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { DateUtil } from 'src/app/shared/common/date-util';


@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-display-date',
  templateUrl: './ct-display-date.component.html',
  styleUrls: ['./ct-display-date.component.scss']
})
export class CtDisplayDateComponent extends BaseComponent implements OnInit, OnChanges {

  @Input() date: Date;
  dateStr: string;

  constructor(private translateService: TranslateService) {
    super();
  }

  ngOnInit(): void {
    const sub = this.translateService.onLangChange.subscribe(() => {
      this.dateStr = DateUtil.getDate(this.date);
    });
    this.subManager.add(sub);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.date) {
      this.date = changes.date.currentValue;
      this.dateStr = DateUtil.getFullDateTime(changes.date.currentValue);
    }
  }
}
