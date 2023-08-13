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
    email: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.emailPattern)]),

  });

  sources: string[] = [];
  permissionList = [
    { name: 'Csotany (1)', value: 4 },
    { name: 'Tucsok (2)', value: 6},
    { name: 'SzuperBig (3)', value: 8},
    { name: 'VeryBigBig (4)', value: 10},

  ]; 
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: AdminService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService
  ) {
    super();
  }


  ngOnInit() {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.admin', path: '/admins', translate: true },
    ];
    this.uniqueAdminUsernameValidator();
  }

  public navigateToParent() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }


  onSave() {
    const request: CreateAdminRequest = {
      admin: {
        username: this.adminFormGroup.get('username').value,
        firstName: this.adminFormGroup.get('firstName').value,
        lastName: this.adminFormGroup.get('lastName').value,
        email: this.adminFormGroup.get('email').value,
        password: 'password',
        role: this.adminFormGroup.get('permission').value.value,

      }

    };
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.admin.create.success');
        this.adminFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
        alert('Generált jelszó: '+ response.generatedPassword)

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