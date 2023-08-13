import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { DateUtil } from 'src/app/shared/common/date-util';

@Component({
  selector: 'app-horizontal-date-label',
  templateUrl: './horizontal-date-label.component.html',
  styleUrls: ['./horizontal-date-label.component.scss']
})
export class HorizontalDateLabelComponent extends BaseComponent implements OnInit, OnChanges {
  @Input() translateTitle;
  @Input() date: Date;

  formattedDate: string;
  constructor(
    private translateService: TranslateService
  ) {
    super();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes?.date?.currentValue) {
      this.formattedDate = DateUtil.getFullDateTime(this.date);
    }
  }

  ngOnInit(): void {
    this.formattedDate = DateUtil.getFullDateTime(this.date);
    const sub = this.translateService.onLangChange.subscribe(() => {
      this.formattedDate = DateUtil.getFullDateTime(this.date);
    });
    this.subManager.add(sub);
  }

}
