import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Files } from './files.model';

export interface FilesState extends EntityState<Files> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'Files' })
export class FilesStore extends EntityStore<FilesState> {

  constructor() {
    super();
  }

}
