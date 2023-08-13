import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  AdminControllerService, ChangeExpiredPasswordRequest, CreateAdminRequest, CreateAdminResponse, DeleteAdminsResponse,
  ModifyAdminRequest, PageAdminSearch,
  PageAdminsResponse,
  ResetAdminPasswordRequest,
  ResponseBase,
  UiLanguage
} from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { removeDiacritics } from '../../common/remove-diacrictis';
import { sha1Hash } from '../auth/auth.service';
import { LoaderService } from '../loader.service';
import { AdminControllerWrapperService } from './admin-controller-wrapper.service';
import { Admin, toAdmin } from './admin.model';
import { AdminQuery } from './admin.query';
import { AdminState, AdminStore } from './admin.store';



@Injectable({ providedIn: 'root' })
export class AdminService extends BasePageableAkitaService<Admin, AdminState, PageAdminSearch>{

  constructor(
    protected store: AdminStore,
    protected query: AdminQuery,
    private controller: AdminControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new AdminControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Admin[]> {
    return this.controller.pageAdmins({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageAdminsResponse) =>
        response.data.map(toAdmin)
      )
    );
  }
  changePassword(id: number, currentPlainTextPassword: string, newPlainTextPassword: string): Observable<ResponseBase> {
    const currentPassword = sha1Hash(currentPlainTextPassword);
    const newPassword = sha1Hash(newPlainTextPassword);
    return this.controller.changeAdminPassword({
      id,
      oldPassword: btoa(currentPassword),
      newPassword: btoa(newPassword),
    }).pipe();
  }
  refreshByIds(ids: number[]): Observable<void> {
    return this.controller.pageAdmins({
      page: {
        pageNumber: 0,
        pageSize: ids.length,
        sortOrder: {
          direction: "ASC",
          orderBy: "username"
        }
      },
      search: {
        ids
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const admin of response.data) {
            const exists = this.query.getEntity(admin.id);
            if (exists) {
              this.store.update(admin.id, toAdmin(admin));
            } else {
              this.store.add(toAdmin(admin));
            }
          }
        }
      })
    );
  }
  reset(id: number): Observable<CreateAdminResponse> {
    return this.controller.resetAdminValidity({ id }).pipe();
  }
  getAll(): Admin[] {
    return this.query.getAll();
  }

  getById(adminId: number): Admin {
    return this.query.getEntity(adminId);
  }


  delete(ids: number[]): Observable<DeleteAdminsResponse> {
    return this.controller.deleteAdmins({ ids }).pipe(
      map((response: DeleteAdminsResponse) => response)
    );
  }

  create(request: CreateAdminRequest) {
    return this.controller.createAdmin(request).pipe();
  }
  modify(request: ModifyAdminRequest) {
    return this.controller.modifyAdmin(request).pipe();
  }


  changeExpiredPassword(query: ChangeExpiredPasswordRequest) {
    return this.controller.changeExpiredPassword(query).pipe();
  }

  resetPassword(query: ResetAdminPasswordRequest) {
    return this.controller.resetAdminValidity(query).pipe();
  }

  nameExists(name: string): Observable<boolean> {
    return this.controller.pageAdmins({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "username"
        }
      },
      search: {
        usernames: [name]
      }
    }).pipe(
      map((response: PageAdminsResponse) =>
        response.data.some(data => removeDiacritics(data.username).toLowerCase() === removeDiacritics(name).toLowerCase())
      )
    );
  }

  updateLanguage(adminId: number, language: UiLanguage) {
    return this.controller.updateLanguage({ id: adminId, language });
  }

  updateTheme(adminId: number, theme: string) {
    return this.controller.updateTheme({ id: adminId, theme });
  }
}
