import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Car } from './cars.model';

export interface CarsState extends EntityState<Car> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'Cars' })
export class CarStore extends EntityStore<CarsState> {

  constructor() {
    super();
  }

}
