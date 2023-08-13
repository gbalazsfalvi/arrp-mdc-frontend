import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { AuthComponent } from './auth/auth.component';
import { SharedModule } from '../shared/shared.module';
import { AuthRoutingModule } from './auth-routing.module';
import { TextMaskModule } from 'angular2-text-mask';
import { VerifyComponent } from './verify/verify.component';
import { ChangePasswordComponent } from './change-password/change-password.component';



@NgModule({
  declarations: [
    LoginComponent,
    AuthComponent,
    VerifyComponent,
    ChangePasswordComponent
  ],
  imports: [
    SharedModule,
    TextMaskModule,
    AuthRoutingModule
  ]
})
export class AuthModule { }
