import { Component, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';
import { DataService } from 'src/app/services/data.service';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-campus-events-calendar',
  templateUrl: './campus-events-calendar.component.html',
  styleUrls: ['./campus-events-calendar.component.css']
})
export class CampusEventsCalendarComponent implements OnInit {
  baseApiUrl = GlobalVariable.BASE_API_URL;
data:any;
calender:any;
loader: boolean = false;
  constructor(private navbarService: NavbarService , private dataservice:DataService) {
  }
  ngOnInit() {
    if( this.dataservice.calenders){
      this.loader = true;
      //console.log('anil')
      this.calender = this.dataservice.calenders;
    }
    else{
      this.navbarService.getCampusPlacements().subscribe(responseCategories => {
        this.data = responseCategories
        this.loader = true;
        this.calender = this.data[2]
      });
    }
  }

  ngOnDestroy() { 
  }

}
