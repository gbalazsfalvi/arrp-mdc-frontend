import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ListComponent } from './list/list.component';
import { DutyRoutingModule } from './duty-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ListAllComponent } from './list-all/list-all.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { StatAllComponent } from './stat-all/stat-all.component';
import { ViewExtendedStatComponent } from './view-extended-stat/view-extended-stat.component';
import { CreateComponent } from './create/create.component';



@NgModule({
  declarations: [
    ListComponent,
    ListAllComponent,
    StatisticsComponent,
    StatAllComponent,
    ViewExtendedStatComponent,
    CreateComponent
  ],
  imports: [
    SharedModule,
    DutyRoutingModule,
    CommonBaseModule,
    NgxChartsModule
  ],
  providers:[
    DatePipe
  ]
})
export class DutyModule { }
