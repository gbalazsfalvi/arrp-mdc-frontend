import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { RichTextEditorModule } from '@syncfusion/ej2-angular-richtexteditor';
import { EditorModule } from '@tinymce/tinymce-angular';
import { NgxEditorModule } from 'ngx-editor';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FilesRoutingModule } from '../files/files-routing.module';
import { TrainersRoutingModule } from './trainers-routing.module';
import { ShowFilesComponent } from './show-files/show-files.component';
import { CreateComponent } from './create/create.component';
import { ModifyComponent } from './modify/modify.component';



@NgModule({
  declarations: [
    ListComponent,
    ShowFilesComponent,
    CreateComponent,
    ModifyComponent
  ],
  imports: [
    SharedModule,
    TrainersRoutingModule,
    CommonBaseModule,
    EditorModule,
    RichTextEditorModule,
    NgxEditorModule
  ]
})
export class TrainersModule { }
