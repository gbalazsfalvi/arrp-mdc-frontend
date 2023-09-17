import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Editor, Validators } from 'ngx-editor';
import { Files } from 'src/app/shared/service/files/files.model';
import { Intervention } from 'src/app/shared/service/intervention/intervention.model';

@Component({
  selector: 'app-show-files',
  templateUrl: './show-files.component.html',
  styleUrls: ['./show-files.component.scss']
})
export class ShowFilesComponent implements OnInit {
  unbanTitle = 'Ügylet adatok';
  editor: Editor;
  htmlContent =
    "<p>xxx</p>";
  form = new FormGroup({
    editorContent: new FormControl(this.file.description, Validators.required())
  });
  constructor(
    @Inject(MAT_DIALOG_DATA) public file: Files
  ) {
  }

  ngOnInit(): void {
    this.editor = new Editor();
  }
}
