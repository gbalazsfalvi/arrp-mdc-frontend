import { Identifiable } from "../../common/base-entity";
import { BankDTO, CarsDTO, FilesDTO } from "../../openapi";
import { FilesState } from "./files.store";



export interface Files extends Identifiable<FilesState> {
  id?: number;
  policeman?: string;
  secret?: boolean;
  title?: string;
  description?: string;
  created?: Date;
  lastModified?: Date;
  modifiedBy?: string;
  secretCode?: string;
  hasSecretCode?: boolean;
  job?: string;
}
export function toFiless(dtos: FilesDTO[]): Files[] {
  return dtos.map(dto => toFiles(dto));
}
export function toFiles(dto: FilesDTO): Files {
  return {
    id: dto.id,
    policeman: dto.policeman,
    secret: dto.secret,
    title: dto.title,
    description: dto.description,
    created: dto.created,
    lastModified: dto.lastModified,
    modifiedBy: dto.modifiedBy,
    job: dto.job,
    hasSecretCode: dto.hasSecretCode,
  } as Files;
}
