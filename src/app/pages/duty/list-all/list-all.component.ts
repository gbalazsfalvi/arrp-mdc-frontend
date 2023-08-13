import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageDutySearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Duty } from 'src/app/shared/service/duty/duty.model';
import { DutyService } from 'src/app/shared/service/duty/duty.service';
import { DutyState } from 'src/app/shared/service/duty/duty.store';

@Component({
  selector: 'app-list-all',
  templateUrl: './list-all.component.html',
  styleUrls: ['./list-all.component.scss']
})
export class ListAllComponent extends BaseList<Duty, DutyState, PageDutySearch> {

  identifierForm:  FormControl = new FormControl();
  nameForm: FormControl = new FormControl();
  fromDateForm: FormControl = new FormControl();
  toDateForm: FormControl = new FormControl();

  isSuperadmin: boolean;


  constructor(
    private service: DutyService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'identifier', 'name','minutes', 'date'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.isSuperadmin = this.profileService.isSuperAdmin();
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.duty', path: '/duty', translate: true }
    ];
    this.sort.active = 'date';
    this.sort.direction = 'desc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageDutySearch {
   
    return {
      identifier: this.identifierForm.value ? this.identifierForm.value : null,
      name: this.nameForm.value ? this.nameForm.value : null,

    };
  }

  initFilter(): void {
    this.searchControlInit(this.identifierForm);
    this.searchControlInit(this.nameForm);

  }
  filterValueChange($event) {
    this.loadDataSource();
  }

  
  disableInRowIfLoggedAdmin(admin: Admin) {

    return this.profileService.getAdminId() === admin.id;
  }
  onRowClicked(row) {
    if (!this.disableInRowIfLoggedAdmin(row)) {
      super.onRowClicked(row);
    }
  }

}
