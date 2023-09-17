import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Validators } from 'ngx-editor';

@Component({
  selector: 'app-add-code-modal',
  templateUrl: './add-code-modal.component.html',
  styleUrls: ['./add-code-modal.component.scss']
})
export class AddCodeModalComponent implements OnInit {


  adminFormGroup = new FormGroup({
    code: new FormControl(null, [Validators.required()]),


  });
  constructor() { }

  ngOnInit(): void {
  }

}