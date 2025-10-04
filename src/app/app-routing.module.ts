import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SideComponent } from './side/side.component';
import { MainComponent } from './main/main.component';
import { LoanComponent } from './loan/loan.component';
import { AddLoanComponent } from './loan/add-loan/add-loan.component';
import { EditLoanComponent } from './loan/edit-loan/edit-loan.component';
import { ProductComponent } from './product/product.component';
import { ProductDetailsComponent } from './product/product-details/product-details.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { TdfComponent } from './tdf/tdf.component';
import { RfComponent } from './rf/rf.component';
import { CourseDisplayComponent } from './courses/course-display/course-display.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { ObservablesComponent } from './observables/observables.component';
import { ApidatafetchComponent } from './apidatafetch/apidatafetch.component';

const routes: Routes = [
  {path: 'header', component: HeaderComponent},
  {path: 'side', component: SideComponent},
  {path: 'main', component: MainComponent},
  {path: 'footer', component: FooterComponent},
  {path: 'loan', children: [
    {path: '', component: LoanComponent},
    {path: 'addloan', component: AddLoanComponent},
    {path: 'editloan', component: EditLoanComponent}
  ]  },
  {path: 'products', 
      children: [
        {path: '', component: ProductComponent},
        {path: ':pid/:pname/:pprice', component: ProductDetailsComponent},
      ]
  },
  { path: 'payments', loadChildren: () => import('./payments/payments.module').then(m => m.PaymentsModule) },
  { path: 'tdf', component: TdfComponent},
  { path: 'rf', component: RfComponent}, 
  { path: 'courses-display', component: CourseDisplayComponent},
  { path: 'userInfo', component: UserInfoComponent},
  { path: 'observables', component: ObservablesComponent},
  { path: 'apidatafetch', component:ApidatafetchComponent},
  {path: '**', component: PagenotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
