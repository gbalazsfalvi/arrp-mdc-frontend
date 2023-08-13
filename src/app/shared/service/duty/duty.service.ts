import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import {  } from '../../common/remove-diacrictis';
import { CreateBanListRequest, CreateDutyRequest, DutyControllerService, GetAllDutyRequest, PageDutyResponse, PageDutySearch } from '../../openapi';
import { LoaderService } from '../loader.service';
import { DutyControllerWrapperService } from './duty-controller-wrapper.service';
import { Duty, toDuty } from './duty.model';
import { DutyQuery } from './duty.query';
import { DutyState, DutyStore } from './duty.store';


@Injectable({ providedIn: 'root' })
export class DutyService extends BasePageableAkitaService<Duty, DutyState, PageDutySearch>{

  constructor(
    protected store: DutyStore,
    protected query: DutyQuery,
    private controller: DutyControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new DutyControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Duty[]> {
    return this.controller.pageDuty({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageDutyResponse) =>
        response.data.map(toDuty)
      )
    );
  }
  
  refreshByIds(name: string): Observable<void> {
    return this.controller.pageDuty({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "name"
        }
      },
      search: {
        name
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const duty of response.data) {
            const exists = this.query.getEntity(duty.name);
            if (exists) {
              this.store.update(duty.name, toDuty(duty));
            } else {
              this.store.add(toDuty(duty));
            }
          }
        }
      })
    );
  }
  getAll(): Duty[] {
    return this.query.getAll();
  }

  getById(userId: string): Duty {
    return this.query.getEntity(userId);
  }

  getallDuty(request: GetAllDutyRequest) {
    return this.controller.getAllDuty(request).pipe();
  }

  
  create(request: CreateDutyRequest) {
    return this.controller.createDuty(request).pipe();
  }

}
