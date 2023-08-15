export interface LoginQuery {
  userName: string;
  password: string;
}

export const ADMIN_ROLES = {
  superadmin: 1,
  customersuperadmin: 10,
  reseller: 15,
  cloud_reseller: 16,
  customeradmin: 20,
  assistant: 30,
  preAuthentication: 999
};

export interface VerifyResponse {
  adminId: string;
  email: string;
  firstName: string;
  group: number;
  lastName: string;
  mobilePhoneNumber: string;
  organizations: any[];
  originalPassword: string;
  password: string;
  uiLanguage: string;
  job: string;
}
