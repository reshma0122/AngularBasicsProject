import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nameFilter',
  pure:false
})
export class NameFilterPipe implements PipeTransform {

  transform(s:any, filterText :any): any {
    var filteredStudents=[];
    
    if(filterText=='' || filterText==null){
      return s; 
    }
    else{
    for(let student of s){
      if(student.name.toLowerCase().indexOf(filterText.toLowerCase())!=-1 || 
      student.course.toLowerCase().indexOf(filterText.toLowerCase())!=-1 || 
      student.gender.toLowerCase().indexOf(filterText.toLowerCase())!=-1)
      {
        filteredStudents.push(student);
      }
    }
  }
    return filteredStudents;
}   

}
