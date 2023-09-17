import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Validators } from 'ngx-editor';

@Component({
  selector: 'app-change-secret-code',
  templateUrl: './change-secret-code.component.html',
  styleUrls: ['./change-secret-code.component.scss']
})
export class ChangeSecretCodeComponent implements OnInit {


  adminFormGroup = new FormGroup({
    code: new FormControl(null),
    newCode: new FormControl(null, [Validators.required()]),
  });
  constructor() { }

  ngOnInit(): void {
  }

}