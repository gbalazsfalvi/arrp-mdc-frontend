import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateBanListRequest, CreateDutyRequest } from 'src/app/shared/openapi';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { BanListService } from 'src/app/shared/service/banlist/banlist.service';
import { DutyService } from 'src/app/shared/service/duty/duty.service';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent extends BaseComponent implements OnInit {
  showCodeVersion = false;
  banListFormGroup = new FormGroup({
    name: new FormControl(null, [Validators.required]),
    count: new FormControl(null, [Validators.required]),
    dateForm: new FormControl(new Date(), [Validators.required]),

  });

  sources: string[] = [];
  statData;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: DutyService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private profileSevice: AdminProfileService
  ) {
    super();
  }
  adminList = [];
  adminForm: FormControl = new FormControl();


  ngOnInit() {

    this.service.getallDuty({ secCode: 1234 }).subscribe(a => {
      this.statData = a.data;
      this.statData.sort((a, b) => {
        return <any>new Date(b.date) - <any>new Date(a.date);
      });
      const tempIds = []

      this.statData.forEach(element => {
        if (!tempIds.includes(element.identifier)) {
          tempIds.push(element.identifier)
          this.adminList.push({ value: element.identifier, name: element.name });
          this.adminForm.setValue(this.adminList[0]);
        }
      });

    });
  }

  public navigateToParent() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }


  onSave() {

    const request: CreateDutyRequest = {
      duty: {
        identifier: this.banListFormGroup.get('name').value.value,
        name:  this.banListFormGroup.get('name').value.name,
        minutes: this.banListFormGroup.get('count').value,
        savedate: this.banListFormGroup.get('dateForm').value,
      }

    };
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response: BaseResponse) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.duty.create.success');
        this.banListFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('notification.duty.create.error', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('notification.duty.create.error', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }
  
}