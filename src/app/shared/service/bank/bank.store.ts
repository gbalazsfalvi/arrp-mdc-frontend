import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Bank } from './bank.model';

export interface BankState extends EntityState<Bank> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'Bank' })
export class BankStore extends EntityStore<BankState> {

  constructor() {
    super();
  }

}
