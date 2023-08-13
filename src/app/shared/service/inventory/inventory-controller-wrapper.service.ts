import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { InventoryControllerService, PageBankResponse, PageBankSearch, PageInventoryResponse, PageInventorySearch } from '../../openapi';
import { BankControllerService } from '../../openapi/api/bankController.service';
import { Inventory, toInventories } from './inventory.model';



export class InventoryControllerWrapperService extends BasePagingService<Inventory, PageInventorySearch> {

  constructor(
    private controller: InventoryControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageInventorySearch>): Observable<BasePageableResponse<Inventory>> {
    return this.controller.pageInventory({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageInventoryResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toInventories(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
