import * as localForage from 'localforage';
import { forkJoin, from } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IdentifiableModel } from './identifiable-model';

export class BaseForageService<T extends IdentifiableModel<I>, I> {
  store: LocalForage;
  actives: T[] = [];

  constructor(private storeName: string) {
    this.store = localForage.createInstance({
      name: environment.dbSchemaName,
      storeName,
      driver: localForage.INDEXEDDB
    });
  }

  getAll(): Promise<T[]> {
    const data: T[] = [];
    return this.store.iterate((item: T) => {
      data.push(item);
    }).then(() => data);
  }

  getById(id: I): Promise<T | null> {
    return this.store.getItem(`${id}`);
  }

  add(entity: T): Promise<void> {
    return this.addAll([entity]);
  }

  addAll(entities: T[]): Promise<void> {
    return forkJoin(entities.map(entity => this.store.setItem(`${entity.id}`, entity)))
      .toPromise().then(() => { });
  }

  update(entity: Partial<T>): Promise<void> {
    return this.updateAll([entity]);
  }

  updateLocalStorage(data: T[]) {
    this.getAll().then((entities: T[]) => {
      const addList: T[] = [];
      const updateList: T[] = [];
      for (const entity of data) {
        const existingEntity = entities.find(ref => ref.id === entity.id);
        if (existingEntity) {
          updateList.push(entity);
        } else {
          addList.push(entity);
        }
      }
      const jobList = [];
      if (addList.length > 0) {
        jobList.push(from(this.addAll(addList)));
      }
      if (updateList.length > 0) {
        jobList.push(from(this.updateAll(updateList)));
      }
      if (jobList.length > 0) {
        return forkJoin(jobList).toPromise().then(() => { });
      }
    });
  }

  updateAll(entities: Partial<T>[]): Promise<void> {
    return forkJoin(entities.map(entity => {
      if (entity.id) {
        this.store.getItem(`${entity.id}`).then((result: T) => {
          Object.assign(result, entity);
          return this.store.setItem(`${entity.id}`, result);
        });
      }
      return this.store.setItem(`${entity.id}`, entity);
    })).toPromise().then();
  }

  remove(id: I): Promise<void> {
    return this.removeAll([id]);
  }

  removeAll(ids: I[]): Promise<void> {
    return forkJoin(ids.map(id => this.store.removeItem(`${id}`)))
      .toPromise().then(() => { });
  }

  getEntity(id: I): Promise<T | null> {
    return this.getById(id);
  }

  getLengthOfSelected(): number {
    return this.getActivesLength();
  }

  removeAllActives() {
    this.clearActives();
  }

  getActives(): T[] {
    return this.actives;
  }

  getActivesLength(): number {
    return this.actives.length;
  }

  isActive(entity: T): boolean {
    return this.actives.some(e => e.id === entity.id);
  }

  setActive(entity: T) {
    this.actives = [entity];
  }

  addActive(entity: T) {
    const exist = this.actives.some(a => a.id === entity.id);
    if (!exist) {
      this.actives.push(entity);
    }
  }

  clearActives(): void {
    this.actives = [];
  }

  removeActive(entity: T): void {
    this.actives = this.actives.filter(a => a.id !== entity.id);
  }
  // isActive(id)
  // getLengthOfSelected()
  // getActives()
  // setActive()
  // removeActive()
  // addActive()
  // clearActive()
}
