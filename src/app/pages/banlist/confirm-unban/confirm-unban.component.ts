import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-unban',
  templateUrl: './confirm-unban.component.html',
  styleUrls: ['./confirm-unban.component.scss']
})
export class ConfirmUnbanComponent implements OnInit {
  unbanTitle = 'Unban';
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string
  ) {
  }

  ngOnInit(): void {
    this.unbanTitle = this.data;
  }
}
