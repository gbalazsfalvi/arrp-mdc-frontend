import { Identifiable } from "../../common/base-entity";
import { BankDTO, CarsDTO, InterventionDTO } from "../../openapi";
import { InterventionState } from "./intervention.store";



export interface Intervention extends Identifiable<InterventionState> {
  id?: number;
  idcard?: string;
  name?: string;
  job?: string;
  policeman?: string;
  type?: string;
  interventionDate?: Date;
  location?: string;
  title?: string;
  description?: string;
  result?: string;
  imageLink?: string;
  modifiedBy?: string;
}
export function toInterventions(dtos: BankDTO[]): Intervention[] {
  return dtos.map(dto => toIntervention(dto));
}
export function toIntervention(dto: InterventionDTO): Intervention {
  return {
    id: dto.id,
    idcard: dto.idcard,
    name: dto.name,
    job: dto.job,
    policeman: dto.policeman,
    type: dto.type,
    interventionDate: dto.interventionDate,
    location: dto.location,
    title: dto.title,
    result: dto.result,
    description: dto.description,
    imageLink: dto.imageLink
  } as Intervention;
}
