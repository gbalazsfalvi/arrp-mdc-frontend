import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { BanListState, BanListStore } from './banlist.store';

@Injectable({ providedIn: 'root' })
export class BanListQuery extends QueryEntity<BanListState> {

  constructor(protected store: BanListStore) {
    super(store);
  }

}
