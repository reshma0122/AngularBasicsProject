import { Component } from '@angular/core';

@Component({
  selector: 'app-root-check',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
title = 'welcome!!';
  num=5;
  isMarried=false;
  even=[2,4,6,8];
  student={id:1,name:"kate",age:10};
  avg=80.3;

//deafault avlue for the variables
fruit:string="";
marks:number=0;
isAdmin:boolean=false;
odd:number[]=[];
employee={};
//employee:object={};
avg2:number=0.0;
vegatables:any;

//Property Binding (ts to html) using {}
imgSrc="https://www.shutterstock.com/image-photo/ripe-mango-isolated-on-white-260nw-2500576635.jpg";
altString="No Image Found!!";
paraColor="orange";
imgWidth="200";
imgHeight="200";

passwrd="";
msg="welcome to angular";


isVisible=false;
toggleVisibility(){
  this.isVisible=!this.isVisible;
} 

//Event Binding using () (html to ts ...........without using function keyword using in angular)
btnClick(){
  alert("Button Clicked!!");    
}
changeColor(){
  this.paraColor="green"; 
}
originalColor(){
  this.paraColor="orange"; 
}

toggleUser(){
  this.isAdmin=!this.isAdmin;

}
btnClicked(message:string, score:number=0,event:Event){
  alert("Button Clicked!!"+ message);  
  console.log(score);
  console.log("Event type: "+ event.type);
  console.log("Event target: "+ event.target);
}


}
