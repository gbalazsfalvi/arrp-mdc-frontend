import { Identifiable } from "../../common/base-entity";
import { DutyDTO } from "../../openapi";
import { DutyState } from "./duty.store";



export interface Duty extends Identifiable<DutyState> {
  identifier?: string;
  name?: string;
  savedate?: Date;
  minutes?: number;
}
export function toDutys(dtos: DutyDTO[]): Duty[] {
  return dtos.map(dto => toDuty(dto));
}
export function toDuty(jobDTO: DutyDTO): Duty {
  return {
    identifier: jobDTO.identifier,
    name: jobDTO.name,
    savedate: jobDTO.savedate,
    minutes: jobDTO.minutes
  } as Duty;
}
