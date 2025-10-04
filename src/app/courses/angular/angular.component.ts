import { Component } from '@angular/core';
import { EnrollService } from 'src/app/services/enroll.service';

@Component({
  selector: 'app-angular',
  templateUrl: './angular.component.html',
  styleUrls: ['./angular.component.css']
})
export class AngularComponent {
  title = 'Angular';

  // onEnroll() {
  //   alert(`You have enrolled for ${this.title} course`);
  // }
  // inject dependency
  constructor(private es :EnrollService) {  }
  onEnroll() {
    this.es.onEnrollCommon(this.title);
  }
}
