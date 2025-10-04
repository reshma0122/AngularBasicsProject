import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SideComponent } from './side/side.component';
import { MainComponent } from './main/main.component';
import { ContactModule } from './contact/contact.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AgeComponent } from './age/age.component';
import { CustomHighlightDirective } from './custom-highlight.directive';
import { ToggleVisibilityDirective } from './toggle-visibility.directive';
import { PipesComponent } from './pipes/pipes.component';
import { SquarePipe } from './square.pipe';
import { ParentComponent } from './parent/parent.component';
import { ChildComponent } from './parent/child/child.component';
import { MyCalcComponent } from './my-calc/my-calc.component';
import { MyResultComponent } from './my-calc/my-result/my-result.component';
import { StudentFilterComponent } from './student-filter/student-filter.component';
import { NameFilterPipe } from './name-filter.pipe';
import { LoanComponent } from './loan/loan.component';
import { EditLoanComponent } from './loan/edit-loan/edit-loan.component';
import { AddLoanComponent } from './loan/add-loan/add-loan.component';
import { ProductComponent } from './product/product.component';
import { ProductDetailsComponent } from './product/product-details/product-details.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { PaymentsModule } from './payments/payments.module';
import { TdfComponent } from './tdf/tdf.component';
import { RfComponent } from './rf/rf.component';
import { CoursesModule } from './courses/courses.module';
import { UserInfoComponent } from './user-info/user-info.component';
import { ObservablesComponent } from './observables/observables.component';
import { ApidatafetchComponent } from './apidatafetch/apidatafetch.component';
import { HttpClientModule  } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    SideComponent,
    MainComponent,
    AgeComponent,
    CustomHighlightDirective,
    ToggleVisibilityDirective,
    PipesComponent,
    SquarePipe,
    ParentComponent,
    ChildComponent,
    MyCalcComponent,
    MyResultComponent,
    StudentFilterComponent,
    NameFilterPipe,
    LoanComponent,
    EditLoanComponent,
    AddLoanComponent,
    ProductComponent,
    ProductDetailsComponent,
    PagenotfoundComponent,
    TdfComponent,
    RfComponent,
    UserInfoComponent,
    ObservablesComponent,
    ApidatafetchComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ContactModule,
    FormsModule,
    PaymentsModule,
    ReactiveFormsModule,
    CoursesModule,
    HttpClientModule 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
