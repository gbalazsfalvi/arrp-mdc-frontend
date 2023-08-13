import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';

@Component({
  selector: 'ct-scroll-list',
  templateUrl: './base-scroll-list.component.html',
  styleUrls: ['./base-scroll-list.component.scss']
})
export class BaseScrollListComponent extends BaseComponent implements OnInit, OnChanges {

  @Input() items: string[] = [];
  @Input() icon;
  @Input() label: string = null;
  @Input() translateable = false;
  labels: string[] = [];

  constructor(private translateService: TranslateService) {
    super();
  }

  ngOnInit(): void {
    this.refreshLabels();
    if (this.translateable) {
      const sub = this.translateService.onLangChange.subscribe(() => {
        this.refreshLabels();
      });
      this.subManager.add(sub);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.items) {
      this.items = changes.items.currentValue;
      this.refreshLabels();
    }
  }

  refreshLabels() {
    if (this.translateable) {
      this.labels = this.items.map(item => this.translateService.instant(item));
    } else {
      this.labels = this.items.map(item => item);
    }
  }
}
