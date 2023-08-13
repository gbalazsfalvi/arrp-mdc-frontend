import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NavItem } from '../../sidenav.menu';

@Component({
  selector: 'app-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.scss']
})
export class MenuItemComponent implements OnInit {

  @Input() items: NavItem[];
  @ViewChild('childMenu', { static: true }) public childMenu;

  constructor(public router: Router) {
  }

  ngOnInit() {
  }

  getActiveLink(link): boolean {
    return this.router.url.includes(link);
  }

}
