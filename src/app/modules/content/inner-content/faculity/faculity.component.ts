import { Component, Input, OnInit } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';

@Component({
  selector: 'app-faculity',
  templateUrl: './faculity.component.html',
  styleUrls: ['./faculity.component.css']
})
export class FaculityComponent  implements OnInit {
  baseApiUrl = GlobalVariable.BASE_API_URL;
  @Input() faculty: any[] = [];
  @Input() pageshow: any;
  selectedImage: any;
  display: any;
  edu: any[] = [];
  higheducation: '' | undefined;
  i: any;
 

  constructor() { }

  ngOnInit() {
    // console.log('sdfadsf',this.faculty)
    // for (let i = 0; i < this.faculty.length; i++) {
    //   this.higheducation= '';
    //   if ((this.faculty[i].education)) {
    //     for (let j = 0; j < this.faculty[i].education.length; j++) {
    //        if (this.faculty[i].education[j].level == 'PostGraduate') {
    //         this.higheducation = this.faculty[i].education[j].qualification
    //         //console.log('data', this.higheducation);
    //         break;
    //       }
    //       else if (this.faculty[i].education[j].level == 'UnderGraduate') {
    //         this.higheducation = this.faculty[i].education[j].qualification
    //         //console.log('data', this.higheducation);
    //         break;
    //       }
    //       else {
    //         this.higheducation = this.faculty[i].education[j].qualification
    //         //console.log('data', this.higheducation);
    //         break;
    //       }
    //     }
       
    
    //     this.edu.push(this.higheducation)
   
    //   }
    // }
    // console.log('data',this.edu)

  }
  setSelectedfaculty(post: any) {
    this.selectedImage = post;
  }

  onCloseHandled() {
    this.display = 'none';
  }

  openModal() {
    this.display = 'block';
  }

}
