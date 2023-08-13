import { QueryEntity } from '@datorama/akita';
import { AdminState, AdminStore } from './admin.store';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminQuery extends QueryEntity<AdminState> {

  constructor(protected store: AdminStore) {
    super(store);
  }

}
