import { IdentifiableModel } from "../../common/datasource-template/forage/identifiable-model";
import { LanguageDTO } from "../../openapi";

export interface Language extends IdentifiableModel<number> {
  name: string;
  alpha2: string;
}

export function toLanguages(langs: LanguageDTO[]): Language[] {
  return langs.map(l => toLanguage(l));
}
export function toLanguage(lang: LanguageDTO): Language {
  return {
    id: lang.id,
    name: lang.name,
    alpha2: lang.alpha2
  };
}
