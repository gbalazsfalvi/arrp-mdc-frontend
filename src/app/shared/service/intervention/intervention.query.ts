import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { InterventionState, InterventionStore } from './intervention.store';

@Injectable({ providedIn: 'root' })
export class InterventionQuery extends QueryEntity<InterventionState> {

  constructor(protected store: InterventionStore) {
    super(store);
  }

}
