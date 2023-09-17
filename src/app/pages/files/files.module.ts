import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { InterventionRoutingModule } from '../intervention/intervention-routing.module';
import { FilesRoutingModule } from './files-routing.module';
import { CreateComponent } from './create/create.component';
import { RichTextEditorModule } from '@syncfusion/ej2-angular-richtexteditor';
import { EditorModule } from '@tinymce/tinymce-angular';
import { NgxEditorModule } from 'ngx-editor';
import { ModifyComponent } from './modify/modify.component';
import { AddCodeModalComponent } from './add-code-modal/add-code-modal.component';
import { ChangeSecretCodeComponent } from './change-secret-code/change-secret-code.component';
import { ShowFilesComponent } from './show-files/show-files.component';



@NgModule({
  declarations: [
    ListComponent,
    CreateComponent,
    ModifyComponent,
    AddCodeModalComponent,
    ChangeSecretCodeComponent,
    ShowFilesComponent
  ],
  imports: [
    SharedModule,
    FilesRoutingModule,
    CommonBaseModule,
    EditorModule,
    RichTextEditorModule,
    NgxEditorModule
  ]
})
export class FilesModule { }
