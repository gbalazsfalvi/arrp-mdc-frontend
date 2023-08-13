import { Identifiable } from "../../common/base-entity";
import { BankDTO, CarsDTO, InventoryDTO } from "../../openapi";
import { InventoryState } from "./inventory.store";



export interface Inventory extends Identifiable<InventoryState> {
  owner?: string;
  name?: string;
  data?: string;
  lastUpdated?: Date;
}
export function toInventories(dtos: InventoryDTO[]): Inventory[] {
  return dtos.map(dto => toInventory(dto));
}
export function toInventory(dto: InventoryDTO): Inventory {
  return {
    id: dto.name,
    owner: dto.owner,
    data: dto.data,
    lastUpdated: dto.lastUpdated,
  } as Inventory;
}
