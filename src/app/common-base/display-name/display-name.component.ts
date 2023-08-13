import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { LocalizeNameManager } from 'src/app/shared/common/localize-name.manager';
import { Admin } from 'src/app/shared/service/admin/admin.model';

@Component({
  selector: 'app-display-name',
  templateUrl: './display-name.component.html',
  styleUrls: ['./display-name.component.scss']
})
export class DisplayNameComponent extends BaseComponent implements OnInit, OnChanges {

  @Input() translateTitle;
  @Input() admin: Admin;

  adminName: string;

  constructor(private translateService: TranslateService) {
    super();
  }

  ngOnInit(): void {
    this.refreshCustomerName();
    const sub = this.translateService.onLangChange.subscribe(() => {
      this.refreshCustomerName();
    });
    this.subManager.add(sub);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.customer) {
      this.admin = changes.customer.currentValue;
      this.refreshCustomerName();
    }
  }

  refreshCustomerName() {
    if (this.admin) {
      this.adminName = LocalizeNameManager.localizeName(this.admin);
    }
  }
}
