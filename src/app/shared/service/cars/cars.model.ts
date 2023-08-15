import { Identifiable } from "../../common/base-entity";
import { CarsDTO } from "../../openapi";
import { CarsState } from "./cars.store";



export interface Car extends Identifiable<CarsState> {
  owner?: string;
  id?: string;
  job?: string;
  carname?: string;
  idToShow?: string;
  firstName?: string;
  lastName?: string;
}
export function toCars(dtos: CarsDTO[]): Car[] {
  return dtos.map(dto => toCar(dto));
}
export function toCar(carDTO: CarsDTO): Car {
  return {
    owner: carDTO.owner,
    id: carDTO.plate,
    job: carDTO.job,
    carname: carDTO.carname,
    idToShow: carDTO.owner.slice(0, 16),
    firstName: carDTO.firstName,
    lastName: carDTO.lastName,

  } as Car;
}
