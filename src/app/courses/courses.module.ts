import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseDisplayComponent } from './course-display/course-display.component';
import { JavascriptComponent } from './javascript/javascript.component';
import { AngularComponent } from './angular/angular.component';
import { ReactComponent } from './react/react.component';



@NgModule({
  declarations: [
    CourseDisplayComponent,
    JavascriptComponent,
    AngularComponent,
    ReactComponent
  ],
  exports: [
    CourseDisplayComponent,
    JavascriptComponent,
    AngularComponent,
    ReactComponent
  ],
  imports: [
    CommonModule
  ]
})
export class CoursesModule { }
