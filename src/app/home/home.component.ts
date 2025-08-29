import { Component, OnInit } from '@angular/core';
import { GlobalVariable } from '../path/global';
import { NavbarService } from '../services/navbar.service';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  baseApiUrl = GlobalVariable.BASE_API_URL;
  placements: any;
  placementsData: any;
  data: any;
  events: any;
  showDialog = true;
  calender: any[] = [];
  ourRecruiters: any[] = [];
  testimonials: any[] = [];
  packages: any[] = [];
  hero: any;
  constructor(private navbarService: NavbarService, private dataservice: DataService) {
    
    this.navbarService.getCampusPlacements().subscribe((responseCategories:any[]) => {
      if (responseCategories) {
        this.data = responseCategories;
        this.placements = this.data[0];
        this.events = this.data[1];
        this.calender = this.data[2];
        this.ourRecruiters = this.data[3];
        this.testimonials = this.data[4];
        this.packages = this.data[5];
        this.placementsData = this.data[6];
      }
    });
  }

  ngOnInit() {

  }
  showDialogbox() {
    this.showDialog = false;
  }

}
