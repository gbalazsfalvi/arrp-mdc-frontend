import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/shared/shared.module';
import { CtAutocompleteComponent } from './basic-fields/ct-autocomplete/ct-autocomplete.component';
import { CtDateComponent } from './basic-fields/ct-date/ct-date.component';
import { CtDisplayDateComponent } from './basic-fields/ct-display-date/ct-display-date.component';
import { CtInputNumberComponent } from './basic-fields/ct-input-number/ct-input-number.component';
import { CtInputTextComponent } from './basic-fields/ct-input-text/ct-input-text.component';
import { CtInputTextareaComponent } from './basic-fields/ct-input-textarea/ct-input-textarea.component';
import { CtSearchComponent } from './basic-fields/ct-search/ct-search.component';
import { CtSelectBoxComponent } from './basic-fields/ct-select-box/ct-select-box.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { ConfirmDeleteComponent } from './confirm-delete/confirm-delete.component';
import { CtBasePageComponent } from './ct-base-page/ct-base-page.component';
import { CtPageContentDirective } from './ct-base-page/ct-page-content.directive';
import { CtPageFooterDirective } from './ct-base-page/ct-page-footer.directive';
import { CtPageHeaderDirective } from './ct-base-page/ct-page-header.directive';
import { ConfirmUnsavedModalComponent } from './confirm-unsaved-modal/confirm-unsaved-modal.component';
import { HorizontalDateLabelComponent } from './horizontal-date-label/horizontal-date-label.component';
import { HorizontalLabelDetailComponent } from './horizontal-label-detail/horizontal-label-detail.component';
import { getSaver, SAVER } from '../shared/common/download/saver.provider';
import { DownloadStatusDialogComponent } from './download-status-dialog/download-status-dialog.component';
import { UploadStatusDialogComponent } from './upload-status-dialog/upload-status-dialog.component';
import { LanguageSelectComponent } from './basic-fields/language-select/language-select.component';
import { DisplayNameComponent } from './display-name/display-name.component';
import { BaseScrollListComponent } from './base-scroll-list/base-scroll-list.component';
import { BasePicklistComponent } from './base-picklist/base-picklist.component';


@NgModule({
  declarations: [
    ConfirmDeleteComponent,
    BreadcrumbComponent,
    CtBasePageComponent,
    CtPageHeaderDirective,
    CtPageContentDirective,
    CtPageFooterDirective,
    CtInputTextComponent,
    CtSelectBoxComponent,
    CtAutocompleteComponent,
    CtDateComponent,
    CtInputNumberComponent,
    CtInputTextareaComponent,
    CtSearchComponent,
    CtDisplayDateComponent,
    ConfirmUnsavedModalComponent,
    HorizontalDateLabelComponent,
    HorizontalLabelDetailComponent,
    DownloadStatusDialogComponent,
    UploadStatusDialogComponent,
    LanguageSelectComponent,
    DisplayNameComponent,
    BaseScrollListComponent,
    BasePicklistComponent,
  ],
  imports: [
    SharedModule,
    RouterModule
  ],
  exports: [
    ConfirmDeleteComponent,
    BreadcrumbComponent,
    CtBasePageComponent,
    CtPageHeaderDirective,
    CtPageContentDirective,
    CtPageFooterDirective,
    CtInputTextComponent,
    CtSelectBoxComponent,
    CtAutocompleteComponent,
    CtDateComponent,
    CtInputNumberComponent,
    CtInputTextareaComponent,
    CtSearchComponent,
    CtDisplayDateComponent,
    ConfirmUnsavedModalComponent,
    HorizontalDateLabelComponent,
    HorizontalLabelDetailComponent,
    DownloadStatusDialogComponent,
    LanguageSelectComponent,
    DisplayNameComponent,
    BaseScrollListComponent,
    BasePicklistComponent,
  ],
  providers: [
    { provide: SAVER, useFactory: getSaver }
  ]
})
export class CommonBaseModule { }
