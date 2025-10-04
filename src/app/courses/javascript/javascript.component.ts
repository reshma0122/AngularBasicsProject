import { Component } from '@angular/core';
import { EnrollService } from 'src/app/services/enroll.service';

@Component({
  selector: 'app-javascript',
  templateUrl: './javascript.component.html',
  styleUrls: ['./javascript.component.css']
})
export class JavascriptComponent {

  title = 'JavaScript';

  // onEnroll() {
  //   alert(`You have enrolled for ${this.title} course`);
  // }
    // inject dependency
    constructor(private es :EnrollService) {  }
    onEnroll() {
      this.es.onEnrollCommon(this.title);
    }

}
