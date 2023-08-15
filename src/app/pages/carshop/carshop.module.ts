import { NgModule } from '@angular/core';
import { ListComponent } from './list/list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CarShopRoutingModule } from './carshop-routing.module';



@NgModule({
  declarations: [
    ListComponent
  ],
  imports: [
    SharedModule,
    CarShopRoutingModule,
    CommonBaseModule,
  ]
})
export class CarshopModule { }
