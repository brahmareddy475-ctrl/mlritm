import { Component, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-success-stories',
  templateUrl: './success-stories.component.html',
  styleUrls: ['./success-stories.component.css']
})
export class SuccessStoriesComponent implements OnInit {
  baseApiUrl = GlobalVariable.BASE_API_URL;
  stories: any;
  categories:any;
  constructor(private navbarService: NavbarService) { }

  ngOnInit() {
    this.navbarService.getSuccessStories().subscribe((responseCategories: any[]) => {
      this.stories = responseCategories[0];
      this.categories = responseCategories[1];
    });
  }

}
