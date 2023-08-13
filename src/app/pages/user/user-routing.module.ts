import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModifyGuard } from '../admin/modify/modify.guard';
import { ListComponent } from './list/list.component';
import { ModifyUserGuard } from './modify/modify-user.guard';
import { ModifyComponent } from './modify/modify.component';

const routes: Routes = [
  { path: '', component: ListComponent },
  { path: ':id/modify', component: ModifyComponent, canActivate: [ModifyUserGuard] }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
