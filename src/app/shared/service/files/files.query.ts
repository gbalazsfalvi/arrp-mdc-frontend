import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { FilesState, FilesStore } from './files.store';

@Injectable({ providedIn: 'root' })
export class FilesQuery extends QueryEntity<FilesState> {

  constructor(protected store: FilesStore) {
    super(store);
  }

}
