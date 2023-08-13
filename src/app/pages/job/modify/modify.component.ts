import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { EditJobsRequest } from 'src/app/shared/openapi/model/editJobsRequest';
import { ModifyUserRequest } from 'src/app/shared/openapi/model/modifyUserRequest';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Job } from 'src/app/shared/service/jobs/jobs.model';
import { JobService } from 'src/app/shared/service/jobs/jobs.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';

@Component({
  selector: 'app-modify',
  templateUrl: './modify.component.html',
  styleUrls: ['./modify.component.scss']
})
export class ModifyComponent extends BaseComponent implements OnInit {
  jobFormGroup = new FormGroup({
    name: new FormControl(null, [Validators.required]),
    label: new FormControl(null, [Validators.required]),
   
  });
  job: Job;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: JobService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private profileService: AdminProfileService
  ) {
    super();
  }


  ngOnInit() {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.job', path: '/jobs', translate: true },
    ];
    const jobId = this.route.snapshot.paramMap.get('id');
    const admin = this.service.getById(jobId);
    if (admin) {
      this.job = admin;
      this.updateForm();
    } else {
      this.loaderService.load(true);
      const adminSub = this.service.refreshByIds(jobId).subscribe((resp) => {
        this.job = this.service.getById(jobId);
        this.loaderService.load(false);
        this.updateForm();
      });
      this.subManager.add(adminSub);
    }
  }

  private updateForm() {
    this.jobFormGroup.get('name').setValue(this.job.id);
    this.jobFormGroup.get('label').setValue(this.job.label);
  }

  public navigateToParent() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSave() {
    const request: EditJobsRequest = {
        name: this.job.id,
        label: this.jobFormGroup.get('label').value
    };
    this.loaderService.load(true);
    const createSub = this.service.modify(request).subscribe((response: BaseResponse) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.job.edit.success');
        this.jobFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('notification.job.edit.error', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('notification.job.edit.error', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }

}
