import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { CreateComponent } from './create/create.component';
import { ModifyComponent } from './modify/modify.component';


const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'list/:id', component: ListComponent },
  { path: 'create', component: CreateComponent },
  { path: 'id:/create', component: CreateComponent },
  { path: ':id/modify', component: ModifyComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrainersRoutingModule { }
