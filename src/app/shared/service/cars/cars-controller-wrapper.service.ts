import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { Car, toCars } from './cars.model';
import { PageCarsResponse, PageCarsSearch } from '../../openapi';
import { CarsControllerService } from '../../openapi/api/carsController.service';



export class CarControllerWrapperService extends BasePagingService<Car, PageCarsSearch> {

  constructor(
    private controller: CarsControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageCarsSearch>): Observable<BasePageableResponse<Car>> {
    return this.controller.pageCars({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageCarsResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toCars(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
