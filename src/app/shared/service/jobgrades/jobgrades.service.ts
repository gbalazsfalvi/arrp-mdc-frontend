import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import {  } from '../../common/remove-diacrictis';
import { JobgradesControllerService } from '../../openapi/api/jobgradesController.service';
import { EditJobGradesRequest } from '../../openapi/model/editJobGradesRequest';
import { PageJobGradesResponse } from '../../openapi/model/pageJobGradesResponse';
import { PageJobGradesSearch } from '../../openapi/model/pageJobGradesSearch';

import { LoaderService } from '../loader.service';
import { JobGradeListControllerWrapperService } from './jobgrades-controller-wrapper.service';
import { JobGrade, toJobGrade } from './jobgrades.model';
import { JobGradesQuery } from './jobgrades.query';
import { JobGradesState, JobGradesStore } from './jobgrades.store';



@Injectable({ providedIn: 'root' })
export class JobGradeService extends BasePageableAkitaService<JobGrade, JobGradesState, PageJobGradesSearch>{

  constructor(
    protected store: JobGradesStore,
    protected query: JobGradesQuery,
    private controller: JobgradesControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new JobGradeListControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<JobGrade[]> {
    return this.controller.pageJobGrades({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageJobGradesResponse) =>
        response.data.map(toJobGrade)
      )
    );
  }
  
 

  modify(request: EditJobGradesRequest) {
    return this.controller.editJobGrades(request).pipe();
  }


}
