import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageCarsSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Car } from 'src/app/shared/service/cars/cars.model';
import { CarService } from 'src/app/shared/service/cars/cars.service';
import { CarsState } from 'src/app/shared/service/cars/cars.store';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { NotificationService } from 'src/app/shared/service/notification.service';
import { ChangePlateComponent } from '../change-plate/change-plate.component';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Car, CarsState, PageCarsSearch> {

  ownerForm: FormControl = new FormControl();
  plateForm: FormControl = new FormControl();
  firstNameForm: FormControl = new FormControl();
  lastNameForm: FormControl = new FormControl();
  fixedId = null;
  constructor(
    private service: CarService,
    private dialog: MatDialog,
    private router: Router,

    private notify: NotificationService,
    private loaderService: LoaderService,
    private route: ActivatedRoute,
    public profileService: AdminProfileService,
    private translate: TranslateService) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'owner', 'firstName', 'lastName', 'plate', 'carname', 'job'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.cars', path: '/cars', translate: true }
    ];
    this.sort.active = 'plate';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
    const fixedId = this.route.snapshot.paramMap.get('id');
    if (fixedId) {
      this.ownerForm.setValue(fixedId);
    }
  }
  searchParams(): PageCarsSearch {

    return {
      owner: this.ownerForm.value ? this.ownerForm.value : null,
      plate: this.plateForm.value ? this.plateForm.value : null,
      firstName: this.firstNameForm.value ? this.firstNameForm.value : null,
      lastName: this.lastNameForm.value ? this.lastNameForm.value : null,

    };
  }

  initFilter(): void {
    this.searchControlInit(this.ownerForm);
    this.searchControlInit(this.plateForm);
    this.searchControlInit(this.lastNameForm);
    this.searchControlInit(this.firstNameForm);

  }
  filterValueChange($event) {
    this.loadDataSource();
  }

  disableInRowIfLoggedAdmin(admin: Admin) {

    return this.profileService.getAdminId() === admin.id;
  }
  onRowClicked(row) {
    if (!this.disableInRowIfLoggedAdmin(row)) {
      super.onRowClicked(row);
    }
  }

  onDelete() {
    this.deleteCars(this.getSelected());
  }
  onDeleteRow(row: Car) {
    this.deleteCars([row]);
  }
  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }
  deleteCars(cars: Car[]) {
    const deleteTitle = this.translate.instant('car.delete.title');
    const dialogRef = this.dialog.open(ConfirmDeleteComponent, {
      width: '500px',
      height: '200px',
      disableClose: true,
      data: deleteTitle
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loaderService.load(true);
        const ids = cars.map(a => a.id);

        const deleteParSub = this.service.delete({ ids }).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.car.delete.success');

          } else {
            this.notify.errorMessage('notification.car.delete.error');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.admin.delete.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }

  changePlate(row: Car) {
    const dialogRef = this.dialog.open(ChangePlateComponent, {
      width: '500px',
      disableClose: true,
      data: row
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {

        const deleteParSub = this.service.editPlate(
          { plate: row.id, newPlate: result }
        ).subscribe((response) => {
          this.loaderService.load(false);

          if (response.rc === 0) {
            this.notify.successMessage('notification.edit.plate.success');

          } else {
            this.notify.errorMessage('notification.edit.plate.error');

          }

          this.loadDataSource();
          this.clearSelection();
        }, () => this.loaderService.load(false));
        this.subManager.add(deleteParSub);
      }
    }, () => {
      this.loaderService.load(false);
      this.notify.errorMessage('notification.edit.plate.error');
    }, () => this.loaderService.load(false));
    this.subManager.add(dialogSub);
  }


}
