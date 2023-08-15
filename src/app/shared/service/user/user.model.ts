import { AdminDTO, OwnedPermission, UiLanguage } from 'src/app/shared/openapi';
import { Identifiable } from '../../common/base-entity';
import { IdentifiableModel } from '../../common/datasource-template/forage/identifiable-model';
import { DateUtil } from '../../common/date-util';
import { UserDTO } from '../../openapi/model/userDTO';
import { UserState } from './user.store';



export interface User extends Identifiable<UserState> {
  id?: string;
  idToShow?: string;
  firstName?: string;
  lastName?: string;
  money?: number;
  bank?: number;
  group?: string;
  permissionLevel?: number;
  job?: string;
  jobGrade?: number;
  dateOfBirth?: string;
  sex?: string;
  warning?: number;
  licenses?: string[];
  phoneNumber?: string;
}
export function toUsers(dtos: UserDTO[]): User[] {
  return dtos.map(dto => toUser(dto));
}
export function toUser(userDTO: UserDTO): User {
  return {
    id: userDTO.identifier,
    firstName: userDTO.firstName,
    lastName: userDTO.lastName,
    money: userDTO.money,
    bank: userDTO.bank,
    robankle: userDTO.bank,
    group: userDTO.group,
    permissionLevel: userDTO.permissionLevel,
    job: userDTO.job,
    jobGrade: userDTO.jobGrade,
    dateOfBirth: userDTO.dateOfBirth,
    sex: userDTO.sex,
    warning: userDTO.warning,
    licenses: userDTO.licenses,
    phoneNumber: userDTO.phoneNumber,
    idToShow: userDTO.identifier.slice(0, 16)
  } as User;
}

export interface Permission {
  name: string;
  value: number;
  role?: number;
}
/* export function getAdminPermissions(profile: AccountProfileService): Permission[] {
  const role = profile.getRole();
  const actualPermission = ADMIN_PERMISSIONS.find(p => p.role === role);
  return ADMIN_PERMISSIONS.filter(p => p.value >= actualPermission.value);
} */
const ADMIN_PERMISSIONS: Permission[] = [
  { name: 'label.superadmin', value: 1, role: 1 },
  { name: 'label.customersuperadmin', value: 10, role: 1 },

];
