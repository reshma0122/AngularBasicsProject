import { Component, OnInit } from '@angular/core';
import { Form, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-rf',
  templateUrl: './rf.component.html',
  styleUrls: ['./rf.component.css']
})
export class RfComponent implements OnInit {

  loanForm!:FormGroup;

  ngOnInit(): void {
    this.loanForm=new FormGroup({'loanname':new FormControl('',[Validators.required]),'loandescription':new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(10)])});
  }

  getLoanDetails(){
    console.log(this.loanForm.value);

   let loanDetails = this.loanForm.value;
    
  }

  get loanname() {
    return this.loanForm.get('loanname');
  }

  get loandescription() {
    return this.loanForm.get('loandescription');
  }

  submitForm() {
    if (this.loanForm.valid) {
      console.log('Form Submitted!', this.loanForm.value);
    } else {
      console.log('Form is invalid');
      this.loanForm.markAllAsTouched(); // Mark all fields as touched to show validation errors
    }
  }
}
