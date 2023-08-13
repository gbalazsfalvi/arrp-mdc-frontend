import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateComponent } from './create/create.component';
import { CreateGuard } from './create/create.guard';
import { ListComponent } from './list/list.component';
import { ModifyComponent } from './modify/modify.component';
import { ModifyGuard } from './modify/modify.guard';

const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'create', component: CreateComponent, canActivate: [CreateGuard] },
  { path: ':id/modify', component: ModifyComponent, canActivate: [ModifyGuard] }];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
