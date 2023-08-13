import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { JobGradesState, JobGradesStore } from './jobgrades.store';

@Injectable({ providedIn: 'root' })
export class JobGradesQuery extends QueryEntity<JobGradesState> {

  constructor(protected store: JobGradesStore) {
    super(store);
  }

}
