import { OwnedPermission } from "src/app/shared/openapi";

export interface AdminProfile {
  id?: number;
  username?: string;
  authOtp?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  authorization?: string;
  isPasswordExpired?: boolean;
  permission?: number[];
  role?: number;
  ownedPermissions?: OwnedPermission[];
  language?: string;
  theme?: string;
  job?: string;
  trainer?: boolean;
}

const STORAGE_KEY = 'adminProfile';

export class AdminProfileModel {
  id: number;
  username: string;
  authOtp: string;
  email: string;
  firstName: string;
  lastName: string;
  authorization: string;
  isPasswordExpired: boolean;
  permissions: number[];
  ownedPermissions?: OwnedPermission[];
  language: string;
  theme: string;
  role: number;
  job?: string;
  trainer?: boolean;


  constructor() {
    let stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      stored = unescape(atob(stored));
      const accountProfile = JSON.parse(stored);
      Object.assign(this, accountProfile);
    }
  }
  toJSON() {
    return JSON.stringify({
      id: this.id,
      username: this.username,
      authOtp: this.authOtp,
      email: this.email,
      firstName: this.firstName,
      lastName: this.lastName,
      authorization: this.authorization,
      isPasswordExpired: this.isPasswordExpired,
      permissions: this.permissions,
      ownedPermissions: this.ownedPermissions,
      language: this.language,
      theme: this.theme,
      role: this.role,
      job: this.job,
      trainer: this.trainer
    });
  }

  public save(adminProfile: AdminProfile) {
    Object.assign(this, adminProfile);
    this.saveToSession();
  }

  private saveToSession() {
    sessionStorage.setItem(STORAGE_KEY, btoa(escape(this.toJSON())));
  }

  destroy() {
    sessionStorage.removeItem(STORAGE_KEY);
    this.id = undefined;
    this.username = undefined;
    this.authOtp = undefined;
    this.email = undefined;
    this.firstName = undefined;
    this.lastName = undefined;
    this.authorization = undefined;
    this.isPasswordExpired = undefined;
    this.permissions = undefined;
    this.ownedPermissions = undefined;
    this.language = undefined;
    this.theme = undefined;
    this.role = undefined;
    this.job = undefined;
    this.trainer = undefined;
  }

  isBase64(str): boolean {
    if (str === '' || str.trim() === '') { return false; }
    try {
      return btoa(atob(str)) === str;
    } catch (err) {
      return false;
    }
  }
}
