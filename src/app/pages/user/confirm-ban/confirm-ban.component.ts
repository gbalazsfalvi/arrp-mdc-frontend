import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-ban',
  templateUrl: './confirm-ban.component.html',
  styleUrls: ['./confirm-ban.component.scss']
})
export class ConfirmBanComponent implements OnInit {
  unbanTitle = 'Ban';
  banListFormGroup = new FormGroup({
    license: new FormControl(null, [Validators.required]),
    reason: new FormControl(null, [Validators.required]),
  });
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string
  ) {
  }

  ngOnInit(): void {
    this.banListFormGroup.get('license').setValue(this.data);
  }
}
