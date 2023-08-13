import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageJobsSearch } from 'src/app/shared/openapi/model/pageJobsSearch';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Job } from 'src/app/shared/service/jobs/jobs.model';
import { JobService } from 'src/app/shared/service/jobs/jobs.service';
import { JobsState } from 'src/app/shared/service/jobs/jobs.store';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Job, JobsState, PageJobsSearch> {

  valueForm:  FormControl = new FormControl();
  labelForm: FormControl = new FormControl();
  isSuperadmin: boolean;


  constructor(
    private service: JobService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    public profileService: AdminProfileService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'name', 'label' ,'actions'];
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
      { name: 'menu.admin-management.job', path: '/jobs', translate: true }
    ];
    this.sort.active = 'identifier';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageJobsSearch {
   
    return {
      value: this.valueForm.value ? this.valueForm.value : null,
      label: this.labelForm.value ? this.labelForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.valueForm);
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
  onEdit(row: Job) {
    this.router.navigate([row.id, 'modify'], { relativeTo: this.route });
  }
  onDetails(row: Job) {
    this.savePage();
    this.router.navigate([row.id, 'details'], { relativeTo: this.route });
  }

}
