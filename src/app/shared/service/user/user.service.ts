import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { PageUserSearch, UserControllerService, PageUsersResponse, ModifyUserRequest, SetMoneyRequest, TotalStatRequest, TotalStatResponse, GetMoneyStatsRequest, GetMoneyStatsResponse, GetOnlineStatsRequest, GetOnlineStatsResponse, GetUserStatsRequest, GetUserStatsResponse } from '../../openapi';
import { LoaderService } from '../loader.service';
import { UserControllerWrapperService } from './user-controller-wrapper.service';
import { toUser, User } from './user.model';
import { UserQuery } from './user.query';
import { UserState, UserStore } from './user.store';



@Injectable({ providedIn: 'root' })
export class UserService extends BasePageableAkitaService<User, UserState, PageUserSearch>{

  constructor(
    protected store: UserStore,
    protected query: UserQuery,
    private controller: UserControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new UserControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<User[]> {
    return this.controller.pageUsers({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageUsersResponse) =>
        response.data.map(toUser)
      )
    );
  }
  refreshByIds(ids: string[]): Observable<void> {
    return this.controller.pageUsers({
      page: {
        pageNumber: 0,
        pageSize: ids.length,
        sortOrder: {
          direction: "ASC",
          orderBy: "firstName"
        }
      },
      search: {
        ids
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const admin of response.data) {
            const exists = this.query.getEntity(admin.identifier);
            if (exists) {
              this.store.update(admin.identifier, toUser(admin));
            } else {
              this.store.add(toUser(admin));
            }
          }
        }
      })
    );
  }

  refreshByJobs(jobs: string[]): Observable<void> {
    return this.controller.pageUsers({
      page: {
        pageNumber: 0,
        pageSize: 2000,
        sortOrder: {
          direction: "ASC",
          orderBy: "firstName"
        }
      },
      search: {
        jobs
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const admin of response.data) {
            const exists = this.query.getEntity(admin.identifier);
            if (exists) {
              this.store.update(admin.identifier, toUser(admin));
            } else {
              this.store.add(toUser(admin));
            }
          }
        }
      })
    );
  }
  getAll(): User[] {
    return this.query.getAll();
  }

  getById(userId: string): User {
    return this.query.getEntity(userId);
  }

  getByLicId(id: string): User {
    return this.query.getAll().find(a => a.idToShow === id);
  }

  modify(request: ModifyUserRequest) {
    return this.controller.modifyUser(request).pipe();
  }

  getTotalStats(entity: TotalStatRequest): Observable<TotalStatResponse> {
    return this.controller.getTotalStats(entity).pipe(
      map((response: TotalStatResponse) => {
        return response;
      })
    );
  }
  getMoneyStats(entity: GetMoneyStatsRequest): Observable<GetMoneyStatsResponse> {
    return this.controller.getMoneyStats(entity).pipe(
      map((response: GetMoneyStatsResponse) => {
        return response;
      })
    );
  }

  getOnlineStats(entity: GetOnlineStatsRequest): Observable<GetOnlineStatsResponse> {
    return this.controller.getOnlineStats(entity).pipe(
      map((response: GetOnlineStatsResponse) => {
        return response;
      })
    );
  }

  getUserStats(entity: GetUserStatsRequest): Observable<GetUserStatsResponse> {
    return this.controller.getUserStats(entity).pipe(
      map((response: GetUserStatsResponse) => {
        return response;
      })
    );
  }

  setMoney(request: SetMoneyRequest) {
    return this.controller.setMoney(request).pipe();
  }

  statistics() {
    return this.controller.getStatistics({}).pipe();
  }


}
