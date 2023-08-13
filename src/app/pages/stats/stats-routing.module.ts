import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StatBaseComponent } from './stat-base/stat-base.component';

const routes: Routes = [
  { path: '', component: StatBaseComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JobRoutingModule { }
