import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Trainers } from './trainers.model';

export interface TrainersState extends EntityState<Trainers> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'Trainers' })
export class TrainersStore extends EntityStore<TrainersState> {

  constructor() {
    super();
  }

}
