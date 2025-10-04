import { Component } from '@angular/core';
import { EnrollService } from 'src/app/services/enroll.service';

@Component({
  selector: 'app-react',
  templateUrl: './react.component.html',
  styleUrls: ['./react.component.css']
})
export class ReactComponent {
  title = 'React';

  // onEnroll() {
  //   alert(`You have enrolled for ${this.title} course`);
  // } 
  // inject dependency
  constructor(private es :EnrollService) {  }
  onEnroll() {
    this.es.onEnrollCommon(this.title);
  }
}
