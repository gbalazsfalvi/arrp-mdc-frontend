import { PageData, PageAdminSearch, AdminControllerService, PageAdminsResponse } from 'src/app/shared/openapi';
import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Admin, toAdmins } from './admin.model';
import { environment } from 'src/environments/environment';


export class AdminControllerWrapperService extends BasePagingService<Admin, PageAdminSearch> {

  constructor(
    private controller: AdminControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageAdminSearch>): Observable<BasePageableResponse<Admin>> {
    return this.controller.pageAdmins({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageAdminsResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toAdmins(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
