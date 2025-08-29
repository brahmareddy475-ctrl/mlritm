import { Component, OnInit } from '@angular/core';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-awards-recognition',
  templateUrl: './awards-recognition.component.html',
  styleUrls: ['./awards-recognition.component.css']
})
export class AwardsRecognitionComponent implements OnInit {
  awardsRecognition: any;
  loader: boolean = false;
  constructor(private navbarService: NavbarService) { }

  ngOnInit() {
    this.loader = false;
    this.navbarService.awards().subscribe(responseCategories => {
      this.awardsRecognition = responseCategories;
      this.loader = true;
    });
  }

}
