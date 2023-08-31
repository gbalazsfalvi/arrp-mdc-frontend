import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Intervention } from './intervention.model';

export interface InterventionState extends EntityState<Intervention> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'intervention' })
export class InterventionStore extends EntityStore<InterventionState> {

  constructor() {
    super();
  }

}
