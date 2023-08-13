import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AuthGuard } from 'src/app/auth/auth.guard';
import { AdminGuard } from 'src/app/pages/admin/admin.guard';
import { CreateGuard } from 'src/app/pages/admin/create/create.guard';
import { ModifyGuard } from 'src/app/pages/admin/modify/modify.guard';
import { BanListGuard } from 'src/app/pages/banlist/banlist.guard';
import { DutyGuard } from 'src/app/pages/duty/duty.guard';
import { ModifyUserGuard } from 'src/app/pages/user/modify/modify-user.guard';
import { AuthService } from '../service/auth/auth.service';
import { AutoLogoutService } from '../service/auth/auto-logout.service';
import { OtpService } from '../service/auth/otp/otp.service';




@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    AuthService, OtpService, AuthGuard,
    AutoLogoutService,
    AdminGuard,CreateGuard, ModifyGuard, ModifyUserGuard, BanListGuard, DutyGuard
  ]
})
export class DomainModule { }
