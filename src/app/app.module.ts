import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { HomeComponent } from './home/home.component';
import { ProductComponent } from './product/product.component';
import { BrandComponent } from './brand/brand.component';
import { CartComponent } from './cart/cart.component';
import { CartItemComponent } from './cart-item/cart-item.component';
import { PaymentMethodComponent } from './payment-method/payment-method.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { DiscountComponent } from './discount/discount.component';
import { ConditionComponent } from './condition/condition.component';
import { PrivatePolicyComponent } from './private-policy/private-policy.component';
import { ProfileComponent } from './profile/profile.component';
import { DashboardUserComponent } from './dashboard-user/dashboard-user.component';
import { PurchaseHistoryComponent } from './purchase-history/purchase-history.component';
import { WhishlistComponent } from './whishlist/whishlist.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    LoginComponent,
    RegisterComponent,
    MainLayoutComponent,
    AuthLayoutComponent,
    HomeComponent,
    ProductComponent,
    BrandComponent,
    CartComponent,
    CartItemComponent,
    PaymentMethodComponent,
    AboutComponent,
    ContactComponent,
    DiscountComponent,
    ConditionComponent,
    PrivatePolicyComponent,
    ProfileComponent,
    DashboardUserComponent,
    PurchaseHistoryComponent,
    WhishlistComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
