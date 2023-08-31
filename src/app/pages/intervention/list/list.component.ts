import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageAdminSearch, PageInterventionsSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminState } from 'src/app/shared/service/admin/admin.store';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Intervention } from 'src/app/shared/service/intervention/intervention.model';
import { InterventionService } from 'src/app/shared/service/intervention/intervention.service';
import { InterventionState } from 'src/app/shared/service/intervention/intervention.store';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { ShowInterventionComponent } from '../show-intervention/show-intervention.component';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Intervention, InterventionState, PageInterventionsSearch> {

  searchValueForm: FormControl = new FormControl();
  policeSearchValueForm: FormControl = new FormControl();
  jobSearchValueForm: FormControl = new FormControl();

  initSearch: PageInterventionsSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageInterventionsSearch = null;
  isVeryBig;
  isSuperAdmin: boolean;
  constructor(
    private service: InterventionService,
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
    return ['select', 'id', 'name', 'title', 'result', 'type', 'interventionDate', 'actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }

  initDataSource(): void {
    this.isVeryBig = this.profileService.isVeryBig();
    this.isSuperAdmin = this.profileService.isSuperAdmin();

    this.breadcrumbItemList = [
      { name: 'Bűntények', path: '/intervention', translate: true }
    ];
    this.sort.active = 'username';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    const fixedId = this.route.snapshot.paramMap.get('id');
    if (fixedId) {
      this.searchValueForm.setValue(fixedId);
    }
    this.loadDataSource();
  }

  searchParams(): PageInterventionsSearch {
    return {
      idcard: this.searchValueForm.value ? this.searchValueForm.value : null,
      job: this.jobSearchValueForm.value ? this.jobSearchValueForm.value : null,
      policeman: this.policeSearchValueForm.value ? this.policeSearchValueForm.value : null,

    }
  }

  initFilter(): void {
    this.searchControlInit(this.searchValueForm);
    this.searchControlInit(this.jobSearchValueForm);
    this.searchControlInit(this.policeSearchValueForm);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.savePage();
    this.router.navigate(['intervention', `create`]);
  }

  onShow(row) {
    const dialogRef = this.dialog.open(ShowInterventionComponent, {
      width: '1000px',
      disableClose: true,
      data: row
    });
  }

  onEdit(row: Admin) {
    this.savePage();
    this.router.navigate(['intervention', row.id, 'modify']);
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
    this.deleteInterventions([row]);
  }

  deleteInterventions(admins: Admin[]) {
    const deleteTitle = this.translate.instant('Ügy törlése');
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

        const deleteParSub = this.service.delete({ id: admins[0].id }).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('Sikeres törlés');

          } else {
            this.notify.errorMessage('Sikeres törlés');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('Sikeres törlés');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }

  /* private onLangChange() {
    const langChangeSub = this.translate.onLangChange.subscribe(() => {
      this.selectedLanguage = localStorage.getItem('locale');
    });
    this.subManager.add(langChangeSub);
  } */
}
