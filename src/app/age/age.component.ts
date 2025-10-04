import { Component } from '@angular/core';

@Component({
  selector: 'app-age',
  templateUrl: './age.component.html',
  styleUrls: ['./age.component.css']
})
export class AgeComponent {
  age=0;
  isAdmin=false;;
  num1="";
  num2="";
  numbers=[12,4,67,89,33,20,768];
  names=["lisha","sneha","anju","anu" ];
  employees=[{eid:1,ename:"anju",eage:40},{eid:2,ename:"sneha",eage:30},{eid:3,ename:"anu",eage:25}];

  dayValue?:number;
  vowels?:string;
  
  adminTextColor="red";
  userTextColor="blue";
  colorVariable="green";
  sampleStyle={
    color:'purple',
    fontStyle:'italic',
    fontweight:'bold',
    border:'2px solid black'
  }
}
