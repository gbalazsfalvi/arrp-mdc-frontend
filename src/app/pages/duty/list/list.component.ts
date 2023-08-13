import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  breadcrumbItemList: { name: string; path: string; translate: boolean; }[];

  constructor() { }

  ngOnInit(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.duty', path: '/duty', translate: true },
    ];
  }

  

}
