import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Job } from './jobs.model';

export interface JobsState extends EntityState<Job> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'jobs' })
export class JobStore extends EntityStore<JobsState> {

  constructor() {
    super();
  }

}
