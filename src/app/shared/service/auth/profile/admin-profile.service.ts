import { Injectable } from '@angular/core';
import { resetStores } from '@datorama/akita';
import { OwnedPermission } from 'src/app/shared/openapi';
import { AdminProfile, AdminProfileModel } from './admin-profiles';

@Injectable({
  providedIn: 'root'
})
export class AdminProfileService {

  profileModel: AdminProfileModel;
  constructor() {
    this.profileModel = new AdminProfileModel();
  }

  createProfile(accountProfile: AdminProfile) {
    this.profileModel = new AdminProfileModel();
    this.profileModel.save(accountProfile);
  }

  updateProfile(accountProfile: AdminProfile) {
    this.profileModel.save(accountProfile);
  }

  destroy() {
    this.profileModel.destroy();
    sessionStorage.clear();
    this.profileModel = new AdminProfileModel();
    resetStores();
  }
  public isDev() { //dev
    return this.profileModel.role == 10;
  }
  public getRole() {
    return this.profileModel.role;
  }

  public isTrainer() {   
    console.log(this.profileModel.trainer);
     
    return this.profileModel.trainer;
  }

  public isAdmin() {
    return this.profileModel.role == 10 || this.profileModel.role == 8;
  }
  public isLeader() {
    return this.profileModel.role == 10 || this.profileModel.role == 8 || this.profileModel.role == 6;
  }
  public isSzerkeszto() {
    return this.profileModel.role == 10 || this.profileModel.role == 8 || this.profileModel.role == 6 || this.profileModel.role == 4;
  }

  public isTag() {
    return this.profileModel.role == 10 || this.profileModel.role == 8 || this.profileModel.role == 6 || this.profileModel.role == 4 || this.profileModel.role == 2;
  }

  public getAdminId(): number {
    return this.profileModel.id;
  }

  public getUsername(): string {
    return this.profileModel.username;
  }

  public getJob(): string {
    return this.profileModel.job;
  }
  public getAuthOtp(): string {
    return this.profileModel.authOtp;
  }
  public getEmail(): string {
    return this.profileModel.email;
  }
  public getFirstName(): string {
    return this.profileModel.firstName;
  }
  public getLastName(): string {
    return this.profileModel.lastName;
  }
  public isPasswordExpired(): boolean {
    return this.profileModel.isPasswordExpired;
  }
  public getPermissions(): string[] {
    return this.profileModel.permissions ? this.profileModel.permissions.map(p => p.toString()) : [];
  }

  public getOwnedPermissions(): OwnedPermission[] {
    return this.profileModel.ownedPermissions ? this.profileModel.ownedPermissions : [];
  }

  public getAuthorization(): string {
    return this.profileModel.authorization;
  }

  public isAuthenticated(): boolean {
    return !!this.getUsername() && !!this.getAuthOtp();
  }

  public getHashedPassword() {
    let authorizationToken = this.profileModel.authorization;
    if (!authorizationToken) {
      return null;
    }
    authorizationToken = atob(authorizationToken);
    const parts = authorizationToken.split(':');
    return parts[1].trim();
  }

  isAuthorized(permission: string): boolean {
    if (permission) {
      return this.getPermissions().some(p => p === permission);
    }
    return true;
  }
}
