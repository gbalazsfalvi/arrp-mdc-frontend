import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { PageBankResponse, PageBankSearch} from '../../openapi';
import { Bank, toBanks } from './bank.model';
import { BankControllerService } from '../../openapi/api/bankController.service';



export class BankControllerWrapperService extends BasePagingService<Bank, PageBankSearch> {

  constructor(
    private controller: BankControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageBankSearch>): Observable<BasePageableResponse<Bank>> {
    return this.controller.pageBank({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageBankResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toBanks(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
