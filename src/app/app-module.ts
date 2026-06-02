import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { ProductsModule } from './features/products/products-module';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    ProductsModule,
  ],
  bootstrap: [App],
})
export class AppModule {}