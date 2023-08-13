import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageUserSearch, PageAdminSearch, PageBanListSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { BanList } from 'src/app/shared/service/banlist/banlist.model';
import { BanListService } from 'src/app/shared/service/banlist/banlist.service';
import { BanListState } from 'src/app/shared/service/banlist/banlist.store';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';
import { UserState } from 'src/app/shared/service/user/user.store';
import { ConfirmUnbanComponent } from '../confirm-unban/confirm-unban.component';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<BanList, BanListState, PageBanListSearch> {

  valueForm:  FormControl = new FormControl();
  licenseForm: FormControl = new FormControl();
  reasonForm: FormControl = new FormControl();

  initSearch: PageBanListSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageBanListSearch = null;

  constructor(
    private service: BanListService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private notify: NotificationService,
    private loaderService: LoaderService,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'license', 'reason', 'playerIp','minute','permanent','actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.banlist', path: '/banlist', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageBanListSearch {
   
    return {
      value: this.valueForm.value ? this.valueForm.value : null,
      reason: this.reasonForm.value ? this.reasonForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.valueForm);
    this.searchControlInit(this.reasonForm);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.router.navigate([`create`], { relativeTo: this.route });
  }
  onUnban(row: BanList) {
    const unbanTitle = this.translate.instant('action.unban');
    const dialogRef = this.dialog.open(ConfirmUnbanComponent, {
      width: '500px',
      height: '200px',
      disableClose: true,
      data: unbanTitle
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {

        const deleteParSub = this.service.delete(row.id).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.unban.delete.success');

          } else {
            this.notify.errorMessage('notification.unban.delete.error');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.unban.delete.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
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
