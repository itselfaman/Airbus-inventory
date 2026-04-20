import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { GetProductByCategoryComponent } from './get-product-by-category/get-product-by-category.component';
import { GetAllProductsComponent } from './get-all-products/get-all-products.component';
import { AddProductComponent } from './add-product/add-product.component';
import { UpdateProductComponent } from './update-product/update-product.component';
import { MainNavComponent } from './main-nav/main-nav.component';
import { SuccessfulDialogComponent } from './successful-dialog/successful-dialog.component';
import { UnSuccessfulDialogComponent } from './un-successful-dialog/un-successful-dialog.component';

import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { ProductService } from './services/product.service';
import { AuthenticationServiceService } from './services/authentication-service.service';
import { RouterService } from './services/router.service';
import { CanActivateRouteGuard } from './can-activate-guard';

import { FlexLayoutModule } from '@angular/flex-layout';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { Ng2OrderModule } from 'ng2-order-pipe';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { LayoutModule } from '@angular/cdk/layout';

const routes: Routes = [
{ path: 'login', component: LoginPageComponent },
{ path: 'dashboard', component: GetAllProductsComponent, canActivate: [CanActivateRouteGuard] },
{ path: 'productByCategory', component: GetProductByCategoryComponent, canActivate: [CanActivateRouteGuard] },
{ path: 'getAllProducts', component: GetAllProductsComponent, canActivate: [CanActivateRouteGuard] },
{ path: 'add', component: AddProductComponent, canActivate: [CanActivateRouteGuard] },
{ path: 'update', component: UpdateProductComponent, canActivate: [CanActivateRouteGuard] },
{ path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
declarations: [
AppComponent,
LoginPageComponent,
DashboardComponent,
GetProductByCategoryComponent,
GetAllProductsComponent,
AddProductComponent,
UpdateProductComponent,
MainNavComponent,
SuccessfulDialogComponent,
UnSuccessfulDialogComponent
],
imports: [
BrowserModule,
BrowserAnimationsModule,
RouterModule.forRoot(routes),
FormsModule,
ReactiveFormsModule,
HttpClientModule,
FlexLayoutModule,
Ng2SearchPipeModule,
Ng2OrderModule,
MatToolbarModule,
MatSidenavModule,
MatIconModule,
MatListModule,
MatButtonModule,
MatFormFieldModule,
MatSelectModule,
MatInputModule,
MatCardModule,
MatDialogModule,
LayoutModule
],
providers: [
ProductService,
AuthenticationServiceService,
RouterService
],
bootstrap: [AppComponent]
})
export class AppModule { }
