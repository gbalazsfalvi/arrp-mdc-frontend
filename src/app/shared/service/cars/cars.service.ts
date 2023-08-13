import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { DeleteCarsRequest, PageCarsResponse, PageCarsSearch } from '../../openapi';
import { CarsControllerService } from '../../openapi/api/carsController.service';
import { ChangePlateRequest } from '../../openapi/model/changePlateRequest';

import { LoaderService } from '../loader.service';
import { CarControllerWrapperService } from './cars-controller-wrapper.service';
import { Car, toCar } from './cars.model';
import { CarsQuery } from './cars.query';
import { CarsState, CarStore } from './cars.store';


@Injectable({ providedIn: 'root' })
export class CarService extends BasePageableAkitaService<Car, CarsState, PageCarsSearch>{

  constructor(
    protected store: CarStore,
    protected query: CarsQuery,
    private controller: CarsControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new CarControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Car[]> {
    return this.controller.pageCars({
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
        response.data.map(toCar)
      )
    );
  }

  refreshByIds(name: string): Observable<void> {
    return this.controller.pageCars({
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
              this.store.update(car.plate, toCar(car));
            } else {
              this.store.add(toCar(car));
            }
          }
        }
      })
    );
  }
  getAll(): Car[] {
    return this.query.getAll();
  }

  getById(userId: string): Car {
    return this.query.getEntity(userId);
  }

  delete(request: DeleteCarsRequest) {
    return this.controller.deleteCars(request).pipe();
  }

  editPlate(request: ChangePlateRequest) {
    return this.controller.changePlate(request).pipe();
  }

}
