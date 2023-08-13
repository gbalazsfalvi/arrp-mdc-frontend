import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminProfileService } from 'src/app/shared/service/auth/profile/admin-profile.service';

import { SIDE_NAV_MENU, NavItem } from '../sidenav.menu';

@Component({
  selector: 'app-sidenavbar',
  templateUrl: './sidenavbar.component.html',
  styleUrls: ['./sidenavbar.component.scss']
})
export class SidenavbarComponent implements OnInit {
  navItems: NavItem[];
  constructor(private router: Router, private profileModel: AdminProfileService) { }

  ngOnInit() {
    SIDE_NAV_MENU.forEach(element => {
      if (element.role && element.role > this.profileModel.getRole()) {
        this.removeItem(SIDE_NAV_MENU, element)
      }
    });
    this.navItems = SIDE_NAV_MENU;
  }


  getActiveLink(link): boolean {
    if (this.router.url) {
      return this.router.url.includes(link);
    }
    return false;
  }

  removeItem<T>(arr: Array<T>, value: T): Array<T> {
    const index = arr.indexOf(value);
    if (index > -1) {
      arr.splice(index, 1);
    }
    return arr;
  }
}
