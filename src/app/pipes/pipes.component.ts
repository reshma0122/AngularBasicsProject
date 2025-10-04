import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  templateUrl: './pipes.component.html',
  styleUrls: ['./pipes.component.css']
})
export class PipesComponent {
  message: string = "Welcome to Angular Pipes!";
  numbers = [1,2,3,4,5,6,7,8,9,0];
  amount: number = 1234567.89345678;
  today: Date = new Date();
  numberInput: number = 0;
}
