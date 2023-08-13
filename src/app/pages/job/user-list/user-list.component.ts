import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageUserSearch } from 'src/app/shared/openapi';
import { PageAdminSearch } from 'src/app/shared/openapi/model/pageAdminSearch';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { BanListService } from 'src/app/shared/service/banlist/banlist.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';
import { UserState } from 'src/app/shared/service/user/user.store';
import { ConfirmBanComponent } from '../../user/confirm-ban/confirm-ban.component';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent extends BaseList<User, UserState, PageUserSearch> {

  identifierForm: FormControl = new FormControl();
  firstNameForm: FormControl = new FormControl();
  lastNameForm: FormControl = new FormControl();

  initSearch: PageAdminSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageUserSearch = null;
  isSuperAdmin: boolean;
  isTucsok: boolean;

  constructor(
    private service: UserService,
    private banService: BanListService,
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
    return ['select', 'identifier', 'firstName', 'lastName','jobGrade', 'dateOfBirth', 'sex', 'money', 'bank', 'actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.isSuperAdmin = this.profileService.isSuperAdmin();
    this.isTucsok = this.profileService.isTucsok();

    this.sort.active = 'jobGrade';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 20;

    // this.onLangChange();
    this.loadDataSource();
  }

  onEdit(row: User) {
    this.router.navigate(['users' ,row.id, 'modify']);
  }
  onBan(row: User) {
    const unbanTitle = this.translate.instant('action.ban');
    const dialogRef = this.dialog.open(ConfirmBanComponent, {
      width: '500px',
      disableClose: true,
      data: row.id
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {

        const deleteParSub = this.banService.create(
          {
            ban: {
              id: 'license:' + row.id,
              reason: result + ' (' + this.profileService.getUsername() + ')'
            }
          }
        ).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.ban.create.success');

          } else {
            this.notify.errorMessage('notification.ban.create.error');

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
  searchParams(): PageUserSearch {
    const jobId = this.route.snapshot.paramMap.get('id');

    return {
      job: jobId,
      ids: this.identifierForm.value ? [this.identifierForm.value] : null,
      // admin: true,
      firstName: this.firstNameForm.value ? this.firstNameForm.value : null,
      lastName: this.lastNameForm.value ? this.lastNameForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.identifierForm);
    this.searchControlInit(this.lastNameForm);
    this.searchControlInit(this.firstNameForm);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.savePage();
    this.router.navigate([`create`], { relativeTo: this.route });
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
