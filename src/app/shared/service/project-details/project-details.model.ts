import { IdentifiableModel } from "../../common/datasource-template/forage/identifiable-model";
import { ProjectDetailsKeyDTO, ProjectDetailsValueDTO } from "../../openapi";

export interface ProjectDetails extends IdentifiableModel<number> {
  key?: string;
  projectId?: number;
  comment?: string;
  totalTranslated?: number;
  values?: Array<ProjectDetailsValueDTO>;
  created?: Date;
  createdBy?: string;
  modified?: Date;
  modifiedBy?: string;
}

export function toProjectDetails(dto: ProjectDetailsKeyDTO): ProjectDetails {
  return {
    id: dto.id,
    key: dto.key,
    projectId: dto.projectId,
    comment: dto.comment,
    totalTranslated: dto.totalTranslated,
    values: dto.values ? dto.values.sort((a, b) => a.language.alpha2.localeCompare(b.language.alpha2)) : [],
    created: dto.created,
    createdBy: dto.createdBy,
    modified: dto.modified,
    modifiedBy: dto.modifiedBy
  }
}


