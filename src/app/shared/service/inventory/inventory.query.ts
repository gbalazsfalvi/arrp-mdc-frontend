import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { InventoryState, InventoryStore } from './inventory.store';

@Injectable({ providedIn: 'root' })
export class InventoryQuery extends QueryEntity<InventoryState> {

  constructor(protected store: InventoryStore) {
    super(store);
  }

}
