import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageFilesSearch, PageInterventionsSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Intervention } from 'src/app/shared/service/intervention/intervention.model';
import { InterventionService } from 'src/app/shared/service/intervention/intervention.service';
import { InterventionState } from 'src/app/shared/service/intervention/intervention.store';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { ShowInterventionComponent } from '../../intervention/show-intervention/show-intervention.component';
import { Files } from 'src/app/shared/service/files/files.model';
import { FilesState } from 'src/app/shared/service/files/files.store';
import { FilesService } from 'src/app/shared/service/files/files.service';
import { ShowFilesComponent } from '../show-files/show-files.component';
import { AddCodeModalComponent } from '../add-code-modal/add-code-modal.component';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Files, FilesState, PageFilesSearch> {

  searchValueForm: FormControl = new FormControl();
  policeSearchValueForm: FormControl = new FormControl();
  jobSearchValueForm: FormControl = new FormControl();
  titleValueForm: FormControl = new FormControl();

  initSearch: PageFilesSearch = null;
  detailedSearch = false;
  detailedSearchParams: PageFilesSearch = null;
  isVeryBig;
  isSuperAdmin: boolean;
  myJob;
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

  constructor(
    private service: FilesService,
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
    return ['select', 'id', 'title', 'policeman', 'job', 'created', 'actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }

  getLabelByJob(job: string) {
    return this.jobList.find(ref => ref.value === job).name;
  }

  makeid(result) {

    return btoa(result);
  }

  getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1) + min); // The maximum is inclusive and the minimum is inclusive
  }



  initDataSource(): void {
    this.isVeryBig = this.profileService.isDev();
    this.isSuperAdmin = this.profileService.isAdmin();

    this.breadcrumbItemList = [
      { name: 'Akták', path: '/files', translate: true }
    ];
    this.sort.active = 'id';
    this.sort.direction = 'desc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;


    this.myJob = this.profileService.getJob();
    // this.onLangChange();
    const fixedId = this.route.snapshot.paramMap.get('id');
    if (fixedId) {
      this.searchValueForm.setValue(fixedId);
    }
    this.loadDataSource();
  }

  searchParams(): PageFilesSearch {
    return {
      ids: this.searchValueForm.value ? [this.searchValueForm.value] : null,
      job: this.jobSearchValueForm.value ? this.jobSearchValueForm.value : null,
      policeman: this.policeSearchValueForm.value ? this.policeSearchValueForm.value : null,
      title: this.titleValueForm.value ? this.titleValueForm.value : null,
    }
  }

  initFilter(): void {
    this.searchControlInit(this.searchValueForm);
    this.searchControlInit(this.jobSearchValueForm);
    this.searchControlInit(this.policeSearchValueForm);
    this.searchControlInit(this.titleValueForm);

  }
  filterValueChange($event) {
    this.detailedSearchParams = $event;
    this.loadDataSource();
  }

  onCreate() {
    this.savePage();
    this.router.navigate(['files', `create`]);
  }

  onShow(row) {
    this.service.checkSecret({ id: row.id }).subscribe((checkResp) => {
      if (checkResp.rc != 0) {
        const dialogRef = this.dialog.open(AddCodeModalComponent, {
          width: '500px',
          height: '250px',
          disableClose: true,
        });
        const dialogSub = dialogRef.afterClosed().subscribe(dCode => {
          if (dCode) {


            const deleteParSub = this.service.checkSecret({ id: row.id, code: dCode }).subscribe((response) => {
              console.log(response);

              if (response.rc === 0) {
                const dialogRef = this.dialog.open(ShowFilesComponent, {
                  width: '1000px',
                  disableClose: true,
                  data: row
                });


              } else {
                this.notify.errorMessage('Hozzáférés megtagadva te csirarák');
              }

            }, () => this.loaderService.load(false));
            this.subManager.add(deleteParSub);
          } else {
            this.notify.errorMessage('Hozzáférés megtagadva te csirarák');
          }
        }, () => {
          this.loaderService.load(false);
          this.notify.errorMessage('notification.admin.delete.error');
        }, () => this.loaderService.load(false));
        this.subManager.add(dialogSub);
      } else {
        const dialogRef = this.dialog.open(ShowFilesComponent, {
          width: '1000px',
          disableClose: true,
          data: row
        });
      }
    });

  }



  onEdit(row: Files) {
    this.router.navigate(['files', row.id, 'modify', row.secret]);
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
