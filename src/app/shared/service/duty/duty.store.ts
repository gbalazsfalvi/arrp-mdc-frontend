import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Duty } from './duty.model';

export interface DutyState extends EntityState<Duty> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'duty' })
export class DutyStore extends EntityStore<DutyState> {

  constructor() {
    super();
  }

}
