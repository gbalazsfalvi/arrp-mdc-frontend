import { AfterViewInit, Directive, HostListener, OnInit, ViewChild } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { MatPaginator, MatPaginatorIntl } from '@angular/material/paginator';
import { MatSort, SortDirection } from '@angular/material/sort';
import { Router } from '@angular/router';
import { merge } from 'rxjs';
import { debounceTime, distinctUntilChanged, tap } from 'rxjs/operators';
import { paginatorIntlFactory } from 'src/app/shared/material/internationalization/paginator-hungarian';
import { BaseComponent } from '../../base-component';
import { BasePageableRequest } from '../paging/page';
import { BaseForageDataSource } from './base-forage.datasource';
import { BasePageableForageService } from './base-pageable-forage.service';
import { IdentifiableModel } from './identifiable-model';

@Directive()
// tslint:disable-next-line:no-shadowed-variable
export abstract class BaseForageList<T extends IdentifiableModel<I>, I, F> extends BaseComponent implements OnInit, AfterViewInit {

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  public entity: T;
  public entities: T[] = [];
  // tslint:disable-next-line:member-ordering
  public dataSource: BaseForageDataSource<T, I, F>;
  public displayedColumns: string[] = this.initColumns();

  public isResponse = false;

  abstract initColumns(): string[];
  abstract initColumnsOnDevice(): string[];
  abstract initFilter(): void;
  abstract initDataSource(): void;
  abstract searchParams(): F;

  constructor(
    private basePageableForageService: BasePageableForageService<T, I, F>,
    private routers?: Router
  ) {
    super();
  }

  ngOnInit(): void {
    this.changeLocale();
    if (window.innerWidth < 500) {
      this.isResponse = true;
      this.displayedColumns = this.initColumnsOnDevice();
    }
    this.dataSource = this.basePageableForageService.getDataSource();
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;
    this.paginator.pageSizeOptions = [10, 20, 50, 100, 200];
    this.clearSelection();
    this.initFilter();
    if (this.routers) {
      const sub = this.dataSource.loading$.subscribe(() => {
        if (this.dataSource.totalCount === 0 && this.paginator.hasPreviousPage()) {
          this.paginator.pageIndex = 0;
          this.loadDataSource();
        }
      });
      this.subManager.add(sub);
    }
    this.initDataSource();
  }
  ngAfterViewInit(): void {
    if (this.sort) {
      const sortSubscription = this.sort.sortChange.subscribe(() => this.paginator.pageIndex = 0);
      const mergedSubscription = merge(this.sort.sortChange, this.paginator.page)
        .pipe(
          tap(() => this.loadDataSource())
        ).subscribe();
      this.subManager
        .add(sortSubscription)
        .add(mergedSubscription);
    }
  }

  public loadDataSource(): void {
    this.dataSource.loadData(this.defaultPage());
  }

  getStoredPage(): BasePageableRequest<F> {
    if (this.routers) {
      let key = this.routers.url;
      if (key.startsWith('/')) {
        key = this.routers.url.substring(1);
      }
      const storedPageAsString = sessionStorage.getItem(key);
      if (storedPageAsString) {
        return JSON.parse(storedPageAsString) as BasePageableRequest<F>;
      }
    }
    return undefined;
  }

  restoreStoredPage() {
    const page: BasePageableRequest<F> = this.getStoredPage();
    if (page && page.page) {
      if (page.page.sortOrder) {
        this.sort.active = page.page.sortOrder.orderBy ? page.page.sortOrder.orderBy : undefined;
        this.sort.direction = page.page.sortOrder.direction ? page.page.sortOrder.direction.toLowerCase() as SortDirection : undefined;
      }
      this.paginator.pageIndex = page.page.pageNumber;
      this.paginator.pageSize = page.page.pageSize;
    }
  }

  savePage() {
    if (this.routers) {
      let key = this.routers.url;
      if (key.startsWith('/')) {
        key = this.routers.url.substring(1);
      }
      sessionStorage.setItem(key, JSON.stringify(this.defaultPage()));
    }
  }

  removeStoredPage() {
    if (this.routers) {
      let key = this.routers.url;
      if (key.startsWith('/')) {
        key = this.routers.url.substring(1);
      }
      sessionStorage.removeItem(key);
    }
  }

  defaultPage(): BasePageableRequest<F> {
    return {
      params: this.searchParams(),
      page: {
        sortOrder: {
          orderBy: this.sort?.active,
          direction: this.sort?.direction.toUpperCase()
        },
        pageNumber: this.paginator.pageIndex,
        pageSize: this.paginator.pageSize
      }
    } as BasePageableRequest<F>;
  }

  isSelected(row: T): boolean {
    return this.basePageableForageService.isActive(row);
  }

  hasValue(): boolean {
    return this.basePageableForageService.getLengthOfSelected() > 0;
  }

  getSelected(): T[] {
    return this.basePageableForageService.getActives();
  }

  getLengthOfSelected(): number {
    return this.basePageableForageService.getLengthOfSelected();
  }

  onRowClicked(row: T) {
    this.clearSelection();
    this.basePageableForageService.setActive(row);
    this.entity = row;
  }

  onToggleSelect(row: T) {
    if (this.isSelected(row)) {
      this.basePageableForageService.removeActive(row);
      this.entities = this.entities.filter(e => e.id !== row.id);
    } else {
      this.basePageableForageService.addActive(row);
      this.entities.push(row);
    }
    if (this.getLengthOfSelected() === 1) {
      this.entity = row;
    }
  }

  isAllSelected() {
    const lengthOfCurrentPage = this.dataSource.data.length;
    let i = 0;
    for (const row of this.dataSource.data) {
      if (this.isSelected(row)) {
        i++;
      }
    }
    return lengthOfCurrentPage === i;
  }

  masterToggle() {
    this.entity = null;
    this.isAllSelected() ? this.clearSelection() : this.masterSelection();
  }

  masterSelection() {
    this.dataSource.data.map(element => {
      if (!this.isSelected(element)) {
        this.basePageableForageService.addActive(element);
      }
    });
    this.entities = this.getSelected();
  }

  clearSelection() {
    this.basePageableForageService.removeAllActives();
    this.entities = [];
  }

  searchControlInit(control: AbstractControl, length?: number) {
    // tslint:disable-next-line:no-bitwise
    length = length | 0;
    const searchControlSub = control.valueChanges.pipe(
      debounceTime(250),
      distinctUntilChanged()
    ).subscribe(() => {
      this.paginator.pageIndex = 0;
      // if (control.value && (control.value.length === 0 || control.value.length >= length)) {
      this.clearSelection();
      this.loadDataSource();
      // }
    });
    this.subManager.add(searchControlSub);
  }

  changeLocale() {
    if (localStorage.getItem('locale') === 'hu') {
      this.paginator._intl = paginatorIntlFactory();
    } else {
      this.paginator._intl = new MatPaginatorIntl();
    }
    this.paginator._changePageSize(this.paginator.pageSize);
    this.paginator._intl.changes.next();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    // tslint:disable-next-line:no-unused-expression
    if (event.target.innerWidth < 500) {
      this.isResponse = true;
      this.displayedColumns = this.initColumnsOnDevice();
    } else {
      this.isResponse = false;
      this.displayedColumns = this.initColumns();
    }
  }
}
