export interface JobOption {
  name: string;
  value: string;
}

export const JOB_OPTIONS: JobOption[] = [
  { name: 'Rendőrség', value: 'police' },
  { name: 'FBI', value: 'fbi' },
  { name: 'EKO Cobra', value: 'swatty' },
  { name: 'Special Task Force', value: 'noose' },
  { name: 'B.C.S.O', value: 'sheriff' },
  { name: 'Street Patrol Police', value: 'streetpatrol' },
  { name: 'LS: County Sheriff', value: 'county' },
  { name: 'S.W.A.T.', value: 'sahp' },
  { name: 'D.O.A', value: 'doa' },
  { name: 'U.S Rangers', value: 'rangers' },
  { name: 'C.I.A', value: 'cia' },
  { name: 'American Correctional Association (ACA)', value: 'aca' },
  { name: 'San Andreas Highway Patrol', value: 'honweed' },
  { name: 'National Security Agency', value: 'cirmi' },
  { name: 'Interpol', value: 'luxierend' },
  { name: 'S.A.S.', value: 'dehalkarend' },
  { name: 'US Secret Service', value: 'csajszirend' },
  { name: 'C.I.D.', value: 'geryrend' },
  { name: 'N.C.I.S', value: 'torriorend' },
  { name: 'D.L.A', value: 'patrikrend' },
  { name: 'Delta Force', value: 'gerimorend' },
  { name: 'U.S. Navy Seals', value: 'barnusrend' },
  { name: 'F.C.A.A.', value: 'kazurend' },
  { name: 'MI6', value: 'kalaprendvedelem' },
  { name: 'USER POLICE DEPARTMENT', value: 'alexitorend' },
  { name: 'U.S. Customs and Border Protection', value: 'madarirend' },
  { name: 'VETERÁN KOMMANDÓ', value: 'centrend' },
  { name: 'US. Marshal', value: 'atf' },
  { name: 'Special Operations Team', value: 'gaborrendvedelem' },

];

export const ADMIN_JOB_OPTION: JobOption = { name: 'Admin', value: 'ALL' };

export const JOB_OPTIONS_WITH_ADMIN: JobOption[] = [...JOB_OPTIONS, ADMIN_JOB_OPTION];

export const JOB_VALUES: string[] = JOB_OPTIONS.map(job => job.value);

export function getJobLabel(jobValue: string): string {
  return JOB_OPTIONS_WITH_ADMIN.find(job => job.value === jobValue)?.name ?? jobValue ?? '';
}
