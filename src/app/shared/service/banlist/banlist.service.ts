import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import {  } from '../../common/remove-diacrictis';
import { PageBanListSearch, BanlistControllerService, PageBanListResponse, CreateBanListResponse, CreateBanListRequest, DeleteBanListRequest } from '../../openapi';
import { LoaderService } from '../loader.service';
import { BanListControllerWrapperService } from './banlist-controller-wrapper.service';
import { BanList, toBanList } from './banlist.model';
import { BanListQuery } from './banlist.query';
import { BanListState, BanListStore } from './banlist.store';



@Injectable({ providedIn: 'root' })
export class BanListService extends BasePageableAkitaService<BanList, BanListState, PageBanListSearch>{

  constructor(
    protected store: BanListStore,
    protected query: BanListQuery,
    private controller: BanlistControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new BanListControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<BanList[]> {
    return this.controller.pageBanlist({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageBanListResponse) =>
        response.data.map(toBanList)
      )
    );
  }
  refreshByIds(ids: string[]): Observable<void> {
    return this.controller.pageBanlist({
      page: {
        pageNumber: 0,
        pageSize: ids.length,
        sortOrder: {
          direction: "ASC",
          orderBy: "license"
        }
      },
      search: {
        ids
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const banList of response.data) {
            const exists = this.query.getEntity(banList.license);
            if (exists) {
              this.store.update(banList.license, toBanList(banList));
            } else {
              this.store.add(toBanList(banList));
            }
          }
        }
      })
    );
  }
  getAll(): BanList[] {
    return this.query.getAll();
  }

  getById(userId: string): BanList {
    return this.query.getEntity(userId);
  }

  create(request: CreateBanListRequest) {
    return this.controller.createBanlist(request).pipe();
  }

  delete(id: string) {
    return this.controller.deleteBanlist({id}).pipe();
  }

}
