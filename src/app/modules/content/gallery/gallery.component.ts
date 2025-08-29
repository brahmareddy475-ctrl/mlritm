import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  baseApiUrl = GlobalVariable.BASE_API_URL;
  loader: boolean = false;
  filterBy?: string = 'all'
  images: any;
  selectedImage: any;
  gallery_types:any;
  gallerys:any;
  @Output() selectedEvent: EventEmitter<any> = new EventEmitter<any>();
  constructor(private imageService: NavbarService) { }
 

  ngOnInit() {
    this.loader = false;
    this.imageService.getImages().subscribe((responseCategories: any[]) => {
      this.images = responseCategories;
      this.gallerys = this.images[0];
     // this.gallerys = this.images[1]
      //console.log(this.gallerys);
      this.loader = true;
    });
  }
}
