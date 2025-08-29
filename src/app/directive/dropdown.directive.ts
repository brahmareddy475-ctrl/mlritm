import { Directive, ElementRef, HostBinding, HostListener, OnInit, Renderer2 } from '@angular/core';
import { SharedService } from './menu.service';

@Directive({
  selector: '[appDropdown]'
})
export class DropdownDirective implements OnInit{
  @HostBinding('class.dropdown') private ishovering: boolean | undefined;

  constructor(private el: ElementRef,
              private renderer: Renderer2 , private SharedService: SharedService) {
    // renderer.setElementStyle(el.nativeElement, 'backgroundColor', 'gray');
  }
  ngOnInit(){
    this.SharedService.menuData$.subscribe((data: boolean) =>{
      // console.log('data')
      // console.log(data)
      if(data === false){
        let part = this.el.nativeElement.querySelector('.dropdown-set');
        //this.renderer.setElementStyle(part, 'display', 'none');
        this.renderer.setAttribute(part, 'display', 'none');
        this.ishovering = false;
      }
    })
    
  }
  @HostListener('mouseover') onMouseOver() {
    let part = this.el.nativeElement.querySelector('.dropdown-set');
    //this.renderer.setElementStyle(part, 'display', 'block');
    this.renderer.setAttribute(part, 'display', 'block');
    this.ishovering = true;
    this.setHover(true)
  }

  @HostListener('mouseout') onMouseOut() {
    let part = this.el.nativeElement.querySelector('.dropdown-set');
    this.renderer.setAttribute(part, 'display', 'none');
    this.ishovering = false;
    this.setHover(false)
  }

  // @HostListener('document:click', ['$event']) clickout(event) {
  //   let part = this.el.nativeElement.querySelector('.dropdown-set');
  //   this.renderer.setElementStyle(part, 'display', 'block');
  //   this.ishovering = true;
  //   }

  setHover(data: boolean){
   //console.log(data)
   if(data === false){
    let part = this.el.nativeElement.querySelector('.dropdown-set');
    this.renderer.setAttribute(part, 'display', 'none');
    this.ishovering = false;
   }
  }
}