
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { CreateTrainersRequest, DeleteTrainersRequest, ModifyTrainersRequest, PageBankResponse, PageTrainersSearch, TrainerControllerService } from '../../openapi';

import { LoaderService } from '../loader.service';
import { TrainersQuery } from './trainers.query';
import { TrainersControllerWrapperService } from './trainers-controller-wrapper.service';
import { TrainersState, TrainersStore } from './trainers.store';
import { Trainers, toTrainers } from './trainers.model';


@Injectable({ providedIn: 'root' })
export class TrainersService extends BasePageableAkitaService<Trainers, TrainersState, PageTrainersSearch>{

  constructor(
    protected store: TrainersStore,
    protected query: TrainersQuery,
    private controller: TrainerControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new TrainersControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Trainers[]> {
    return this.controller.pageTrainers({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageBankResponse) =>
        response.data.map(toTrainers)
      )
    );
  }

  refreshByIds(ids: number[]): Observable<void> {
    return this.controller.pageTrainers({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "name"
        }
      },
      search: {
        ids
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const bank of response.data) {
            const exists = this.query.getEntity(bank.id);
            if (exists) {
              this.store.update(bank.id, toTrainers(bank));
            } else {
              this.store.add(toTrainers(bank));
            }
          }
        }
      })
    );
  }
  getAll(): Trainers[] {
    return this.query.getAll();
  }

  getById(id: number): Trainers {
    return this.query.getEntity(id.toString());
  }

  create(request: CreateTrainersRequest) {
    return this.controller.createTrainers(request).pipe();
  }

  modify(request: ModifyTrainersRequest) {
    return this.controller.modifyTrainers(request).pipe();
  }

  delete(request: DeleteTrainersRequest) {
    return this.controller.deleteTrainers(request).pipe();
  }

}
