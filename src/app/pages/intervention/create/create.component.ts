import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { debounceTime, distinctUntilChanged, switchMap, map } from 'rxjs/operators';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateAdminRequest, CreateInterventionRequest } from 'src/app/shared/openapi';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { InterventionService } from 'src/app/shared/service/intervention/intervention.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { UserService } from 'src/app/shared/service/user/user.service';
import { regexConstants } from 'src/app/shared/validators/regex.constants';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent extends BaseComponent implements OnInit {
  showCodeVersion = false;
  adminFormGroup = new FormGroup({
    idcard: new FormControl(null, [Validators.required, Validators.maxLength(16), Validators.pattern(regexConstants.adminId)]),
    name: new FormControl(null, [Validators.required, Validators.pattern(regexConstants.name)]),
    type: new FormControl(null, [Validators.required]),
    location: new FormControl(null),
    title: new FormControl(null, [Validators.required]),
    description: new FormControl(null, [Validators.required]),
    result: new FormControl(null, [Validators.required]),
    imageLink: new FormControl(null),
  });

  sources: string[] = [];

  typeList = [
    { name: 'Helyszíni bírság', value: 'A' },
    { name: 'Feljelentés', value: 'B' },
    { name: 'Börtön', value: 'C' },
    { name: 'Állami börtön', value: 'D' },
    { name: 'Egyéb', value: 'E' },

  ];
  isAdmin = false;
  jogosultsag = 0;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: InterventionService,
    private userService: UserService,

    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private profileService: AdminProfileService
  ) {
    super();
  }

  isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }
  ngOnInit() {
    this.breadcrumbItemList = [
      { name: 'Bűntények', path: '/intervention', translate: true },
      { name: 'Új bűntény', path: '/intervention/create', translate: true },

    ];
    const fixedId = this.route.snapshot.paramMap.get('id');
    if (fixedId) {
      this.adminFormGroup.get('idcard').setValue(fixedId);

    }
    const user = this.userService.getByLicId(fixedId);
    this.adminFormGroup.get('name').setValue(user.firstName + ' ' + user.lastName);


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
  ensureHttps(url) {
    if (!url.startsWith('https://')) {
      return 'https://' + url;
    }
    return url;
  }

  onSave() {
    let job = null;
    if (this.isAdmin) {
      job = 'ALL'
    }
    const request: CreateInterventionRequest = {
      intervention: {
        idcard: this.adminFormGroup.get('idcard').value,
        name: this.adminFormGroup.get('name').value,
        job: this.profileService.getJob(),
        policeman: this.profileService.getUsername(),
        type: this.adminFormGroup.get('type').value.value,
        location: this.adminFormGroup.get('location').value ? this.adminFormGroup.get('location').value : undefined,
        title: this.adminFormGroup.get('title').value ? this.adminFormGroup.get('title').value : undefined,

        description: this.adminFormGroup.get('description').value ? this.adminFormGroup.get('description').value : undefined,

        result: this.adminFormGroup.get('result').value,
        imageLink: this.adminFormGroup.get('imageLink').value ? this.adminFormGroup.get('imageLink').value : undefined

      }
    };
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response) => {
      if (response.rc === 0) {
        this.notify.successMessage('Sikeresen hozzáadva');
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('HIBA', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('HIBA', 1);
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





}