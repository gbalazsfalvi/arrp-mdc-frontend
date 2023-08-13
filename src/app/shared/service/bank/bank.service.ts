import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { PageBankResponse, PageBankSearch } from '../../openapi';
import { BankControllerService } from '../../openapi/api/bankController.service';

import { LoaderService } from '../loader.service';
import { BankControllerWrapperService } from './bank-controller-wrapper.service';
import { Bank, toBank } from './bank.model';
import { BankQuery } from './bank.query';
import { BankState, BankStore } from './bank.store';


@Injectable({ providedIn: 'root' })
export class BankService extends BasePageableAkitaService<Bank, BankState, PageBankSearch>{

  constructor(
    protected store: BankStore,
    protected query: BankQuery,
    private controller: BankControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new BankControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Bank[]> {
    return this.controller.pageBank({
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
        response.data.map(toBank)
      )
    );
  }

  refreshByIds(name: string): Observable<void> {
    return this.controller.pageBank({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "name"
        }
      },
      search: {
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const bank of response.data) {
            const exists = this.query.getEntity(bank.id);
            if (exists) {
              this.store.update(bank.id, toBank(bank));
            } else {
              this.store.add(toBank(bank));
            }
          }
        }
      })
    );
  }
  getAll(): Bank[] {
    return this.query.getAll();
  }

  getById(userId: string): Bank {
    return this.query.getEntity(userId);
  }

}
