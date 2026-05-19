import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { NewArrivalsComponent } from './components/new-arrivals/new-arrivals';
import { ProductDetailComponent } from './components/product-detail/product-detail';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/login/register';
import { DashboardComponent } from './components/dashboard/dashboard';
import { DashboardHomeComponent } from './components/dashboard/dashboard-home/dashboard-home';
import { ProfileComponent } from './components/account/profile/profile';
import { OrdersComponent } from './components/account/orders/orders';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

import { AddProductComponent } from './components/dashboard/add-product/add-product';
import { ManageAttributesComponent } from './components/dashboard/manage-attributes/manage-attributes';
import { RolesPermissionsComponent } from './components/dashboard/roles-permissions/roles-permissions';
import { ManageUsersComponent } from './components/dashboard/manage-users/manage-users';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'nouveautes', component: NewArrivalsComponent },
  { path: 'femme', component: NewArrivalsComponent, data: { category: 'Femme' } },
  { path: 'homme', component: NewArrivalsComponent, data: { category: 'Homme' } },
  { path: 'accessoires', component: NewArrivalsComponent, data: { category: 'Accessoires' } },
  { path: 'produit/:id', component: ProductDetailComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: DashboardHomeComponent },
      { path: 'add-product', component: AddProductComponent, canActivate: [roleGuard(['ADMIN', 'SUPER_ADMIN', 'MODERATEUR'])] },
      { path: 'manage-attributes', component: ManageAttributesComponent, canActivate: [roleGuard(['ADMIN', 'SUPER_ADMIN'])] },
      { path: 'roles-permissions', component: RolesPermissionsComponent, canActivate: [roleGuard(['SUPER_ADMIN'])] },
      { path: 'users', component: ManageUsersComponent, canActivate: [roleGuard(['ADMIN', 'SUPER_ADMIN'])] }
    ]
  },
  {
    path: 'account',
    canActivate: [authGuard],
    children: [
      { path: 'profile', component: ProfileComponent },
      { path: 'orders', component: OrdersComponent },
      { path: '', redirectTo: 'profile', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
