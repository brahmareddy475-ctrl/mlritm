import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-gallery-details',
  templateUrl: './gallery-details.component.html',
  styleUrls: ['./gallery-details.component.css']
})
export class GalleryDetailsComponent implements OnInit {

  baseApiUrl = GlobalVariable.BASE_API_URL;
  page: any;
  selectedImage:any;
  images: any;
  gallery_types: any;
  gallery_type: any;
  keywords: any;
  description: any;
  actionsSubscription: Subscription | undefined;
  routeSubs: Subscription | undefined;
  metatitle: any;
  params: any;
  loader: boolean = false;
  pageshow: any;
  tagName: any;
  status: any = 'success';
  message: any;
  loading: boolean = true
onLoad() {
    this.loading = false;
}
  constructor(private footerlinkservice: NavbarService, private route: ActivatedRoute,
    private meta: Meta, private title: Title, private router: Router
  ) { }

  ngOnInit() {

    this.actionsSubscription = this.route.params.subscribe(

      (params: any) => {
        this.metatitle = params['slug'];
        //console.log(this.metatitle)
        this.loader = false;
        this.footerlinkservice
          .getImageDetails(this.metatitle)
          .subscribe(response => {
            this.page = response;
            this.images = this.page[0]
            this.gallery_types = this.page[1]
            this.gallery_type = this.page[2]
            this.loader = true;
            if (this.page[1].length) {
              this.metatitle = this.page[1][0].meta_title;
              this.keywords = this.page[1][0].meta_keywords;
              this.description = this.page[1][0].meta_description
            }
            this.title.setTitle(this.metatitle);
            let attributeSelector: string = 'name="keywords"';
            let attributeSelector1: string = 'name="description"';
            this.meta.removeTag(attributeSelector);
            this.meta.removeTag(attributeSelector1);
            this.meta.addTags([
              {
                name: 'keywords', content: this.keywords
              },
              {
                name: 'description', content: this.description
              },
            ], true)

          }, error => {
            this.status = "error";
            this.message = <any>error;
            this.loader = true;
          })
      }
    );
  }

  getRoute(event: { target: { tagName: string; getAttribute: (arg0: string) => any; }; }) {
    //console.log(event)

    if (event.target.tagName.toLowerCase() === 'a') {
      const link = event.target.getAttribute('class');
      if (link) {
        this.router.navigate([link]);
      }
      // console.log(link)
    }
  }


  setSelectedImage(image: any){
    this.loading = true;
    this.selectedImage= image;	
 }

 navigate(forward: any){
  console.log(forward)
  var index = this.images.indexOf(this.selectedImage)+(forward ? 1: -1);
  if(index >= 0 && index < this.images.length){
    this.loading = true;
     this.selectedImage = this.images[index];	
  }
}
  
}