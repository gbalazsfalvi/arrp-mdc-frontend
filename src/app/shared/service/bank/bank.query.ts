import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { BankState, BankStore } from './bank.store';

@Injectable({ providedIn: 'root' })
export class BankQuery extends QueryEntity<BankState> {

  constructor(protected store: BankStore) {
    super(store);
  }

}
