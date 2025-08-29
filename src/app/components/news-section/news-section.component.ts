import { Component, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-news-section',
  templateUrl: './news-section.component.html',
  styleUrls: ['./news-section.component.css']
})
export class NewsSectionComponent implements OnInit {
  calender: any[] = [];
  data: any[] = [];
  public now: Date = new Date();
  arrayData: any[] = [];
  pdf:any;
  baseApiUrl = GlobalVariable.BASE_API_URL;

  constructor(private navbarService: NavbarService) {

  }

  ngOnInit() {
    this.navbarService.getCampusPlacements().subscribe(responseCategories => {
      this.data = responseCategories;
      this.calender = this.data[2];
      // console.log(this.calender)
      for (let i = 0; i < this.calender.length; ++i) {
        let date1 = this.now;
        let date2 = new Date(this.calender[i].event_date)

        let diffInMs = date2.valueOf() - date1.valueOf();
        let diffInHours: number = diffInMs / 1000 / 60 / 60;
        let diffDatess = diffInHours / 24 + 1
        var diff = (date2.getTime() - date1.getTime());
        var diffDays = Math.ceil(diff / (1000 * 3600 * 24));
        // console.log(diffDays)
        if (0 < diffDays) {
          this.arrayData.push({ page: this.calender[i].page, event_date: this.calender[i].event_date, value: diffDays, post_title: this.calender[i].post_title, attachments: this.calender[i].attachments , url_name: this.calender[i].url_name, is_url: this.calender[i].is_url, taget: this.calender[i].taget, guid: this.calender[i].guid});
        }
        else {
          this.arrayData.push({page: this.calender[i].page,event_date: this.calender[i].event_date, post_title: this.calender[i].post_title, attachments: this.calender[i].attachments ,url_name: this.calender[i].url_name, is_url: this.calender[i].is_url, taget: this.calender[i].taget, guid: this.calender[i].guid});
        }
        // 'taget','is_url','url_name'

        // this.diffDatess = diffInHours / 24 + 1
        // this.form.patchValue({ 'total_leave_days': this.diffDatess });

      }
      // console.log(this.arrayData);
    });

  }

}
