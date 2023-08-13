import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavItem, SIDE_NAV_MENU } from '../sidenav.menu';

@Component({
  selector: 'app-top-navbar',
  templateUrl: './top-navbar.component.html',
  styleUrls: ['./top-navbar.component.scss']
})
export class TopNavbarComponent implements OnInit {

  navItems: NavItem[] = SIDE_NAV_MENU;
  constructor(
    private router: Router
  ) { }

  ngOnInit() {
  }

  getActiveLink(link): boolean {
    return this.router.url.includes(link);
  }

}
