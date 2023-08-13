import { CollectionViewer, DataSource } from '@angular/cdk/collections';
import { BehaviorSubject, forkJoin, from, Observable } from 'rxjs';
import { BaseForageService } from './base-forage.service';
import { IdentifiableModel } from './identifiable-model';
import { BasePagingService } from '../paging/base-paging.service';
import { BasePageableRequest } from '../paging/page';

export class BaseForageDataSource<T extends IdentifiableModel<I>, I, F> extends DataSource<T> {
  public subject = new BehaviorSubject<T[]>([]);
  public loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  public data: T[] = [];
  public totalCount = 0;

  service: BaseForageService<T, I>;

  constructor(
    private storeName: string,
    private basePagingService: BasePagingService<T, F>
  ) {
    super();
    this.service = new BaseForageService(storeName);
  }

  loadData(request: BasePageableRequest<F>) {
    this.loadingSubject.next(true);
    this.basePagingService.getPageableData(request).toPromise().then(response => {
      this.totalCount = response.totalCount;
      this.data = response.data;
      return this.service.getAll().then((entities: T[]) => {
        const addList: T[] = [];
        const updateList: T[] = [];
        for (const entity of response.data) {
          const existingEntity = entities.find(ref => ref.id === entity.id);
          if (existingEntity) {
            updateList.push(entity);
          } else {
            addList.push(entity);
          }
        }
        const jobList = [];
        if (addList.length > 0) {
          jobList.push(from(this.service.addAll(addList)));
        }
        if (updateList.length > 0) {
          jobList.push(from(this.service.updateAll(updateList)));
        }
        if (jobList.length > 0) {
          return forkJoin(jobList).toPromise().then(() => {
            this.loadingSubject.next(false);
            const retrievedData = this.data.map(e => entities.find(ref => ref.id === e.id));
            this.subject.next(retrievedData);
          });
        } else {
          this.loadingSubject.next(false);
          const retrievedData = this.data.map(e => entities.find(ref => ref.id === e.id));
          this.subject.next(retrievedData);
        }
      });
    }, () => {
      this.loadingSubject.next(false);
    });
  }

  connect(): Observable<T[] | readonly T[]> {
    return this.subject.asObservable();
  }

  disconnect(collectionViewer: CollectionViewer): void {
  }
}
