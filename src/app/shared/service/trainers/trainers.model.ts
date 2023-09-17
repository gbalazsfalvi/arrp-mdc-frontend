import { Identifiable } from "../../common/base-entity";
import { BankDTO, CarsDTO, TrainersDTO } from "../../openapi";
import { TrainersState } from "./trainers.store";



export interface Trainers extends Identifiable<TrainersState> {
  id?: number;
  policeman?: string;
  secret?: boolean;
  title?: string;
  description?: string;
  created?: Date;
  job?: string;
  createdBy?: string;
}
export function toTrainerss(dtos: TrainersDTO[]): Trainers[] {
  return dtos.map(dto => toTrainers(dto));
}
export function toTrainers(dto: TrainersDTO): Trainers {
  return {
    id: dto.id,
    policeman: dto.policeman,
    title: dto.title,
    description: dto.description,
    created: dto.created,
    job: dto.job,
    createdBy: dto.createdBy
  } as Trainers;
}
