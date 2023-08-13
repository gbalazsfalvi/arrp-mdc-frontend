import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BaseField } from '../base-field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-date',
  templateUrl: './ct-date.component.html',
  styleUrls: ['./ct-date.component.scss']
})
export class CtDateComponent extends BaseField {

  @Input() name = '';
  @Input() min: Date;
  @Input() max: Date;
  @Input() icon;
  @Output() changeFunction = new EventEmitter<any>();


  constructor(
  ) {
    super();
  }

  init() {
  }
  onSelectChange($event) {
    this.changeFunction.emit($event);
  }

}
