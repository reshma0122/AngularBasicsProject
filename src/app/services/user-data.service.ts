import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {

  constructor() { }

  usres = [
    {id:1,name:"Nazya",age:20},
    {id:2,name:"Rohit",age:25},
    {id:3,name:"Mayra",age:45},
    {id:4,name:"Anil",age:30},
    {id:5,name:"Ramesh",age:35}
  ]
  pushUsers(newUser:{id:any,name:any,age:any}){
    this.usres.push(newUser);
  }
}
