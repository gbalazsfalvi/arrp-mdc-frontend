import { NgModule } from '@angular/core';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProjectListComponent } from './project-list/project-list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { EditorModule } from '@tinymce/tinymce-angular';


@NgModule({
  declarations: [
    HomeComponent,
    ProjectListComponent,
  ],
  imports: [
    HomeRoutingModule,
    SharedModule,
    CommonBaseModule,
    EditorModule
  ]
})
export class HomeModule { }
