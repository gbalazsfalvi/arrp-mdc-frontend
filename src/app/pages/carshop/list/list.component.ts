import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageCarShopSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { CarShop } from 'src/app/shared/service/carshop/carshop.model';
import { CarShopService } from 'src/app/shared/service/carshop/carshop.service';
import { CarShopState } from 'src/app/shared/service/carshop/carshop.store';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<CarShop, CarShopState, PageCarShopSearch> {

  ownerForm: FormControl = new FormControl();
  plateForm: FormControl = new FormControl();


  constructor(
    private service: CarShopService,
    private dialog: MatDialog,
    private router: Router,

    public profileService: AdminProfileService,
    private translate: TranslateService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['id','carName','model', 'plate', 'price', 'identifier'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.carshop', path: '/car-shop', translate: true }
    ];
    this.sort.active = 'id';
    this.sort.direction = 'desc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }
  searchParams(): PageCarShopSearch {

    return {
      identifier: this.ownerForm.value ? this.ownerForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.ownerForm);
    this.searchControlInit(this.plateForm);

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
