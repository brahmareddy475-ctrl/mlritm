import { Component, HostListener, Input, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  @Input() categories: any[] = [];
  
  baseApiUrl = GlobalVariable.BASE_API_URL;
  constructor(private navbarService: NavbarService) { 
    
  }
  scroll: any[] = [];
  scroll1: any[] = [];

  ngOnInit() {
    this.navbarService.getMenus().subscribe((responseCategories: any[]) => this.categories = responseCategories);
    this.navbarService.getScroll().subscribe((responseCategories: any[]) => this.scroll = responseCategories);
    this.navbarService.getplacementScroll().subscribe((responseCategories: any[]) => this.scroll1 = responseCategories);

  }
  public clickedOutside(event: any) {
    console.log(event)
    // this.isVisible = false;
    // this._focusBack = true;
     //this.dropdownClosed.emit();
  }
  
  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    let element = document.querySelector('.navbar') as HTMLElement;
    if (window.pageYOffset > element.clientHeight) {
      element.classList.add('navbar-inverse');
    } else {
      element.classList.remove('navbar-inverse');
    }
  }

}
