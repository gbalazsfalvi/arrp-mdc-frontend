import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { CarShop } from './carshop.model';

export interface CarShopState extends EntityState<CarShop> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'Cars' })
export class CarShopStore extends EntityStore<CarShopState> {

  constructor() {
    super();
  }

}
