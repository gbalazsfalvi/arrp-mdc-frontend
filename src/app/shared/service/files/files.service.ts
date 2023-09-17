
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { CheckCodeRequest, CreateFilesRequest, DeleteFilesRequest, FilesControllerService, ModifyFilesRequest, ModifySecretRequest, PageBankResponse, PageFilesSearch } from '../../openapi';

import { LoaderService } from '../loader.service';
import { FilesQuery } from './files.query';
import { FilesControllerWrapperService } from './files-controller-wrapper.service';
import { FilesState, FilesStore } from './files.store';
import { Files, toFiles } from './files.model';


@Injectable({ providedIn: 'root' })
export class FilesService extends BasePageableAkitaService<Files, FilesState, PageFilesSearch>{

  constructor(
    protected store: FilesStore,
    protected query: FilesQuery,
    private controller: FilesControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new FilesControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  refreshAll(): Observable<Files[]> {
    return this.controller.pageFiles({
      page: {
        pageNumber: 0,
        pageSize: 200,
        sortOrder: {
        }
      },
      search: {
      }
    }).pipe(
      map((response: PageBankResponse) =>
        response.data.map(toFiles)
      )
    );
  }

  refreshByIds(ids: number[]): Observable<void> {
    return this.controller.pageFiles({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: "ASC",
          orderBy: "name"
        }
      },
      search: {
        ids
      }
    }).pipe(
      map(response => {
        if (response.totalCount > 0) {
          for (const bank of response.data) {
            const exists = this.query.getEntity(bank.id);
            if (exists) {
              this.store.update(bank.id, toFiles(bank));
            } else {
              this.store.add(toFiles(bank));
            }
          }
        }
      })
    );
  }
  getAll(): Files[] {
    return this.query.getAll();
  }

  getById(id: number): Files {
    return this.query.getEntity(id.toString());
  }

  create(request: CreateFilesRequest) {
    return this.controller.createFiles(request).pipe();
  }

  modify(request: ModifyFilesRequest) {
    return this.controller.modifyFiles(request).pipe();
  }

  delete(request: DeleteFilesRequest) {
    return this.controller.deleteFiles(request).pipe();
  }

  checkSecret(request: CheckCodeRequest) {
    return this.controller.checkCode(request).pipe();
  }

  modifySecret(request: ModifySecretRequest) {
    return this.controller.modifySecret(request).pipe();
  }


}
