import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BaseField } from '../base-field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-select-box',
  templateUrl: './ct-select-box.component.html',
  styleUrls: ['./ct-select-box.component.scss']
})
export class CtSelectBoxComponent extends BaseField {


  @Input() name = 'label.name';
  @Input() icon;
  @Output() changeFunction = new EventEmitter<any>();
  @Input() list;
  @Input() element;
  @Output() clearFunction = new EventEmitter<void>();
  @Input() minLength;
  @Input() maxLength;
  @Input() customErrorText;
  @Input() customErrorPattern;

  constructor(
  ) {
    super();
  }

  init() {
  }

  onSelectChange($event) {
    this.changeFunction.emit($event);
  }

  onClear() {
    this.control.reset();
    this.clearFunction.emit();
  }
}
