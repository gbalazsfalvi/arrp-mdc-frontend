import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonBaseModule } from '../common-base/common-base.module';
import { SharedModule } from '../shared/shared.module';
import { ChangeLangComponent } from './layout/change-lang/change-lang.component';
import { ChangeThemeComponent } from './layout/change-theme/change-theme.component';
import { LayoutHeaderComponent } from './layout/layout-header/layout-header.component';
import { LayoutComponent } from './layout/layout.component';
import { SafeurlFooterPipe } from './layout/safe-url-footer.pipe';
import { MenuListItemComponent } from './layout/sidenavbar/menu-list-item/menu-list-item.component';
import { SidenavbarComponent } from './layout/sidenavbar/sidenavbar.component';
import { MenuItemComponent } from './layout/top-navbar/menu-item/menu-item.component';
import { TopNavbarComponent } from './layout/top-navbar/top-navbar.component';
import { ProfileComponent } from './profile/profile.component';
import { PasswordChangeModalComponent } from './password-change-modal/password-change-modal.component';



@NgModule({
    declarations: [
        LayoutComponent,
        TopNavbarComponent,
        MenuItemComponent,
        SidenavbarComponent,
        MenuListItemComponent,
        SafeurlFooterPipe,
        LayoutHeaderComponent,
        ChangeLangComponent,
        ChangeThemeComponent,
        ProfileComponent,
        PasswordChangeModalComponent
    ],
    imports: [
        RouterModule,
        SharedModule,
        CommonBaseModule
    ],
    providers: []
})
export class LayoutModule { }
