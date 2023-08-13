import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { BreadcrumbItem } from '../breadcrumb/breadcrumb.component';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'ct-base-page',
  templateUrl: './ct-base-page.component.html',
  styleUrls: ['./ct-base-page.component.scss']
})
export class CtBasePageComponent implements OnInit, OnChanges {
  @Input() transparentContainer = false;
  @Input() breadcrumbItemList: BreadcrumbItem[];
  @Input() allowNavigateBack = false;
  @Output() navigateBack: EventEmitter<void> = new EventEmitter();

  constructor(
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
  }

  ngOnInit(): void {
  }

  navigateToParent() {
    this.navigateBack.emit();
  }

}
