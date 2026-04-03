import { AfterContentInit, AfterViewInit, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appHighlightht]',
})
export class Highlightht implements AfterViewInit{
  private readonly ele = inject(ElementRef)



  ngAfterViewInit(): void {
  console.log(this.ele.nativeElement);
  
  }




}
