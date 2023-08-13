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
  {
    displayName: 'Statisztika',
    fontAwesome: true,
    iconName: 'fa-chart-bar',
    route: '/statistics',
    role: 8,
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
    role: 8,
    route: '/admins'
  },
  {
    displayName: 'menu.admin-management.user',
    fontAwesome: true,
    iconName: 'fa-users',
    route: '/users'
  },
  {
    displayName: 'menu.admin-management.banlist',
    fontAwesome: true,
    iconName: 'fa-ban',
    route: '/banlist',
    role: 6,

  },
  {
    displayName: 'menu.admin-management.job',
    fontAwesome: true,
    iconName: 'fa-user-md',
    route: '/jobs'
  },
  {
    displayName: 'menu.admin-management.cars',
    fontAwesome: true,
    iconName: 'fa-car',
    route: '/cars'
  },
  {
    displayName: 'menu.admin-management.carshop',
    fontAwesome: true,
    iconName: 'fa-car-side',
    route: '/car-shop'
  },
  {
    displayName: 'menu.admin-management.bank',
    fontAwesome: true,
    iconName: 'fa-piggy-bank',
    route: '/bank'
  },
  {
    displayName: 'menu.admin-management.inventory',
    fontAwesome: true,
    iconName: 'fa-box-open',
    route: '/inventory',
  },
  
  {
    displayName: 'menu.admin-management.duty',
    fontAwesome: true,
    iconName: 'fa-chart-line',
    route: '/duty',
    role: 10,
  },
  {
    displayName: 'menu.admin-management.pp',
    fontAwesome: true,
    iconName: 'fa-money-bill-alt',
    route: '/premium'
  },
  {
    displayName: 'menu.admin-management.weblog',
    fontAwesome: true,
    iconName: 'fa-list-alt',
    route: '/weblog',
    role: 8,
  },
  
  

];
