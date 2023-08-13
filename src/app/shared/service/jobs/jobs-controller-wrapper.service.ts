import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { JobsControllerService } from '../../openapi/api/jobsController.service';
import { PageData } from '../../openapi/model/pageData';
import { PageJobsResponse } from '../../openapi/model/pageJobsResponse';
import { PageJobsSearch } from '../../openapi/model/pageJobsSearch';
import { Job, toJobs } from './jobs.model';



export class JobListControllerWrapperService extends BasePagingService<Job, PageJobsSearch> {

  constructor(
    private controller: JobsControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageJobsSearch>): Observable<BasePageableResponse<Job>> {
    return this.controller.pageJobs({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageJobsResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toJobs(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
