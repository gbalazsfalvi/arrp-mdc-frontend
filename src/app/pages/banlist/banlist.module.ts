import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { BanListRoutingModule } from './banlist-routing.module';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CreateComponent } from './create/create.component';
import { ConfirmUnbanComponent } from './confirm-unban/confirm-unban.component';



@NgModule({
  declarations: [
    ListComponent,
    CreateComponent,
    ConfirmUnbanComponent
  ],
  imports: [
    SharedModule,
    BanListRoutingModule,
    CommonBaseModule,
  ]
})
export class BanlistModule { }
