import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';
import { CreateComponent } from './create/create.component';
import { ModifyComponent } from './modify/modify.component';



@NgModule({
  declarations: [
    ListComponent,
    CreateComponent,
    ModifyComponent
  ],
  imports: [
    SharedModule,
    AdminRoutingModule,
    CommonBaseModule,
  ]
})
export class AdminModule { }
