import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { InterventionControllerService, PageBankResponse, PageBankSearch, PageInterventionResponse, PageInterventionsSearch } from '../../openapi';
import { BankControllerService } from '../../openapi/api/bankController.service';
import { Intervention, toInterventions } from './intervention.model';



export class InterventionControllerWrapperService extends BasePagingService<Intervention, PageInterventionsSearch> {

  constructor(
    private controller: InterventionControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageInterventionsSearch>): Observable<BasePageableResponse<Intervention>> {
    return this.controller.pageInterventions({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageInterventionResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toInterventions(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
