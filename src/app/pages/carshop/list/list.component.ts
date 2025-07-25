import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageAdminSearch, PageUserSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { BanListService } from 'src/app/shared/service/banlist/banlist.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';
import { UserState } from 'src/app/shared/service/user/user.store';
import { ConfirmBanComponent } from '../../user/confirm-ban/confirm-ban.component';
import { ConfirmSetmoneyComponent } from '../../user/confirm-setmoney/confirm-setmoney.component';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<User, UserState, PageUserSearch> {

  identifierForm: FormControl = new FormControl();
  firstNameForm: FormControl = new FormControl();
  lastNameForm: FormControl = new FormControl();
  job: FormControl = new FormControl();

  initSearch: PageAdminSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageUserSearch = null;
  isSuperadmin: boolean;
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

  jobList = [
    { name: 'Rendőrség', value: 'police' },
    { name: 'FBI', value: 'fbi' },
    { name: 'D.I.A.', value: 'swatty' },
    { name: 'Special Task Force', value: 'noose' },
    { name: 'B.C.S.O', value: 'sheriff' },
    { name: 'Street Patrol Police', value: 'streetpatrol' },
    { name: 'LS: County Sheriff', value: 'county' },
    { name: 'S.W.A.T.', value: 'sahp' },
    { name: 'D.O.A', value: 'doa' },
    { name: 'U.S Rangers', value: 'rangers' },
    { name: 'C.I.A', value: 'cia' },
    { name: 'American Correctional Association (ACA)', value: 'aca' },
    { name: 'San Andreas Highway Patrol', value: 'honweed' },
    { name: 'National Security Agency', value: 'cirmi' },
    { name: 'Interpol', value: 'luxierend' },
    { name: 'S.A.S.', value: 'dehalkarend' },
    { name: 'US Secret Service', value: 'csajszirend' },
    { name: 'C.I.D.', value: 'geryrend' },
    { name: 'N.C.I.S', value: 'torriorend' },
    { name: 'D.L.A', value: 'patrikrend' },
    { name: 'US. Marshal', value: 'atf' },
  ];
  allowedJobs = [];

  initColumns(): string[] {
    return ['select', 'identifier', 'job', 'jobGrade', 'firstName', 'lastName', 'dateOfBirth', 'sex', 'phoneNumber', 'licenses', 'actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  initDataSource(): void {
    this.isSuperadmin = this.profileService.isAdmin();
    this.isTucsok = this.profileService.isLeader();

    this.allowedJobs = ['police', 'fbi', 'swatty', 'noose', 'sheriff', 'streetpatrol', 'county', 'sahp', 'doa', 'rangers', 'cia', 'aca', 'atf', 'honweed', 'cirmi', 'luxierend', 'dehalkarend', 'csajszirend', 'geryrend', 'torriorend', 'patrikrend'];

    this.breadcrumbItemList = [
      { name: 'Állomány tagok', path: '/users', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }



  onEdit(row: User) {
    this.router.navigate([row.id, 'modify'], { relativeTo: this.route });
  }
  showDocs(row: User) {
    this.router.navigate(['trainers', 'list', row.idToShow]);
  }
  showDocsCreate(row: User) {
    this.router.navigate(['trainers', row.idToShow, 'create']);
  }

  onSetMoney(row: User) {
    const unbanTitle = this.translate.instant('user.setmoney.title');
    const dialogRef = this.dialog.open(ConfirmSetmoneyComponent, {
      width: '500px',
      disableClose: true,
      data: row.id
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {

        const deleteParSub = this.service.setMoney(
          {
            secCode: 4321,
            identifier: row.id
          }
        ).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.setmoney.create.success');

          } else {
            this.notify.errorMessage('notification.setmoney.create.error');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.setmoney.delete.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }
  onCar(row: User) {
    this.router.navigate(['cars', row.idToShow]);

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

    return {
      oneId: this.identifierForm.value ? this.identifierForm.value : null,
      // admin: true,
      jobs: this.allowedJobs,
      firstName: this.firstNameForm.value ? this.firstNameForm.value : null,
      lastName: this.lastNameForm.value ? this.lastNameForm.value : null,
      job: this.job.value ? this.job.value.value : null

    };
  }

  initFilter(): void {
    this.searchControlInit(this.identifierForm);
    this.searchControlInit(this.lastNameForm);
    this.searchControlInit(this.firstNameForm);
    this.searchControlInit(this.job);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.savePage();
    this.router.navigate(['trainers', `create`]);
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
