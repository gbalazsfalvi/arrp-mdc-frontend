import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateInterventionRequest, ModifyInterventionRequest } from 'src/app/shared/openapi';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Intervention } from 'src/app/shared/service/intervention/intervention.model';
import { InterventionService } from 'src/app/shared/service/intervention/intervention.service';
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
  intervention: Intervention;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: InterventionService,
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
      { name: 'Bűntények', path: '/intervention', translate: true },
    ];
    const intId = this.route.snapshot.paramMap.get('id');
    const intervention = this.service.getById(Number(intId));
    if (intervention) {
      this.intervention = intervention;
      this.updateForm();
    } else {
      this.loaderService.load(true);
      const adminSub = this.service.refreshByIds([Number(intId)]).subscribe((resp) => {
        this.intervention = this.service.getById(Number(intId));
        this.loaderService.load(false);
        this.updateForm();
      });
      this.subManager.add(adminSub);
    }

  }

  private updateForm() {
    this.adminFormGroup.get('name').setValue(this.intervention.name);
    this.adminFormGroup.get('idcard').setValue(this.intervention.idcard);
    const type = this.typeList.find(ref => ref.value === this.intervention.type);
    this.adminFormGroup.get('type').setValue(type);
    this.adminFormGroup.get('title').setValue(this.intervention.title);
    this.adminFormGroup.get('description').setValue(this.intervention.description);
    this.adminFormGroup.get('result').setValue(this.intervention.result);
    this.adminFormGroup.get('imageLink').setValue(this.intervention.imageLink);
    this.adminFormGroup.get('location').setValue(this.intervention.location);


  }

  public navigateToParent() {
    this.router.navigate(['../../'], { relativeTo: this.route });
  }

  ensureHttps(url) {
    if (!url.startsWith('https://')) {
      return 'https://' + url;
    }
    return url;
  }

  permissionChanged() {
    if (this.adminFormGroup.get('permission').value.value > 7) {
      this.isAdmin = true;
    } else {
      this.isAdmin = false;
    }
  }
  isImage(url) {
    return /\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(url);
  }

  onSave() {
    let job = null;
    if (this.isAdmin) {
      job = 'ALL'
    }
    const request: ModifyInterventionRequest = {
      intervention: {
        id: this.intervention.id,
        idcard: this.adminFormGroup.get('idcard').value,
        name: this.adminFormGroup.get('name').value,
        job: this.profileService.getJob(),
        modifiedBy: this.profileService.getUsername(),
        type: this.adminFormGroup.get('type').value.value,
        location: this.adminFormGroup.get('location').value ? this.adminFormGroup.get('location').value : undefined,
        title: this.adminFormGroup.get('title').value ? this.adminFormGroup.get('title').value : undefined,
        description: this.adminFormGroup.get('description').value ? this.adminFormGroup.get('description').value : undefined,
        result: this.adminFormGroup.get('result').value,
        imageLink: this.adminFormGroup.get('imageLink').value ? this.adminFormGroup.get('imageLink').value : undefined

      }
    };
    this.loaderService.load(true);
    const createSub = this.service.modify(request).subscribe((response) => {
      if (response.rc === 0) {
        this.notify.successMessage('Sikeresen módosítva');
        this.navigateToParent();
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