import { AdminDTO, OwnedPermission, UiLanguage } from 'src/app/shared/openapi';
import { Identifiable } from '../../common/base-entity';
import { IdentifiableModel } from '../../common/datasource-template/forage/identifiable-model';
import { DateUtil } from '../../common/date-util';
import { AdminState } from './admin.store';



export interface Admin extends Identifiable<AdminState> {
  identifier?: number,
  username?: string;
  firstName?: string;
  lastName?: string;
  role?: number;
  email?: string;
  created?: Date;
  roles?: number[];
  isPasswordExpired?: boolean;
  ownedPermissions?: OwnedPermission[];
  language?: UiLanguage;
  theme?: string;
  job?: string;
  trainer?: boolean;
}
export function toAdmins(dtos: AdminDTO[]): Admin[] {
  return dtos.map(dto => toAdmin(dto));
}
export function toAdmin(adminDTO: AdminDTO): Admin {
  return {
    id: adminDTO.id,
    identifier: adminDTO.id,
    username: adminDTO.username,
    firstName: adminDTO.firstName,
    lastName: adminDTO.lastName,
    fullName: adminDTO.fullName,
    role: adminDTO.role,
    email: adminDTO.email,
    created: DateUtil.utcToDate(adminDTO.created),
    isPasswordExpired: adminDTO.passwordExpiry != null,
    ownedPermissions: adminDTO.ownedPermissions,
    language: adminDTO.language,
    theme: adminDTO.language,
    job: adminDTO.job,
    trainer: adminDTO.trainer
  } as Admin;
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
