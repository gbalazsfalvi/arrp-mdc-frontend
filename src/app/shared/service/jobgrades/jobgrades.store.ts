import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { JobGrade } from './jobgrades.model';

export interface JobGradesState extends EntityState<JobGrade> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'jobgrades' })
export class JobGradesStore extends EntityStore<JobGradesState> {

  constructor() {
    super();
  }

}
