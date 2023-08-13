import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { DutyState, DutyStore } from './duty.store';

@Injectable({ providedIn: 'root' })
export class DutyQuery extends QueryEntity<DutyState> {

  constructor(protected store: DutyStore) {
    super(store);
  }

}
