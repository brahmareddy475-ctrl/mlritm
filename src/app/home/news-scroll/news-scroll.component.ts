import { Component, Input, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';

@Component({
  selector: 'app-news-scroll',
  templateUrl: './news-scroll.component.html',
  styleUrls: ['./news-scroll.component.css']
})
export class NewsScrollComponent implements OnInit {
  
  @Input() scroll: any[] = [];

  baseApiUrl = GlobalVariable.BASE_API_URL;
  
  constructor() { }
 
  
  ngOnInit() {
   
  
  }

}