import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { CarshopControllerService, DeleteCarsRequest, PageCarShopSearch, PageCarsResponse, PageCarsSearch } from '../../openapi';

import { LoaderService } from '../loader.service';
import { CarShopControllerWrapperService } from './carshop-controller-wrapper.service';
import { CarShop, toCarShop } from './carshop.model';
import { CarShopQuery } from './carshop.query';
import { CarShopState, CarShopStore } from './carshop.store';


@Injectable({ providedIn: 'root' })
export class CarShopService extends BasePageableAkitaService<CarShop, CarShopState, PageCarShopSearch>{

  constructor(
    protected store: CarShopStore,
    protected query: CarShopQuery,
    private controller: CarshopControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new CarShopControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<CarShop[]> {
    return this.controller.pageCarshop({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageCarsResponse) =>
        response.data.map(toCarShop)
      )
    );
  }

  refreshByIds(name: string): Observable<void> {
    return this.controller.pageCarshop({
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
          for (const car of response.data) {
            const exists = this.query.getEntity(car.plate);
            if (exists) {
              this.store.update(car.plate, toCarShop(car));
            } else {
              this.store.add(toCarShop(car));
            }
          }
        }
      })
    );
  }
  getAll(): CarShop[] {
    return this.query.getAll();
  }

  getById(userId: string): CarShop {
    return this.query.getEntity(userId);
  }


}
