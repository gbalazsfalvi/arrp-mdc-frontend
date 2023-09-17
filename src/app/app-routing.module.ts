import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LayoutComponent } from './layout/layout/layout.component';
import { ProfileComponent } from './layout/profile/profile.component';
import { AdminGuard } from './pages/admin/admin.guard';
import { DutyGuard } from './pages/duty/duty.guard';

const routes: Routes = [
  { path: 'login', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  {
    path: '', component: LayoutComponent, children: [
      { path: 'profile', component: ProfileComponent },
      { path: 'home', loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) },
      { path: 'admins', loadChildren: () => import('./pages/admin/admin.module').then(m => m.AdminModule), canActivate: [AdminGuard] },
      { path: 'users', loadChildren: () => import('./pages/user/user.module').then(m => m.UserModule) },
      { path: 'allomany', loadChildren: () => import('./pages/carshop/carshop.module').then(m => m.CarshopModule) },
      { path: 'cars', loadChildren: () => import('./pages/cars/cars.module').then(m => m.CarsModule) },
      { path: 'intervention', loadChildren: () => import('./pages/intervention/intervention.module').then(m => m.InterventionModule) },
      { path: 'files', loadChildren: () => import('./pages/files/files.module').then(m => m.FilesModule) },
      { path: 'trainers', loadChildren: () => import('./pages/trainers/trainers.module').then(m => m.TrainersModule) },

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
