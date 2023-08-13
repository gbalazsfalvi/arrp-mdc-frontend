import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { BaseForageService } from "../../common/datasource-template/forage/base-forage.service";
import { LanguageControllerService } from "../../openapi";
import { Language, toLanguages } from "./language.model";

@Injectable({ providedIn: 'root' })
export class LanguageService extends BaseForageService<Language, number>{
  constructor(
    private controller: LanguageControllerService
  ) {
    super('languages');
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }


  getLanguages() {
    return this.controller.getAllLanguages().pipe(map(data => {
      for (const w of toLanguages(data)) {
        this.getEntity(w.id).then(async exist => {
          if (exist) {
            await this.update(w);
          } else {
            await this.add(w);
          }
        });
      }
      return data;
    }));
  }
}
