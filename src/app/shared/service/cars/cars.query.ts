import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { CarsState, CarStore } from './cars.store';

@Injectable({ providedIn: 'root' })
export class CarsQuery extends QueryEntity<CarsState> {

  constructor(protected store: CarStore) {
    super(store);
  }

}
