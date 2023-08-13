import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { JobsState, JobStore } from './jobs.store';

@Injectable({ providedIn: 'root' })
export class JobsQuery extends QueryEntity<JobsState> {

  constructor(protected store: JobStore) {
    super(store);
  }

}
