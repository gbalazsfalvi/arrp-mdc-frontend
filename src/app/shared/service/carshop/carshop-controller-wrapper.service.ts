import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';
import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { CarshopControllerService, PageCarShopResponse, PageCarShopSearch } from '../../openapi';
import { PageData } from '../../openapi/model/pageData';
import { CarShop, toCarShops } from './carshop.model';




export class CarShopControllerWrapperService extends BasePagingService<CarShop, PageCarShopSearch> {

  constructor(
    private controller: CarshopControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageCarShopSearch>): Observable<BasePageableResponse<CarShop>> {
    return this.controller.pageCarshop({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageCarShopResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toCarShops(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
