import { Observable, of } from "rxjs";
import { map } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { BasePagingService } from "../../common/datasource-template/paging/base-paging.service";
import { BasePageableRequest, BasePageableResponse } from "../../common/datasource-template/paging/page";
import { PageData, PageProjectDetailsResponse, PageProjectDetailsSearch, ProjectDetailsControllerService } from "../../openapi";
import { ProjectDetails, toProjectDetails } from "./project-details.model";

export class ProjectDetailsBasePageService extends BasePagingService<ProjectDetails, PageProjectDetailsSearch> {
  constructor(
    private controller: ProjectDetailsControllerService
  ) {
    super();
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  getPageableData(query: BasePageableRequest<PageProjectDetailsSearch>): Observable<BasePageableResponse<ProjectDetails>> {
    return this.controller.pageProjectDetails({
      page: query.page as PageData,
      search: query.params
    })
      .pipe(
        map((response: PageProjectDetailsResponse) => {
          return {
            data: !response.data || response.data.length === 0 ? [] : response.data.map(p => toProjectDetails(p)),
            totalCount: response.totalCount
          };
        })
      );
  }
}
