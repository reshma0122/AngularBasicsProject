import { Component } from '@angular/core';
import { UserDataService } from '../services/user-data.service';

@Component({
  selector: 'app-user-info',
  templateUrl: './user-info.component.html',
  styleUrls: ['./user-info.component.css']
})
export class UserInfoComponent {

  userInfo:any=[];
  id:any="";
  name:any="";
  age:any="";
  constructor(private userData:UserDataService){}
  getUserDataFromService(){
    this.userInfo=this.userData.usres;
    console.log(this.userInfo);
  }

  addNewUser(){
    this.userData.pushUsers({
      id: this.id,
      name: this.name,
      age: this.age
    });
  
  }

}
