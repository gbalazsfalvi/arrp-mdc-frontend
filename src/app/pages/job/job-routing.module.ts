import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModifyGuard } from '../admin/modify/modify.guard';
import { ModifyUserGuard } from '../user/modify/modify-user.guard';
import { DetailsComponent } from './details/details.component';
import { ListComponent } from './list/list.component';
import { ModifyComponent } from './modify/modify.component';

const routes: Routes = [
  { path: '', component: ListComponent },
  { path: ':id/modify', component: ModifyComponent, canActivate: [ModifyUserGuard] },
  { path: ':id/details', component: DetailsComponent }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JobRoutingModule { }
