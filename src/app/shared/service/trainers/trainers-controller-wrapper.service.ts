import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PageData } from '../../openapi/model/pageData';
import { PageTrainersResponse, PageTrainersSearch, TrainerControllerService } from '../../openapi';
import { Trainers, toTrainerss } from './trainers.model';



export class TrainersControllerWrapperService extends BasePagingService<Trainers, PageTrainersSearch> {

  constructor(
    private controller: TrainerControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageTrainersSearch>): Observable<BasePageableResponse<Trainers>> {
    return this.controller.pageTrainers({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageTrainersResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toTrainerss(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
