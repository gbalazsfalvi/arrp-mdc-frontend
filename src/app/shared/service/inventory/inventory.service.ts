import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { InventoryControllerService, PageBankResponse, PageBankSearch, PageInventoryResponse, PageInventorySearch } from '../../openapi';
import { BankControllerService } from '../../openapi/api/bankController.service';

import { LoaderService } from '../loader.service';
import { InventoryControllerWrapperService } from './inventory-controller-wrapper.service';
import { Inventory, toInventory } from './inventory.model';
import { InventoryQuery } from './inventory.query';
import { InventoryState, InventoryStore } from './inventory.store';

@Injectable({ providedIn: 'root' })
export class InventoryService extends BasePageableAkitaService<Inventory, InventoryState, PageInventorySearch>{

  constructor(
    protected store: InventoryStore,
    protected query: InventoryQuery,
    private controller: InventoryControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new InventoryControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Inventory[]> {
    return this.controller.pageInventory({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageInventoryResponse) =>
        response.data.map(toInventory)
      )
    );
  }

  refreshByIds(name: string): Observable<void> {
    return this.controller.pageInventory({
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
          for (const inv of response.data) {
            const exists = this.query.getEntity(inv.name);
            if (exists) {
              this.store.update(inv.name, toInventory(inv));
            } else {
              this.store.add(toInventory(inv));
            }
          }
        }
      })
    );
  }
  getAll(): Inventory[] {
    return this.query.getAll();
  }

  getById(userId: string): Inventory {
    return this.query.getEntity(userId);
  }

}
