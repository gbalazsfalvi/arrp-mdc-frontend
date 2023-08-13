import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseList } from 'src/app/shared/common/datasource-template/base-list';
import { PageBankSearch, PageJobsSearch } from 'src/app/shared/openapi';
import { Admin } from 'src/app/shared/service/admin/admin.model';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';
import { Bank } from 'src/app/shared/service/bank/bank.model';
import { BankService } from 'src/app/shared/service/bank/bank.service';
import { BankState } from 'src/app/shared/service/bank/bank.store';
import { Job } from 'src/app/shared/service/jobs/jobs.model';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent extends BaseList<Bank, BankState, PageBankSearch> {

  senderIdForm:  FormControl = new FormControl();
  senderNameForm: FormControl = new FormControl();
  receiverIdForm: FormControl = new FormControl();
  receiverNameForm: FormControl = new FormControl();
  typeForm: FormControl = new FormControl();
  minValueForm: FormControl = new FormControl();
  dateFromForm: FormControl = new FormControl();
  dateToForm: FormControl = new FormControl();
  typeList = [
    { name: 'Utalás', value: 'transfer' },
    { name: 'Berakás', value: 'deposit'},
    { name: 'Kivétel', value: 'withdraw'},
  ];

  constructor(
    private service: BankService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    public profileService: AdminProfileService) {
    super(service, router);
  }
  
  initColumns(): string[] {
    return ['select', 'id', 'receiverId','receiverName','senderId','senderName','date','value','type'];
  }

  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
  }
  
  initDataSource(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.bank', path: '/bank', translate: true }
    ];
    this.sort.active = 'id';
    this.sort.direction = 'desc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;

    // this.onLangChange();
    this.loadDataSource();
  }

  searchParams(): PageBankSearch {
   
    return {
      senderId: this.senderIdForm.value ? this.senderIdForm.value : null,
      senderName: this.senderNameForm.value ? this.senderNameForm.value : null,
      receiverId: this.receiverIdForm.value ? this.receiverIdForm.value : null,
      receiverName: this.receiverNameForm.value ? this.receiverNameForm.value : null,
      type: this.typeForm.value ? this.typeForm.value.value : null,
      minValue: this.minValueForm.value ? this.minValueForm.value : null,
      dateFrom: this.dateFromForm.value ? this.dateFromForm.value : null,
      dateTo: this.dateToForm.value ? this.dateToForm.value : null,
    };
  }

  initFilter(): void {
    this.searchControlInit(this.senderIdForm);
    this.searchControlInit(this.senderNameForm);
    this.searchControlInit(this.receiverIdForm);
    this.searchControlInit(this.receiverNameForm);
    this.searchControlInit(this.typeForm);
    this.searchControlInit(this.minValueForm);
    this.searchControlInit(this.dateFromForm);
    this.searchControlInit(this.dateToForm);

  }
  filterValueChange($event) {
    this.loadDataSource();
  }


}
