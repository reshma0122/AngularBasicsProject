import { Component } from '@angular/core';

@Component({
  selector: 'app-my-calc',
  templateUrl: './my-calc.component.html',
  styleUrls: ['./my-calc.component.css']
})
export class MyCalcComponent {
  num1!: number;
  num2!: number;
  
  getResult(result:any){

    console.log("Result from child",result);
  }
}
