import { Component, Input, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';

@Component({
  selector: 'app-placement',
  templateUrl: './placement.component.html',
  styleUrls: ['./placement.component.css']
})
export class PlacementComponent implements OnInit {

  @Input()
  placements!: any[];
  @Input() ourRecruiters: any;
  @Input() testimonials: any;
  @Input() packages: any;
  @Input() placementsData: any;
  // TopPlacements: any[] = [];
  constructor() { }
  private itemsInRow = 2;
  baseApiUrl = GlobalVariable.BASE_API_URL;
  itemInRowRange = Array.from(Array(this.itemsInRow).keys());

  ngOnInit() {
    console.log(this.itemInRowRange)
    // this.TopPlacements = [
    //   "Tech Mahendra",
    //   "Capgemini",
    //   "Virtusa Polaris",
    //   "Tek Systems",
    //   "Emphasis",
    //   "Prolifics",
    //   "Cyient",
    //   "NTT Data",
    //   "NCR Corporation",
    //   "Just Dial"
    // ]
  }

}
