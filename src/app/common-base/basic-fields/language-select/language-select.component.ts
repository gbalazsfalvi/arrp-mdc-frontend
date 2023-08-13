import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { MatAutocompleteSelectedEvent, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';
import { removeDiacritics } from 'src/app/shared/common/remove-diacrictis';
import { LanguageDTO } from 'src/app/shared/openapi';
import { Language } from 'src/app/shared/service/language/language.model';
import { LanguageService } from 'src/app/shared/service/language/language.service';
import { BaseField } from '../base-field';

@Component({
  selector: 'app-language-select',
  templateUrl: './language-select.component.html',
  styleUrls: ['./language-select.component.scss']
})
export class LanguageSelectComponent extends BaseField implements OnChanges {
  @ViewChild(MatAutocompleteTrigger) trigger: MatAutocompleteTrigger;
  @Input() name = 'Name';
  @Input() icon;
  @Input() prefix = true;
  @Output() clearFunction = new EventEmitter<void>();
  @Output() selectedFunction = new EventEmitter<any>();
  filteredList: Observable<LanguageDTO[]>;
  list: LanguageDTO[] = [];

  constructor(
    private languageService: LanguageService
  ) {
    super();
  }


  init() {
    this.languageService.getAll().then(list => {
      this.list = list;
      this.initFilter();
    });
  }

  onFocus() {
    this.trigger._onChange('');
    this.trigger.openPanel();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // this.list = changes.list.currentValue ? changes.list.currentValue : [];
    this.initFilter();
  }

  initFilter() {
    const searchSub = this.control.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(value => {
      return this.filterLanguage(value);
    });
    this.subManager.add(searchSub);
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

  private filterLanguage(value) {
    let filteredValue = '';
    if (value) {
      filteredValue = value;
    }
    const sub = this.languageService.getLanguages().subscribe(langs => {
      this.list = langs.filter(item => {
        const name = item ? item.name : '';
        return typeof value === 'string' &&
          removeDiacritics(name).toLowerCase().includes(removeDiacritics(filteredValue.toLowerCase()));
      });
    });
    this.subManager.add(sub);
  }
}
