import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageAdminSearch, ResetAdminPasswordRequest } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminState } from 'src/app/shared/service/admin/admin.store';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Admin, AdminState, PageAdminSearch> {

  searchValueForm: FormControl = new FormControl();
  jobSearchForm: FormControl = new FormControl();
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
    { name: 'Admin', value: 'ALL' },

  ];
  initSearch: PageAdminSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageAdminSearch = null;
  isVeryBig;
  isSuperAdmin: boolean;
  constructor(
    private service: AdminService,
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
    return ['select', 'id', 'username', 'fullName', 'job', 'role', 'created', 'actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }

  initDataSource(): void {
    this.isVeryBig = this.profileService.isDev();
    this.isSuperAdmin = this.profileService.isAdmin();

    this.breadcrumbItemList = [
      { name: 'menu.admin-management.admin', path: '/admins', translate: true }
    ];
    this.sort.active = 'id';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageAdminSearch {
    return {
      usernames: this.searchValueForm.value ? [this.searchValueForm.value] : null,
      email: this.jobSearchForm.value ? this.jobSearchForm.value.value : null
    }
  }

  initFilter(): void {
    this.searchControlInit(this.searchValueForm);
    this.searchControlInit(this.jobSearchForm);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.savePage();
    this.router.navigate([`create`], { relativeTo: this.route });
  }

  onEdit(row: Admin) {
    this.savePage();
    this.router.navigate([row.id, 'modify'], { relativeTo: this.route });
  }
  copyMessage(val: string) {
    const selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = val;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
    this.notify.successMessage("Sikeresen vágólapra másolva");
  }
  reset(element: Admin) {
    this.loaderService.load(true);

    const unblockSub = this.service.reset(element.id).subscribe((response) => {
      alert('Generált jelszó: ' + response.generatedPassword)
      const successMessage = this.translate.instant('notification.admin.reset.success');
      this.notify.successMessage(successMessage);
      this.loadDataSource();
      this.service.removeAllActive();
      this.copyMessage(response.generatedPassword)
    },
      () => {
        const contactAdminOnError = this.translate.instant('notification.global.alert.contact-admin');
        const errorMessage = this.translate.instant('notification.admin.reset.error');
        this.notify.errorMessage(`${errorMessage}\n${contactAdminOnError}`);
      });
    this.subManager.add(unblockSub);

  }
  isAllSelectedAdmin(admin: AdminProfileService) {
    const lengthOfCurrentPage = this.dataSource.data.length;
    let i = 0;
    for (const row of this.dataSource.data) {
      if (this.isSelected(row) && row.id !== admin.getAdminId()) {
        i++;
      }
    }
    return i > 1;
  }
  masterToggleAdmin(admin: AdminProfileService) {
    this.isAllSelectedAdmin(admin) ? this.clearSelection() : this.masterSelectionAdmin(admin);
  }
  masterSelectionAdmin(admin: AdminProfileService) {
    this.dataSource.data.forEach(element => {
      if (!this.isSelected(element) && element.id !== admin.getAdminId()) {
        this.service.addActive(element.id);
      }
    });
  }
  onDeleteRow(row: Admin) {
    this.deleteAdmins([row]);
  }
  disableInRowIfLoggedAdmin(admin: Admin) {

    return this.profileService.getAdminId() === admin.id;
  }

  onRowClicked(row) {
    if (!this.disableInRowIfLoggedAdmin(row)) {
      super.onRowClicked(row);
    }
  }

  onDelete() {
    this.deleteAdmins(this.getSelected());
  }
  disableIfLoggedAdmin() {
    let isLoggedAdmin = false;
    this.service.getActives().forEach(admin => {
      if (admin && this.profileService.getAdminId() === admin.id) {
        isLoggedAdmin = true;
      }
    });
    return isLoggedAdmin;
  }
  deleteAdmins(admins: Admin[]) {
    const deleteTitle = this.translate.instant('admin.delete.title');
    const dialogRef = this.dialog.open(ConfirmDeleteComponent, {
      width: '500px',
      height: '200px',
      disableClose: true,
      data: deleteTitle
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loaderService.load(true);
        const ids = admins.map(a => a.id);

        const deleteParSub = this.service.delete(ids).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.admin.delete.success');

          } else {
            this.notify.errorMessage('notification.admin.delete.error');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.admin.delete.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }
  /* private onLangChange() {
    const langChangeSub = this.translate.onLangChange.subscribe(() => {
      this.selectedLanguage = localStorage.getItem('locale');
    });
    this.subManager.add(langChangeSub);
  } */

  findMyJob(jobValue) {
    const jobList = [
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
      { name: 'Admin', value: 'ALL' },

    ];
    return jobList.find(j => jobValue == j.value).name
  }
}
