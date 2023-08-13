import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-change-plate',
  templateUrl: './change-plate.component.html',
  styleUrls: ['./change-plate.component.scss']
})
export class ChangePlateComponent implements OnInit {
  unbanTitle = 'Change plate';
  plateFormGroup = new FormGroup({
    plate: new FormControl(null, [Validators.required]),
  });
  constructor(
    @Inject(MAT_DIALOG_DATA) public data
  ) {
  }

  ngOnInit(): void {
    
    this.plateFormGroup.get('plate').setValue(this.data.id);
    
  }
}
