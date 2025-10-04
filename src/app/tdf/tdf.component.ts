import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-tdf',
  templateUrl: './tdf.component.html',
  styleUrls: ['./tdf.component.css']
})
export class TdfComponent {

    customerName: any;
    terms: any;
    customerType: any;
    description: any;

    customerDetails ={name:'', type:'', terms:'', desc:''};

    customersArray: any = [];

    add(customerForm: NgForm) {
      this.customersArray.push(customerForm.value);
      console.log(this.customersArray);
      customerForm.reset();
      // this.customerName = customerForm.value.custname;
      // this.customerType = customerForm.value.type;
      // this.terms = customerForm.value.terms;
      // this.description = customerForm.value.comments;
      // console.log(this.customerName);
      // console.log(customerForm);
      // this.customerDetails.name = customerForm.value.custname;
      // this.customerDetails.type = customerForm.value.type;
      // this.customerDetails.terms = customerForm.value.terms;
      // this.customerDetails.desc = customerForm.value.comments;
      
    }

    loaddata(customerForm: NgForm) {  
      customerForm.setValue({
        custname: 'sample',
        type: 'Premium',
        terms: true,
        comments: 'sample'
      });
      
    }

}
