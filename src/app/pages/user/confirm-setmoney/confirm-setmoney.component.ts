import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-setmoney',
  templateUrl: './confirm-setmoney.component.html',
  styleUrls: ['./confirm-setmoney.component.scss']
})
export class ConfirmSetmoneyComponent implements OnInit {
  unbanTitle = 'Pénz nullázás';
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string
  ) {
  }

  ngOnInit(): void {
  }
}
