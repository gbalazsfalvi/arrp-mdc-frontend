import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { JobRoutingModule } from './job-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ModifyComponent } from './modify/modify.component';
import { DetailsComponent } from './details/details.component';
import { GradeListComponent } from './grade-list/grade-list.component';
import { UserListComponent } from './user-list/user-list.component';
import { EditSalaryComponent } from './grade-list/edit-salary/edit-salary.component';



@NgModule({
  declarations: [
    ListComponent,
    ModifyComponent,
    DetailsComponent,
    GradeListComponent,
    UserListComponent,
    EditSalaryComponent
  ],
  imports: [
    SharedModule,
    JobRoutingModule,
    CommonBaseModule,
  ]
})
export class JobModule { }
