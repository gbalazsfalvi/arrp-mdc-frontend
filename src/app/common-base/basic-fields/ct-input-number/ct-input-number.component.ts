import { Component, Input, Output, EventEmitter } from '@angular/core';
import { BaseField } from '../base-field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-input-number',
  templateUrl: './ct-input-number.component.html',
  styleUrls: ['./ct-input-number.component.scss']
})
export class CtInputNumberComponent extends BaseField {

  @Input() name = 'label.name';
  @Input() minLength: number;
  @Input() maxLength: number;
  @Input() new: string;
  @Input() original: string;
  @Input() total: string;
  @Output() changeFunction = new EventEmitter<any>();



  constructor() {
    super();
  }

  onSelectChange($event) {
    this.changeFunction.emit($event);
  }
  init() {
  }

}
