import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { BanList } from './banlist.model';

export interface BanListState extends EntityState<BanList> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'banlist' })
export class BanListStore extends EntityStore<BanListState> {

  constructor() {
    super();
  }

}
