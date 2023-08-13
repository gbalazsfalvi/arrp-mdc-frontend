import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { BasePageableForageService } from "../../common/datasource-template/forage/base-pageable-forage.service";
import { Download, download } from "../../common/download/download";
import { SAVER, Saver } from "../../common/download/saver.provider";
import { removeDiacritics } from "../../common/remove-diacrictis";
import { upload, Upload } from "../../common/upload/upload";
import { FileType, PageProjectDetailsResponse, PageProjectDetailsSearch, ProjectDetailsControllerService, ProjectVersionExportRequest } from "../../openapi";
import { ProjectDetailsBasePageService } from "./project-details-base-page.service";
import { ProjectDetails } from "./project-details.model";

@Injectable({ providedIn: 'root' })
export class ProjectDetailsService extends BasePageableForageService<ProjectDetails, number, PageProjectDetailsSearch> {

  constructor(
    private controller: ProjectDetailsControllerService,
    @Inject(SAVER) private save: Saver
  ) {
    super('projectDetails', new ProjectDetailsBasePageService(controller));
  }

  modify(entity: ProjectDetails) {
    return this.controller.modifyProjectDetails({
      id: entity.id,
      projectId: entity.projectId,
      key: entity.key,
      comment: entity.comment,
      values: entity.values
    }).pipe();
  }

  create(entity: ProjectDetails) {
    return this.controller.createProjectDetails({
      projectId: entity.projectId,
      key: entity.key,
      comment: entity.comment,
      values: entity.values
    }).pipe();
  }

  deleteEntity(entityId: number) {
    return this.controller.deleteProjectDetails({
      id: entityId
    }).pipe(map(response => {
      this.remove(entityId).then();
      return response;
    }));
  }

  keyExist(key: string, projectId: number): Observable<boolean> {
    return this.controller.pageProjectDetails({
      page: {
        pageNumber: 0,
        pageSize: 1,
        sortOrder: {
          direction: 'ASC',
          orderBy: 'key'
        }
      },
      search: {
        projectId,
        key
      }
    }).pipe(
      map((response: PageProjectDetailsResponse) =>
        response.data.some(data => removeDiacritics(data.key).toLowerCase() === removeDiacritics(key).toLowerCase())
      )
    );
  }

  exportProjectDetails(langId: number, fileType: FileType, projectId: number): Observable<Download> {
    const request: ProjectVersionExportRequest = { langId, projectId, fileType };
    return this.controller.exportProjectDetails(request, 'events', true, { httpHeaderAccept: 'application/octet-stream' }
    ).pipe(download((blob, fileName) => this.save(blob, fileName)));
  }

  importProjectDetails(projectId: number, langId: number, fileType: FileType, file: Blob): Observable<Upload> {
    return this.controller.importFile(projectId, langId, fileType.toString(), file, 'events', true)
      .pipe(upload());
  }
}
