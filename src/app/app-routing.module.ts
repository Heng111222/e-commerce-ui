// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { authGuard } from './auth/auth.guard';
import { guestGuard } from './auth/guest.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { HomeComponent } from './home/home.component';
import { ProductComponent } from './product/product.component';
import { CartComponent } from './cart/cart.component';
import { BrandComponent } from './brand/brand.component';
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
const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Protected pages → nested inside MainLayout
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'product', component: ProductComponent },
      { path: 'cart', component: CartComponent },
      { path: 'cart_item', component: CartItemComponent},
      { path: 'payment_method', component: PaymentMethodComponent},
      { path: 'brand', component: BrandComponent },
      { path: 'about', component: AboutComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'discount', component: DiscountComponent },
      { path: 'condition', component: ConditionComponent },
      { path: 'private_policy', component: PrivatePolicyComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'dashboard_user', component: DashboardUserComponent },
      { path: 'purchase_history', component: PurchaseHistoryComponent },
      { path: 'whishlist', component: WhishlistComponent}
    ]
  },

  // Auth pages → nested inside AuthLayout
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent }
    ]
  },

  // Wildcard
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
