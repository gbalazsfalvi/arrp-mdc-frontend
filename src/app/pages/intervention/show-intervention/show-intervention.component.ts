import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Intervention } from 'src/app/shared/service/intervention/intervention.model';

@Component({
  selector: 'app-show-intervention',
  templateUrl: './show-intervention.component.html',
  styleUrls: ['./show-intervention.component.scss']
})
export class ShowInterventionComponent implements OnInit {
  unbanTitle = 'Ügylet adatok';

  constructor(
    @Inject(MAT_DIALOG_DATA) public intervention: Intervention
  ) {
  }

  ngOnInit(): void {


  }

  ensureHttps(url) {
    if (!url.startsWith('https://')) {
      return 'https://' + url;
    }
    return url;
  }
}
