import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BanlistControllerService, PageBanListResponse, PageBanListSearch, PageData } from '../../openapi';
import { BanList, toBanLists } from './banlist.model';
import { environment } from 'src/environments/environment';


export class BanListControllerWrapperService extends BasePagingService<BanList, PageBanListSearch> {

  constructor(
    private controller: BanlistControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageBanListSearch>): Observable<BasePageableResponse<BanList>> {
    return this.controller.pageBanlist({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageBanListResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toBanLists(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
