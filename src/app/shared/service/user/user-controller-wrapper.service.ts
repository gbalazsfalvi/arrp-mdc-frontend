import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageUserSearch } from '../../openapi/model/pageUserSearch';
import { toUsers, User } from './user.model';
import { PageUsersResponse } from '../../openapi/model/pageUsersResponse';
import { UserControllerService } from '../../openapi/api/userController.service';
import { PageData } from '../../openapi';


export class UserControllerWrapperService extends BasePagingService<User, PageUserSearch> {

  constructor(
    private controller: UserControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageUserSearch>): Observable<BasePageableResponse<User>> {
    return this.controller.pageUsers({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageUsersResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toUsers(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
