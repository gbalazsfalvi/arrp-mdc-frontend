import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { CarsRoutingModule } from './cars-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChangePlateComponent } from './change-plate/change-plate.component';



@NgModule({
  declarations: [
    ListComponent,
    ChangePlateComponent
  ],
  imports: [
    SharedModule,
    CarsRoutingModule,
    CommonBaseModule,
  ]
})
export class CarsModule { }
