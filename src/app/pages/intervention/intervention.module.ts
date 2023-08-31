import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { AdminRoutingModule } from '../admin/admin-routing.module';
import { InterventionRoutingModule } from './intervention-routing.module';
import { CreateComponent } from './create/create.component';
import { ModifyComponent } from './modify/modify.component';
import { ShowInterventionComponent } from './show-intervention/show-intervention.component';



@NgModule({
  declarations: [
    ListComponent,
    CreateComponent,
    ModifyComponent,
    ShowInterventionComponent
  ],
  imports: [
    SharedModule,
    InterventionRoutingModule,
    CommonBaseModule,
  ]
})
export class InterventionModule { }
