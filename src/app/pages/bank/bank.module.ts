import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { BankRoutingModule } from './bank-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';



@NgModule({
  declarations: [
    ListComponent
  ],
  imports: [
    SharedModule,
    BankRoutingModule,
    CommonBaseModule,
    MatNativeDateModule,
        MatDatepickerModule
  ]
})
export class BankModule { }
