import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appToggleVisibility]'
})
export class ToggleVisibilityDirective {

  constructor(private el:ElementRef) {
    this.el.nativeElement.style.backgroundColor='yellow';
    this.el.nativeElement.style.color='blue';   
  }

  @HostListener('mouseover')
    onMouseOver(){
    this.el.nativeElement.style.backgroundColor='black';
    this.el.nativeElement.style.color='white';   
    }

  @HostListener('mouseout')
    onMouseOut(){
    this.el.nativeElement.style.backgroundColor='red';
    this.el.nativeElement.style.color='yellow';   
    } 
}
