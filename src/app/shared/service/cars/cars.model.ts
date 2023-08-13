import { Identifiable } from "../../common/base-entity";
import { CarsDTO } from "../../openapi";
import { CarsState } from "./cars.store";



export interface Car extends Identifiable<CarsState> {
  owner?: string;
  id?: string;
  job?: string;
  carname?: string;
}
export function toCars(dtos: CarsDTO[]): Car[] {
  return dtos.map(dto => toCar(dto));
}
export function toCar(carDTO: CarsDTO): Car {
  return {
    owner: carDTO.owner,
    id: carDTO.plate,
    job: carDTO.job,
    carname: carDTO.carname
  } as Car;
}
