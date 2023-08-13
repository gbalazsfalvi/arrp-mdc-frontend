import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageJobsSearch } from '../../openapi/model/pageJobsSearch';
import { JobGrade, toJobGrades } from './jobgrades.model';
import { PageJobGradesSearch } from '../../openapi/model/pageJobGradesSearch';
import { JobgradesControllerService } from '../../openapi/api/jobgradesController.service';
import { PageJobGradesResponse } from '../../openapi/model/pageJobGradesResponse';
import { PageData } from '../../openapi/model/pageData';


export class JobGradeListControllerWrapperService extends BasePagingService<JobGrade, PageJobGradesSearch> {

  constructor(
    private controller: JobgradesControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageJobsSearch>): Observable<BasePageableResponse<JobGrade>> {
    return this.controller.pageJobGrades({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageJobGradesResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toJobGrades(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
