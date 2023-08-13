import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LayoutModule } from './layout/layout.module';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { PlatformLocation } from '@angular/common';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { AuthService } from './shared/service/auth/auth.service';
import { OtpInterceptor } from './shared/service/auth/otp.interceptor';
import { DomainModule } from './shared/domain/domain.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    LayoutModule,
    DomainModule,
    HttpClientModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient, PlatformLocation]
      }
    }),
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: OtpInterceptor, multi: true }

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

export function HttpLoaderFactory(http: HttpClient, location: PlatformLocation) {
  return new TranslateHttpLoader(http, `${location.getBaseHrefFromDOM()}assets/i18n/locale_`, '.json');
}
