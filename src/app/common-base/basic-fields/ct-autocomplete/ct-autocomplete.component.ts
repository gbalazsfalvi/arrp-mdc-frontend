import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { BaseField } from '../base-field';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { removeDiacritics } from 'src/app/shared/common/remove-diacrictis';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-autocomplete',
  templateUrl: './ct-autocomplete.component.html',
  styleUrls: ['./ct-autocomplete.component.scss']
})
export class CtAutocompleteComponent extends BaseField implements OnChanges {
  @ViewChild(MatAutocompleteTrigger) trigger: MatAutocompleteTrigger;
  @Input() name = 'Name';
  @Input() list: any[] = [];
  @Input() icon;
  @Input() prefix = true;
  @Output() clearFunction = new EventEmitter<void>();
  @Output() selectedFunction = new EventEmitter<any>();
  filteredList: Observable<any[]>;

  constructor() {
    super();
  }


  init() {
    this.initFilter();
  }

  onFocus() {
    this.trigger._onChange('');
    this.trigger.openPanel();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.list = changes.list.currentValue ? changes.list.currentValue : [];
    this.initFilter();
  }

  initFilter() {
    this.filteredList = this.control.valueChanges.pipe(
      startWith(''),
      map(value => {
        return this._filterUserLicense(value);
      })
    );
  }

  displayName(data): string {
    if (!data) { return ''; }
    return data.name;
  }

  onClear() {
    this.control.reset();
    this.initFilter();
    this.clearFunction.emit();
  }

  onSelected(event: MatAutocompleteSelectedEvent) {
    this.control.setValue(event.option.value);
    this.selectedFunction.emit(event.option.value);
  }

  private _filterUserLicense(value): any[] {
    let filteredValue = '';
    if (value) {
      filteredValue = value;
    }
    return this.list.filter(item => {
      const name = item ? item.name : '';
      return typeof value === 'string' &&
        removeDiacritics(name).toLowerCase().includes(removeDiacritics(filteredValue.toLowerCase()));
    });
  }
}
