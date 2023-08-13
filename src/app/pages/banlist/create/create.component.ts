import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { debounceTime, distinctUntilChanged, switchMap, map } from 'rxjs/operators';
import { BaseResponse } from 'src/app/shared/common/base';
import { BaseComponent } from 'src/app/shared/common/base-component';
import { CreateAdminRequest, CreateBanListRequest } from 'src/app/shared/openapi';
import { AdminService } from 'src/app/shared/service/admin/admin.service';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { BanListService } from 'src/app/shared/service/banlist/banlist.service';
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
  banListFormGroup = new FormGroup({
    license: new FormControl(null, [Validators.required]),
    reason: new FormControl(null, [Validators.required]),
  });

  sources: string[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: BanListService,
    private translate: TranslateService,
    private notify: NotificationService,
    private dialog: MatDialog,
    private loaderService: LoaderService,
    private profileSevice: AdminProfileService
  ) {
    super();
  }


  ngOnInit() {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.banlist', path: '/banlist', translate: true },
      { name: 'banlist.create', path: '/banlist/create', translate: true },

    ];
  }

  public navigateToParent() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }


  onSave() {
    const request: CreateBanListRequest = {
      ban: {
        id: this.banListFormGroup.get('license').value,
        reason: this.banListFormGroup.get('reason').value + ' ('+ this.profileSevice.getUsername() + ')',
      }

    };
    this.loaderService.load(true);
    const createSub = this.service.create(request).subscribe((response: BaseResponse) => {
      if (response.rc === 0) {
        this.notify.successMessage('notification.banlist.create.success');
        this.banListFormGroup.reset();
        this.navigateToParent();
        this.loaderService.load(false);
      } else {
        this.notify.errorMessageWithRc('notification.banlist.create.error', response.rc);
        this.loaderService.load(false);
      }
    }, () => {
      this.notify.errorMessageWithRc('notification.banlist.create.error', 1);
      this.loaderService.load(false);
    });
    this.subManager.add(createSub);
  }
  
}