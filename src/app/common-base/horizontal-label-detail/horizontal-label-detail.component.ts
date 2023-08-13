import { Component, OnInit, Input } from '@angular/core';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'h-label-detail',
  templateUrl: './horizontal-label-detail.component.html',
  styleUrls: ['./horizontal-label-detail.component.scss']
})
export class HorizontalLabelDetailComponent implements OnInit {

  @Input() translateTitle;
  @Input() value;
  constructor() { }

  ngOnInit(): void {
  }

}
