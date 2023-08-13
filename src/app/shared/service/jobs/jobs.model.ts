import { Identifiable } from "../../common/base-entity";
import { JobsDTO } from "../../openapi/model/jobsDTO";
import { JobsState } from "./jobs.store";



export interface Job extends Identifiable<JobsState> {
  id?: string;
  label?: string;
}
export function toJobs(dtos: JobsDTO[]): Job[] {
  return dtos.map(dto => toJob(dto));
}
export function toJob(jobDTO: JobsDTO): Job {
  return {
    id: jobDTO.name,
    label: jobDTO.label,
  
  } as Job;
}
