import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import {  } from '../../common/remove-diacrictis';
import { JobsControllerService } from '../../openapi/api/jobsController.service';
import { CreateBanListRequest } from '../../openapi/model/createBanListRequest';
import { EditJobGradesRequest } from '../../openapi/model/editJobGradesRequest';
import { EditJobsRequest } from '../../openapi/model/editJobsRequest';
import { PageJobsResponse } from '../../openapi/model/pageJobsResponse';
import { PageJobsSearch } from '../../openapi/model/pageJobsSearch';

import { LoaderService } from '../loader.service';
import { JobListControllerWrapperService } from './jobs-controller-wrapper.service';
import { Job, toJob } from './jobs.model';
import { JobsQuery } from './jobs.query';
import { JobsState, JobStore } from './jobs.store';



@Injectable({ providedIn: 'root' })
export class JobService extends BasePageableAkitaService<Job, JobsState, PageJobsSearch>{

  constructor(
    protected store: JobStore,
    protected query: JobsQuery,
    private controller: JobsControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new JobListControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Job[]> {
    return this.controller.pageJobs({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageJobsResponse) =>
        response.data.map(toJob)
      )
    );
  }
  
  refreshByIds(name: string): Observable<void> {
    return this.controller.pageJobs({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "name"
        }
      },
      search: {
        name
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const job of response.data) {
            const exists = this.query.getEntity(job.name);
            if (exists) {
              this.store.update(job.name, toJob(job));
            } else {
              this.store.add(toJob(job));
            }
          }
        }
      })
    );
  }
  getAll(): Job[] {
    return this.query.getAll();
  }

  getById(userId: string): Job {
    return this.query.getEntity(userId);
  }

  modify(request: EditJobsRequest) {
    return this.controller.editJobs(request).pipe();
  }


}
