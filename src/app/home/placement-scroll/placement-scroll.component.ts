import { Component,Input,Output } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';

@Component({
  selector: 'app-placement-scroll',
  templateUrl: './placement-scroll.component.html',
  styleUrls: ['./placement-scroll.component.css']
})
export class PlacementScrollComponent {
@Input() scroll1: any[] = [];

  baseApiUrl = GlobalVariable.BASE_API_URL;
  
  constructor() { }
 
  
  ngOnInit() {
   
  
  }
}
