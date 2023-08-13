import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LayoutComponent } from './layout/layout/layout.component';
import { ProfileComponent } from './layout/profile/profile.component';
import { AdminGuard } from './pages/admin/admin.guard';
import { BanListGuard } from './pages/banlist/banlist.guard';
import { DutyGuard } from './pages/duty/duty.guard';

const routes: Routes = [
  { path: 'login', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  {
    path: '', component: LayoutComponent, children: [
      { path: 'profile', component: ProfileComponent },
      { path: 'home', loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) },
      { path: 'admins', loadChildren: () => import('./pages/admin/admin.module').then(m => m.AdminModule), canActivate: [AdminGuard] },
      { path: 'users', loadChildren: () => import('./pages/user/user.module').then(m => m.UserModule) },
      { path: 'banlist', loadChildren: () => import('./pages/banlist/banlist.module').then(m => m.BanlistModule), canActivate: [BanListGuard] },
      { path: 'jobs', loadChildren: () => import('./pages/job/job.module').then(m => m.JobModule) },
      { path: 'statistics', loadChildren: () => import('./pages/stats/stats.module').then(m => m.StatsModule) },
      { path: 'cars', loadChildren: () => import('./pages/cars/cars.module').then(m => m.CarsModule) },
      { path: 'car-shop', loadChildren: () => import('./pages/carshop/carshop.module').then(m => m.CarshopModule) },
      { path: 'bank', loadChildren: () => import('./pages/bank/bank.module').then(m => m.BankModule) },
      { path: 'inventory', loadChildren: () => import('./pages/inventory/inventory.module').then(m => m.InventoryModule) },
      { path: 'duty', loadChildren: () => import('./pages/duty/duty.module').then(m => m.DutyModule), canActivate: [DutyGuard] },

      { path: '**', redirectTo: '/home' }
    ],
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
