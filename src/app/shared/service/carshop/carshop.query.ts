import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { CarShopState, CarShopStore } from './carshop.store';

@Injectable({ providedIn: 'root' })
export class CarShopQuery extends QueryEntity<CarShopState> {

  constructor(protected store: CarShopStore) {
    super(store);
  }

}
