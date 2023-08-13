import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-listbase',
  templateUrl: './listbase.component.html',
  styleUrls: ['./listbase.component.scss']
})
export class ListbaseComponent implements OnInit {
  breadcrumbItemList: { name: string; path: string; translate: boolean; }[];

  constructor() { }

  ngOnInit(): void {
    this.breadcrumbItemList = [
      { name: 'menu.admin-management.inventory', path: '/inventory', translate: true },

    ];
  }

}
