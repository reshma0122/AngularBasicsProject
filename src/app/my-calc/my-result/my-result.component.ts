import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-my-result',
  templateUrl: './my-result.component.html',
  styleUrls: ['./my-result.component.css']
})
export class MyResultComponent implements OnChanges, OnInit {
  @Input()
  num1!: number;

  @Input()
  num2!: number;

  // result =this.num1 + this.num2;

  @Output()

  resultEvent= new EventEmitter<number>();


  result=0;
  ngOnChanges(changes: SimpleChanges): void {
    this.result = this.num1 + this.num2;
  }

  ngOnInit(): void {
    this.result = 0;
  }

  sendResult(){
    this.resultEvent.emit(this.result);
  }
}
