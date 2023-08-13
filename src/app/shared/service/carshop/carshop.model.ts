import { Identifiable } from "../../common/base-entity";
import { CarShopDTO } from "../../openapi";
import { CarShopState } from "./carshop.store";



export interface CarShop extends Identifiable<CarShopState> {
  id?: number;
  identifier?: string;
  price?: number;
  moneyType?: string;
  plate?: string;
  carName?: string;
  model?: string
}
export function toCarShops(dtos: CarShopDTO[]): CarShop[] {
  return dtos.map(dto => toCarShop(dto));
}
export function toCarShop(carDTO: CarShopDTO): CarShop {
  return {
    id: carDTO.id,
    identifier: carDTO.identifier,
    price: carDTO.price,
    moneyType: carDTO.moneyType,
    plate: carDTO.plate,
    carName: carDTO.carName,
    model: carDTO.model,
  } as CarShop;
}
