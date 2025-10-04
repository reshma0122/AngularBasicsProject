import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  //@Input decorator is applied the varibale which is used to receive the data from parent component
@Input() inputMessage!:string;
outputMessage:string="Hello from Child Component";

//@output decorator is applied on instance of the variable which is used to send the data to parent component EventEmitter is used to send the data to parent component
@Output() 
outputEvent=new EventEmitter<string>();
sendMessageToParent(){
  this.outputEvent.emit(this.outputMessage);  
}

}
