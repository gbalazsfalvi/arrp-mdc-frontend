import { Component, Input } from '@angular/core';
import { BaseField } from '../base-field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-input-textarea',
  templateUrl: './ct-input-textarea.component.html',
  styleUrls: ['./ct-input-textarea.component.scss']
})
export class CtInputTextareaComponent extends BaseField {
  @Input() name = '';
  @Input() minLength: number;
  @Input() maxLength: number;
  @Input() customErrorText;
  @Input() customErrorPattern;

  constructor() {
    super();
  }

  init() {}
}
