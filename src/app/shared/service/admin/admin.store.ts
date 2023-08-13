import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Admin } from './admin.model';

export interface AdminState extends EntityState<Admin> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'admin' })
export class AdminStore extends EntityStore<AdminState> {

  constructor() {
    super();
  }

}
