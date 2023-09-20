import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { BaseResponse } from 'src/app/shared/common/base';
import { ModifyAdminRequest, OwnedPermission } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { regexConstants } from 'src/app/shared/validators/regex.constants';
import { PasswordChangeModalComponent } from '../password-change-modal/password-change-modal.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit, OnDestroy {
  // tslint:disable-next-line:no-input-rename
  admin: Admin;
  currentLanguage = localStorage.getItem('locale');
  spinnerLoad = false;
  changePassword: MatDialogRef<PasswordChangeModalComponent>;

  editForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.pattern(regexConstants.adminId)]),
    email: new FormControl('', [Validators.required, Validators.pattern(regexConstants.emailPattern)]),
    firstName: new FormControl('', [Validators.required, Validators.pattern(regexConstants.name)]),
    lastName: new FormControl('', [Validators.required, Validators.pattern(regexConstants.name)])
  });

  currentUserPermissions;
  ownedProjectList: OwnedPermission[];
  private subManager = new Subscription();

  constructor(
    private adminService: AdminService,
    private notify: NotificationService,
    private translateService: TranslateService,
    private adminProfile: AdminProfileService,
    private loaderService: LoaderService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.currentUserPermissions = this.adminProfile.getPermissions();
    this.initForm();
    const currentLanguage = localStorage.getItem('locale') || 'hu';
    this.translateService.use(currentLanguage);
    this.ownedProjectList = this.adminProfile.getOwnedPermissions();
  }

  ngOnDestroy() {
    this.subManager.unsubscribe();
  }

  save() {
    const request: ModifyAdminRequest = {
      admin: {
        id: this.admin.id,
        username: this.editForm.get('username').value,
        firstName: this.editForm.get('firstName').value,
        lastName: this.editForm.get('lastName').value,
        email: this.editForm.get('email').value,
        role: this.adminProfile.getRole(),
        trainer: this.adminProfile.isTrainer(),
        job: this.adminProfile.getJob()
      }

    };
    this.loaderService.load(true);
    const createSub = this.adminService.modify(request).subscribe((response: BaseResponse) => {
      if (response.rc === 0) {
        this.notify.successMessage('Sikeres módosítás');
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('notification.admin.create.error', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('notification.admin.create.error', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }

  navigateToParent() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  onChangePassword() {
    this.changePassword = this.dialog.open(PasswordChangeModalComponent, {
      width: 'auto',
      height: 'auto',
      data: this.admin,
      disableClose: true,
    });
  }


  getLocale(): string {
    return localStorage.getItem('locale');
  }


  initForm() {
    this.editForm.reset();
    const adminId = this.adminProfile.getAdminId();

    const adminSub = this.adminService.refreshByIds([adminId]).subscribe(() => {
      this.admin = this.adminService.getById(adminId);
      this.editForm.get('username').setValue(this.admin.username);
      this.editForm.get('email').setValue(this.admin.email);
      this.editForm.get('firstName').setValue(this.admin.firstName);
      this.editForm.get('lastName').setValue(this.admin.lastName);
    });

    this.subManager.add(adminSub);
  }



}
