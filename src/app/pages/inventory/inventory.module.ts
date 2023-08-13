import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { InventoryRoutingModule } from './inventory-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ListbaseComponent } from './listbase/listbase.component';
import { ListTrunksComponent } from './list-trunks/list-trunks.component';
import { ListMotelComponent } from './list-motel/list-motel.component';
import { ViewInvComponent } from './view-inv/view-inv.component';



@NgModule({
  declarations: [
    ListComponent,
    ListbaseComponent,
    ListTrunksComponent,
    ListMotelComponent,
    ViewInvComponent
  ],
  imports: [
    SharedModule,
    InventoryRoutingModule,
    CommonBaseModule,
  ]
})
export class InventoryModule { }
