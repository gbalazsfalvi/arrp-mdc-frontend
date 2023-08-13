import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { debounceTime, distinctUntilChanged, switchMap, map } from 'rxjs/operators';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { ModifyUserDTO, ModifyUserRequest } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { User } from 'src/app/shared/service/user/user.model';
import { UserService } from 'src/app/shared/service/user/user.service';
import { regexConstants } from 'src/app/shared/validators/regex.constants';

@Component({
  selector: 'app-modify',
  templateUrl: './modify.component.html',
  styleUrls: ['./modify.component.scss']
})
export class ModifyComponent extends BaseComponent implements OnInit {
  userFormGroup = new FormGroup({
    id: new FormControl(null, [Validators.required]),
    firstName: new FormControl(null, [Validators.required]),
    lastName: new FormControl(null, [Validators.required]),
    permissionLevel: new FormControl(null, [Validators.required]),
    job: new FormControl(null, [Validators.required]),
    jobGrade: new FormControl(null, [Validators.required]),
    dateOfBirth: new FormControl(null, [Validators.required]),
    sex: new FormControl(null, [Validators.required]),
    warning: new FormControl(null, [Validators.required]),
  });
  sexList = [
    { name: 'Férfi', value: 'm' },
    { name: 'Nő', value: 'f'},
  ];

  sources: string[] = [];
  user: User;
  isSuperadmin: boolean;
  osTucsok: boolean;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: UserService,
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
      { name: 'menu.admin-management.user', path: '/users', translate: true },
    ];
    const userId = this.route.snapshot.paramMap.get('id');
    const admin = this.service.getById(userId);
    if (admin) {
      this.user = admin;
      this.updateForm();
    } else {
      this.loaderService.load(true);
      const adminSub = this.service.refreshByIds([userId]).subscribe((resp) => {
        this.user = this.service.getById(userId);
        this.loaderService.load(false);
        this.updateForm();
      });
      this.subManager.add(adminSub);
    }
    
  }

  private updateForm() {
    
    this.userFormGroup.get('id').setValue(this.user.id);
    const foundSex = this.sexList.find(g => g.value === this.user.sex);

    this.userFormGroup.get('firstName').setValue(this.user.firstName);
    this.userFormGroup.get('lastName').setValue(this.user.lastName);
    this.userFormGroup.get('permissionLevel').setValue(this.user.permissionLevel);
    this.userFormGroup.get('job').setValue(this.user.job);
    this.userFormGroup.get('jobGrade').setValue(this.user.jobGrade);
    this.userFormGroup.get('dateOfBirth').setValue(this.user.dateOfBirth);
    this.userFormGroup.get('sex').setValue(foundSex);
    this.userFormGroup.get('warning').setValue(this.user.warning);
  }

  public navigateToParent() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onSave() {
    const request: ModifyUserRequest = {
      user: {
        id: this.user.id,
        firstName: this.userFormGroup.get('firstName').value,
        lastName: this.userFormGroup.get('lastName').value,
        permissionLevel: this.userFormGroup.get('permissionLevel').value,
        job: this.userFormGroup.get('job').value,
        jobGrade: this.userFormGroup.get('jobGrade').value,
        dateOfBirth: this.userFormGroup.get('dateOfBirth').value,
        sex: this.userFormGroup.get('sex').value.value,
        warning: this.userFormGroup.get('warning').value,
      }

    };
    this.loaderService.load(true);
    const createSub = this.service.modify(request).subscribe((response: BaseResponse) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.user.edit.success');
        this.userFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('notification.user.edit.error', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('notification.user.edit.error', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }

}
