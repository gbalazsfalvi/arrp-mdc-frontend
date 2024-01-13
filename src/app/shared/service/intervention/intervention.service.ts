import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { CreateInterventionRequest, DeleteInterventionRequest, InterventionControllerService, ModifyInterventionRequest, PageBankResponse, PageBankSearch, PageInterventionsSearch } from '../../openapi';
import { BankControllerService } from '../../openapi/api/bankController.service';

import { LoaderService } from '../loader.service';
import { Intervention, toIntervention } from './intervention.model';
import { InterventionState, InterventionStore } from './intervention.store';
import { InterventionQuery } from './intervention.query';
import { InterventionControllerWrapperService } from './intervention-controller-wrapper.service';


@Injectable({ providedIn: 'root' })
export class InterventionService extends BasePageableAkitaService<Intervention, InterventionState, PageInterventionsSearch>{

  constructor(
    protected store: InterventionStore,
    protected query: InterventionQuery,
    private controller: InterventionControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new InterventionControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Intervention[]> {
    return this.controller.pageInterventions({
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
        response.data.map(toIntervention)
      )
    );
  }

  refreshByIds(ids: number[]): Observable<void> {
    return this.controller.pageInterventions({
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
              this.store.update(bank.id, toIntervention(bank));
            } else {
              this.store.add(toIntervention(bank));
            }
          }
        }
      })
    );
  }
  getAll(): Intervention[] {
    return this.query.getAll();
  }

  getById(id: number): Intervention {
    return this.query.getEntity(id.toString());
  }


  refreshByLicIds(ids: string): Observable<void> {
    return this.controller.pageInterventions({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "name"
        }
      },
      search: {
        idcard: ids
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const bank of response.data) {
            const exists = this.query.getEntity(bank.id);
            if (exists) {
              this.store.update(bank.id, toIntervention(bank));
            } else {
              this.store.add(toIntervention(bank));
            }
          }
        }
      })
    );
  }
  

  getByLicId(id: string): Intervention {
    return this.query.getAll().find(a => a.idcard === id);
  }

  create(request: CreateInterventionRequest) {
    return this.controller.createIntervention(request).pipe();
  }

  modify(request: ModifyInterventionRequest) {
    return this.controller.modifyIntervention(request).pipe();
  }

  delete(request: DeleteInterventionRequest) {
    return this.controller.deleteIntervention(request).pipe();
  }

}
