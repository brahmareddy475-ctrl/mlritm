import { Component, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services';

@Component({
  selector: 'app-examinationpage',
  templateUrl: './examinationpage.component.html',
  styleUrls: ['./examinationpage.component.css']
})
export class ExaminationpageComponent implements OnInit {

  constructor(private navbarService: NavbarService) { }
  loader: boolean = false;
  news: any[] = [];
  reviews: any = [];
  pager: any = {};
  pagedItems!: any[];
  raw: any[] = [];
  baseApiUrl = GlobalVariable.BASE_API_URL;
  ngOnInit() {
    this.loader = false;
    this.navbarService.getNews().subscribe(responseCategories => {
      this.news = responseCategories;
      this.loader = true;
      this.setPage(1);
    });
  }
  setPage(page: number) {
    if (page < 1 || page > this.pager.totalPages) {
      return;
    }
    this.pager = this.navbarService.getPager(this.news.length, page);
    this.pagedItems = this.news.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }
}
