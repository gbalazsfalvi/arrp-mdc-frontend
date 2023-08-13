import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageInventorySearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Inventory } from 'src/app/shared/service/inventory/inventory.model';
import { InventoryService } from 'src/app/shared/service/inventory/inventory.service';
import { InventoryState } from 'src/app/shared/service/inventory/inventory.store';
import { ViewInvComponent } from '../view-inv/view-inv.component';

@Component({
  selector: 'app-list-trunks',
  templateUrl: './list-trunks.component.html',
  styleUrls: ['./list-trunks.component.scss']
})
export class ListTrunksComponent extends BaseList<Inventory, InventoryState, PageInventorySearch> {

  ownerForm:  FormControl = new FormControl();
  labelForm: FormControl = new FormControl();

  constructor(
    private service: InventoryService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'name', 'owner' ,'lastUpdated','actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.inventory', path: '/inventory', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  viewInventory(row: Inventory) {
    const dialogRef = this.dialog.open(ViewInvComponent, {
      minWidth: '1000px',
      minHeight: '600px',
      disableClose: true,
      data: row
    });
  }
  searchParams(): PageInventorySearch {
   
    return {
      owner: this.ownerForm.value ? this.ownerForm.value : null,
      trunk:true,
      plate: this.labelForm.value ? this.labelForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.ownerForm);
    this.searchControlInit(this.labelForm);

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
