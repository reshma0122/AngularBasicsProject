import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apidatafetch',
  templateUrl: './apidatafetch.component.html',
  styleUrls: ['./apidatafetch.component.css']
})
export class ApidatafetchComponent {

  constructor(private hc:HttpClient){

  }

  users:any=[];
  usersp:any=[];

  getAllUsers(){

    this.users=this.hc.get("https://api.github.com/users").subscribe((data) => {this.users=data} , (err) => {console.log("Something went wrong",err)});
    // console.log(this.users);

  }

  getAllUsersp(){

      this.hc.get("https://api.github.com/users").toPromise().then((data)=>{
        this.usersp=data
        console.log(this.usersp);
      }).catch((err) => {
        console.log("Something went werong",err);
        console.log("Inside catch block");
      });

  }
}
