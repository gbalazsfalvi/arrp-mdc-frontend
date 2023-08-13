import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageJobGradesSearch } from 'src/app/shared/openapi/model/pageJobGradesSearch';
import { PageJobsSearch } from 'src/app/shared/openapi/model/pageJobsSearch';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { JobGrade } from 'src/app/shared/service/jobgrades/jobgrades.model';
import { JobGradeService } from 'src/app/shared/service/jobgrades/jobgrades.service';
import { JobGradesState } from 'src/app/shared/service/jobgrades/jobgrades.store';
import { Job } from 'src/app/shared/service/jobs/jobs.model';
import { JobService } from 'src/app/shared/service/jobs/jobs.service';
import { JobsState } from 'src/app/shared/service/jobs/jobs.store';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { ConfirmBanComponent } from '../../user/confirm-ban/confirm-ban.component';
import { EditSalaryComponent } from './edit-salary/edit-salary.component';

@Component({
  selector: 'app-grade-list',
  templateUrl: './grade-list.component.html',
  styleUrls: ['./grade-list.component.scss']
})
export class GradeListComponent extends BaseList<JobGrade, JobGradesState, PageJobGradesSearch> {

  valueForm:  FormControl = new FormControl();
  labelForm: FormControl = new FormControl();
  isSuperAdmin: boolean;


  constructor(
    private service: JobGradeService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private notify: NotificationService,
    private loaderService: LoaderService,
    private translateService: TranslateService,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'grade', 'name' ,'label','salary','actions'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }

  initDataSource(): void {
    this.isSuperAdmin = this.profileService.isSuperAdmin();

    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageJobGradesSearch {
    const jobId = this.route.snapshot.paramMap.get('id');

    return {
      value: jobId
    };
  }

  initFilter(): void {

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
 
  editSalary(row: JobGrade){
    const unbanTitle = this.translateService.instant('action.ban');
    const dialogRef = this.dialog.open(EditSalaryComponent, {
      width: '500px',
      disableClose: true,
      data: row
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {

        const deleteParSub = this.service.modify(
            {grade: row.grade, jobName: row.id, salary: result}
        ).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.edit.salary.success');

          } else {
            this.notify.errorMessage('notification.edit.salary.error');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.edit.salary.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }
    
  

}
