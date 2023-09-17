import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { FilesControllerService, PageFilesResponse, PageFilesSearch } from '../../openapi';
import { Files, toFiless } from './files.model';



export class FilesControllerWrapperService extends BasePagingService<Files, PageFilesSearch> {

  constructor(
    private controller: FilesControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageFilesSearch>): Observable<BasePageableResponse<Files>> {
    return this.controller.pageFiles({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageFilesResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toFiless(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
