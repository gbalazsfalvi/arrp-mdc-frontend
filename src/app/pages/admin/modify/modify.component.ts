import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { debounceTime, distinctUntilChanged, switchMap, map } from 'rxjs/operators';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateAdminRequest, ModifyAdminRequest } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { regexConstants } from 'src/app/shared/validators/regex.constants';

@Component({
  selector: 'app-modify',
  templateUrl: './modify.component.html',
  styleUrls: ['./modify.component.scss']
})
export class ModifyComponent extends BaseComponent implements OnInit {
  showCodeVersion = false;
  selectedPermissionList = [];
  availablePermissionList = [];
  adminFormGroup = new FormGroup({
    username: new FormControl(null, [Validators.required, Validators.maxLength(16), Validators.pattern(regexConstants.adminId)]),
    firstName: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.name)]),
    lastName: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.name)]),
    permission: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.emailPattern)]),

  });

  sources: string[] = [];
  admin: Admin;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: AdminService,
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
      { name: 'menu.admin-management.admin', path: '/admins', translate: true },
    ];
    this.uniqueAdminUsernameValidator();
    const adminId = this.route.snapshot.paramMap.get('id');
    const admin = this.service.getById(Number(adminId));
    if (admin) {
      this.admin = admin;
      this.updateForm();
    } else {
      this.loaderService.load(true);
      const adminSub = this.service.refreshByIds([Number(adminId)]).subscribe((resp) => {
        this.admin = this.service.getById(Number(adminId));
        this.loaderService.load(false);
        this.updateForm();
      });
      this.subManager.add(adminSub);
    }
    

    const ownedPermissions = this.profileService.getOwnedPermissions();
    ownedPermissions.forEach((o) => {
      if (!this.selectedPermissionList.includes(o.project)) {
        this.availablePermissionList.push(o.project);
      }
    });
  }

  private updateForm() {
    this.adminFormGroup.get('username').setValue(this.admin.username);
    this.adminFormGroup.get('firstName').setValue(this.admin.firstName);
    this.adminFormGroup.get('lastName').setValue(this.admin.lastName);
    this.adminFormGroup.get('email').setValue(this.admin.email);
    this.adminFormGroup.get('permission').setValue(this.admin.role);
  }

  public navigateToParent() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  onPermissionChanged(selectedPermissions) {
    this.selectedPermissionList = Array.from(selectedPermissions) || [];
    this.adminFormGroup.markAsDirty();
  }


  onSave() {
    const request: ModifyAdminRequest = {
      admin: {
        id: this.admin.id,
        username: this.adminFormGroup.get('username').value,
        firstName: this.adminFormGroup.get('firstName').value,
        lastName: this.adminFormGroup.get('lastName').value,
        email: this.adminFormGroup.get('email').value,
        role: 1,
        permissionIds: this.selectedPermissionList.map(p => p.id)
      }

    };
    this.loaderService.load(true);
    const createSub = this.service.modify(request).subscribe((response: BaseResponse) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.admin.edit.success');
        this.adminFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('notification.admin.edit.error', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('notification.admin.edit.error', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }
  uniqueAdminUsernameValidator(): void {
    const control = this.adminFormGroup.get('username');
    const validateSub = control.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap(value => this.service.nameExists(value)),
        map((result: boolean) => {
          if (result && this.admin.username != this.adminFormGroup.get('username').value) {
            control.setErrors({ adminNameExist: true });
          } else {
            control.setErrors(null);
            return null;
          }
        })
      ).subscribe();
    this.subManager.add(validateSub);
  }




}
