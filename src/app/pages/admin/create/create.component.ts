import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, map } from 'rxjs/operators';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateAdminRequest } from 'src/app/shared/openapi';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { regexConstants } from 'src/app/shared/validators/regex.constants';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent extends BaseComponent implements OnInit {
  showCodeVersion = false;
  adminFormGroup = new FormGroup({
    username: new FormControl(null, [Validators.required, Validators.maxLength(16), Validators.pattern(regexConstants.adminId)]),
    firstName: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.name)]),
    lastName: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.name)]),
    permission: new FormControl(null),
    job: new FormControl(null),

  });

  sources: string[] = [];
  permissionList = [
    { name: 'Tag (1)', value: 2 },
    { name: 'Szerkesztő (2)', value: 4 },
    { name: 'Leader (3)', value: 6 },
    { name: 'Adminisztrátor (4)', value: 8 },
    { name: 'DEV (5)', value: 10 },
  ];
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
    { name: 'US. Marshal', value: 'atf' },
    { name: 'Interpol', value: 'luxierend' },
    { name: 'S.A.S.', value: 'dehalkarend' },
    { name: 'US Secret Service', value: 'csajszirend' },
    { name: 'C.I.D.', value: 'geryrend' },
    { name: 'N.C.I.S', value: 'torriorend' },
    { name: 'C.L.A', value: 'patrikrend' },
  ];
  isAdmin = false;
  jogosultsag = 0;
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
    this.uniqueAdminUsernameValidator();
  }

  public navigateToParent() {
    this.router.navigate(['../'], { relativeTo: this.route });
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
    const request: CreateAdminRequest = {
      admin: {
        username: this.adminFormGroup.get('username').value,
        firstName: this.adminFormGroup.get('firstName').value,
        lastName: this.adminFormGroup.get('lastName').value,
        password: 'password',
        role: this.adminFormGroup.get('permission').value.value,
        job: job ? job : this.adminFormGroup.get('job').value.value,
        trainer: false
      }
    };
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.admin.create.success');
        this.adminFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
        alert('Generált jelszó: ' + response.generatedPassword)
        this.copyMessage(response.generatedPassword);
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
    this.notify.successMessage("Jelszó vágólapra másolva (ctrl + v)");
  }
  uniqueAdminUsernameValidator(): void {
    const control = this.adminFormGroup.get('username');
    const validateSub = control.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap(value => this.service.nameExists(value)),
        map((result: boolean) => {
          if (result) {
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