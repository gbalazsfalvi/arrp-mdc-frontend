import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CarsRoutingModule } from '../cars/cars-routing.module';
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
