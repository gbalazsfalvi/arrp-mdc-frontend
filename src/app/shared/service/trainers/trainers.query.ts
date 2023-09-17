import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { TrainersState, TrainersStore } from './trainers.store';

@Injectable({ providedIn: 'root' })
export class TrainersQuery extends QueryEntity<TrainersState> {

  constructor(protected store: TrainersStore) {
    super(store);
  }

}
