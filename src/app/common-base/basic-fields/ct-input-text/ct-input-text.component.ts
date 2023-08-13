import { Component, Input } from '@angular/core';
import { BaseField } from '../base-field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-input-text',
  templateUrl: './ct-input-text.component.html',
  styleUrls: ['./ct-input-text.component.scss']
})
export class CtInputTextComponent extends BaseField {

  @Input() name = 'label.name';
  @Input() minLength: number;
  @Input() maxLength: number;
  @Input() customErrorText;
  @Input() customErrorPattern;
  @Input() icon;
  @Input() prefix = true;

  constructor() {
    super();
  }

  init() {
  }

}
