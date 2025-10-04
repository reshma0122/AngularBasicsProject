import { Component } from '@angular/core';
import { generate } from 'rxjs';

@Component({
  selector: 'app-student-filter',
  templateUrl: './student-filter.component.html',
  styleUrls: ['./student-filter.component.css']
})
export class StudentFilterComponent {
  filterText:any='';

  students:any[]=[
    {name:'John',course :'Angular',marks:80,dob:new Date('12-13-1995'),gender:"Male"},
    {name:'Smith',course :'React',marks:70,dob:new Date('12-8-1997'),gender:"Male"},
    {name:'Mary',course :'Vue',marks:60,dob:new Date('11-13-1995'),gender:"Female"},
    {name:'Nancy',course :'Angular',marks:90,dob:new Date('10-13-1995'),gender:"Female"},
    {name:'David',course :'React',marks:40,dob:new Date('9-13-1992'),gender:"Male"}
  ]

  addStudent(){
    this.students.push({name:'Amit',course :'React',marks:0,dob:new Date('1-1-2000'),gender:"Male"});
  }

}
