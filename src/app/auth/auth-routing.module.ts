import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { LoginComponent } from './login/login.component';
import { PasswordChangeAuthGuard } from './password-change-auth.guard';
import { VerifyComponent } from './verify/verify.component';


const routes: Routes = [
  {
    path: '', component: AuthComponent, children: [
      { path: '', component: LoginComponent },
      { path: 'verify', component: VerifyComponent },
      { path: 'change-password', component: ChangePasswordComponent, canActivate: [PasswordChangeAuthGuard] }
    ]

  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
