import { BaseForageDataSource } from './base-forage.datasource';
import { BasePagingService } from '../paging/base-paging.service';
import { BasePageableRequest } from '../paging/page';
import { BaseForageService } from './base-forage.service';
import { IdentifiableModel } from './identifiable-model';

export class BasePageableForageService<T extends IdentifiableModel<I>, I, F> extends BaseForageService<T, I> {
  dataSource: BaseForageDataSource<T, I, F>;

  constructor(
    private dbName: string,
    private basePagingService: BasePagingService<T, F>) {
    super(dbName);
    this.dataSource = new BaseForageDataSource(dbName, basePagingService);
  }

  getDataSource(): BaseForageDataSource<T, I, F> {
    return this.dataSource;
  }

  loadDataSource(params: BasePageableRequest<F>) {
    return this.dataSource.loadData(params);
  }
}
