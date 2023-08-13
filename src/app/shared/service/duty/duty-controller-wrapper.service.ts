import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { Duty, toDutys } from './duty.model';
import { DutyControllerService, PageDutyResponse, PageDutySearch } from '../../openapi';



export class DutyControllerWrapperService extends BasePagingService<Duty, PageDutySearch> {

  constructor(
    private controller: DutyControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageDutySearch>): Observable<BasePageableResponse<Duty>> {
    return this.controller.pageDuty({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageDutyResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toDutys(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
