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
    job: new FormControl(null),
    trainer: new FormControl(null),
    email: new FormControl(null, [Validators.pattern(regexConstants.emailPattern)]),

  });
  isAdmin = false;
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
  jogosultsag = 0;
  permissionList = [
    { name: 'Tag (1)', value: 2 },
    { name: 'Szerkesztő (2)', value: 4 },
    { name: 'Leader (3)', value: 6 },
    { name: 'Adminisztrátor (4)', value: 8 },
    { name: 'DEV (5)', value: 10 },
  ];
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
    public profileService: AdminProfileService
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
    this.jogosultsag = this.profileService.getRole();

    if (this.jogosultsag === 10) {

      this.permissionList = [
        { name: 'Tag (1)', value: 2 },
        { name: 'Szerkesztő (2)', value: 4 },
        { name: 'Leader (3)', value: 6 },
        { name: 'Adminisztrátor (4)', value: 8 },
        { name: 'DEV (5)', value: 10 },
      ];
    } else if (this.jogosultsag === 8) {
      this.permissionList = [
        { name: 'Tag (1)', value: 2 },
        { name: 'Szerkesztő (2)', value: 4 },
        { name: 'Leader (3)', value: 6 },
      ];
    } else if (this.jogosultsag === 6) {
      this.permissionList = [
        { name: 'Tag (1)', value: 2 },
        { name: 'Szerkesztő (2)', value: 4 },
      ];
    } else {

      this.permissionList = [];
    }

    const ownedPermissions = this.profileService.getOwnedPermissions();
    ownedPermissions.forEach((o) => {
      if (!this.selectedPermissionList.includes(o.project)) {
        this.availablePermissionList.push(o.project);
      }
    });
    this.updateForm();

  }



  private updateForm() {
    this.adminFormGroup.get('username').setValue(this.admin.username);
    this.adminFormGroup.get('firstName').setValue(this.admin.firstName);
    this.adminFormGroup.get('lastName').setValue(this.admin.lastName);
    this.adminFormGroup.get('trainer').setValue(this.admin.trainer);

    this.adminFormGroup.get('email').setValue(this.admin.email);
    const job = this.jobList.find(ref => ref.value === this.admin.job);
    this.adminFormGroup.get('job').setValue(job);
    const role = this.permissionList.find(ref => ref.value === this.admin.role);
    this.adminFormGroup.get('permission').setValue(role);
    this.permissionChanged();
  }

  public navigateToParent() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  permissionChanged() {
    if (this.adminFormGroup.get('permission').value.value > 7) {
      this.isAdmin = true;
    } else {
      this.isAdmin = false;
    }
  }


  onSave() {
    let job = null;
    if (this.isAdmin) {
      job = 'ALL'
    }
    if (this.profileService.getRole() === 6) {
      job = this.profileService.getJob();
    }

    const request: ModifyAdminRequest = {
      admin: {
        id: this.admin.id,
        username: this.adminFormGroup.get('username').value,
        firstName: this.adminFormGroup.get('firstName').value,
        lastName: this.adminFormGroup.get('lastName').value,
        email: this.adminFormGroup.get('email').value,
        permissionIds: this.selectedPermissionList.map(p => p.id),
        role: this.adminFormGroup.get('permission').value.value,
        job: job ? job : this.adminFormGroup.get('job').value.value,
        trainer: this.adminFormGroup.get('trainer').value !== null ? this.adminFormGroup.get('trainer').value : this.admin.trainer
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
