import { Identifiable } from "../../common/base-entity";
import { JobGradesDTO } from "../../openapi";
import { JobGradesState } from "./jobgrades.store";



export interface JobGrade extends Identifiable<JobGradesState> {
  id?: string;
  grade?: number;
  name?: string;
  label?: string;
  salary?: number;
}
export function toJobGrades(dtos: JobGradesDTO[]): JobGrade[] {
  return dtos.map(dto => toJobGrade(dto));
}
export function toJobGrade(jobDTO: JobGradesDTO): JobGrade {
  return {
    id: jobDTO.jobName,
    grade: jobDTO.grade,
    name: jobDTO.name,
    label: jobDTO.label,
    salary: jobDTO.salary

  } as JobGrade;
}
