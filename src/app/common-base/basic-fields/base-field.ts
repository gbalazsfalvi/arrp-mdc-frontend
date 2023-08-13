import { Input, OnInit, Directive } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BaseComponent } from 'src/app/shared/common/base-component';
@Directive()
// tslint:disable-next-line:directive-class-suffix
export abstract class BaseField extends BaseComponent implements OnInit {
  @Input() public isRequired = false;
  @Input() public control: FormControl;
  @Input() public editable = true;

  abstract init();
  constructor(
  ) {
    super();
  }

  public ngOnInit(): void {
    const { validator } = this.control;
    if (validator && !this.isRequired) {
      const validation = validator(new FormControl());
      this.isRequired = validation ? validation.required : false;
    }
    this.init();
  }
}
