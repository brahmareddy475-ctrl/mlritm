import { Component, Input, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';

@Component({
  selector: 'app-handbook',
  templateUrl: './handbook.component.html',
  styleUrls: ['./handbook.component.css']
})
export class HandbookComponent implements OnInit {
  @Input() handbook: any[] = [];
  @Input() pageshow: any[] = [];
  baseApiUrl = GlobalVariable.BASE_API_URL;
  constructor() { }
  ngOnInit() {
  }

}
