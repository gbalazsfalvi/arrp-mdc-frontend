import { getIDType } from '@datorama/akita';

export interface Identifiable<S> {
  id?: getIDType<S>;
}

export interface Nameable {
  name?: string;
  disabled?: boolean;
}

export enum UiLanguage {
  EN,
  HU
}
