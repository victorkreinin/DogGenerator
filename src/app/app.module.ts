import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { CacheInterceptor } from './cache-interceptor';
import { BaseDataCachingService } from './base-data-caching.service';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [BaseDataCachingService], //[CacheInterceptor], //[],
  bootstrap: [AppComponent]
})
export class AppModule { }
