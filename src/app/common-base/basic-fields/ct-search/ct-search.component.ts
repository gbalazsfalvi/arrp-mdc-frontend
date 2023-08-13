import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { BaseField } from '../base-field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-search',
  templateUrl: './ct-search.component.html',
  styleUrls: ['./ct-search.component.scss']
})
export class CtSearchComponent extends BaseField {

  @Input() placeholder: string;
  @Input() classParam: string;

  @Output() keyupFunction = new EventEmitter<any>();

  constructor() {
    super();
  }

  init() {
  }
  onClear() {
    this.control.setValue(null);
  }

}
