export interface NavItem {
  displayName: string;
  disabled?: boolean;
  fontAwesome?: boolean;
  iconName?: string;
  route?: string;
  children?: NavItem[];
  role?: number;
}

export const SIDE_NAV_MENU: NavItem[] = [
  {
    displayName: 'menu.home',
    iconName: 'home',
    route: '/home'
  },
  /* {
    displayName: 'menu.search-properties',
    fontAwesome: true,
    iconName: 'fa-search',
    route: '/project-details'
  }, */
  {
    displayName: 'menu.admin-management.admin',
    fontAwesome: true,
    iconName: 'fa-user-shield',
    role: 2,
    route: '/admins'
  },
  {
    displayName: 'menu.admin-management.user',
    fontAwesome: true,
    iconName: 'fa-users',
    route: '/users'
  },
  {
    displayName: 'Állomány tagok',
    fontAwesome: true,
    iconName: 'fa-address-card',
    route: '/allomany'
  },
  {
    displayName: 'Járművek',
    fontAwesome: true,
    iconName: 'fa-car',
    route: '/cars'
  },
  {
    displayName: 'Büntetési előzmények',
    fontAwesome: true,
    iconName: 'fa-receipt',
    route: '/intervention'
  },
  {
    displayName: 'Akták',
    fontAwesome: true,
    iconName: 'fa-folder-open',
    route: '/files'
  },
  {
    displayName: 'Hivatalos igazolások',
    fontAwesome: true,
    iconName: 'fa-scroll',
    route: '/trainers'
  },
  /*   {
      displayName: 'menu.admin-management.banlist',
      fontAwesome: true,
      iconName: 'fa-ban',
      route: '/banlist',
      role: 6,
  
    }, */




];
