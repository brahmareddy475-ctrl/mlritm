import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { GlobalVariable } from 'src/app/path/global';
import { NavbarService } from 'src/app/services/navbar.service';

@Component({
  selector: 'app-inner-content',
  templateUrl: './inner-content.component.html',
  styleUrls: ['./inner-content.component.css']
})
export class InnerContentComponent implements OnInit {
  baseApiUrl = GlobalVariable.BASE_API_URL;
  page: any;
  pages: any;
  subPost: any;
  keywords: any;
  description: any;
  actionsSubscription: Subscription | undefined;
  routeSubs: Subscription | undefined;
  metatitle: any;
  params: any;
  loader: boolean = false;
  sidemenu: boolean = false;
  sidedata: any;
  pageshow: any;
  slug: any;
  status: any = 'success';
  message: any;
  LibraryData: any;
  ProfessionalSocieties: any;
  outComeBased:any;
  constructor(private footerlinkservice: NavbarService, private route: ActivatedRoute,
    private meta: Meta, private title: Title, private router: Router
  ) { }

  ngOnInit() {
    this.LibraryData = [
      {
        "guid": "library",
        "post_title": "Library",

      },
      {
        "guid": "library-services-and-facilities",
        "post_title": "Library Services and Facilities ",

      },
      {
        "guid": "library-rules-and-regulations",
        "post_title": "Library Rules and Regulations",

      },
      {
        "guid": "online-journals",
        "post_title": "Online Journals",

      },
      {
        "guid": "internet-links",
        "post_title": "Internet Links ",

      },
      {
        "guid": "library-staff",
        "post_title": "Library Staff",

      },
      {
        "guid": "library-timings",
        "post_title": "Library Timings ",

      },
    ]
    this.ProfessionalSocieties = [
      {
        "guid": "professional-societies",
        "post_title": "Professional Societies",

      },
      {
        "guid": "chapters-acce",
        "post_title": "Chapters ACCE",

      },
      {
        "guid": "chapters-csi",
        "post_title": "Chapters CSI",

      },
      {
        "guid": "chapters-acm",
        "post_title": "Chapters ACM",

      },
      {
        "guid": "chapters-iase",
        "post_title": "Chapters IASE",

      },
      {
        "guid": "chapters-ice",
        "post_title": "Chapters ICE",

      },
      {
        "guid": "chapters-ieee",
        "post_title": "Chapters IEEE",

      },
      {
        "guid": "chapters-iete",
        "post_title": "Chapters IETE",

      },
      {
        "guid": "chapters-sae",
        "post_title": "Chapters SAE",

      },
    ]


    this.actionsSubscription = this.route.params.subscribe(

      (params: any) => {
        this.slug = params['slug'];
        let liberaryDAta = this.LibraryData.find((x: { guid: any; }) => x.guid === this.slug);
        let professionalSocieties = this.ProfessionalSocieties.find((x: { guid: any; }) => x.guid === this.slug);
        if (liberaryDAta !== undefined) {
          this.sidemenu = true;
          this.sidedata = this.LibraryData || this.ProfessionalSocieties
        }
        else if (professionalSocieties !== undefined) {
          this.sidemenu = true;
          this.sidedata = this.ProfessionalSocieties
        }
        else {
          this.sidemenu = false;
        }
        this.metatitle = params['slug'];
        this.status = "success";
        this.loader = false;        
        this.footerlinkservice
          .getPages(this.slug)
          .subscribe((response: any) => {            
            this.page = response;
            this.pages = this.page[0];      
            this.subPost = this.page[2];
            this.outComeBased=this.page[3];
            this.pageshow = this.page[4];
            // console.log('anil',this.pageshow)
            // console.log('anil123',this.pages)
            this.loader = true;
            //console.log(this.loader)

            // localStorage.setItem('sasi', JSON.stringify(this.pag));
            // this.pagd = localStorage.getItem("sasi");
            // this.pages = JSON.parse(this.pagd);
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

          }, (error: any) => {
            //console.log(<any>error);
            console.log(error);
            this.status = "error";
            this.message = <any>error;
            this.loader = true;
            // setTimeout(()=>{  
            //   this.status = false;
            // },3000);
          })
      }
    );
  }

  getRoute(event: any) {
    //console.log(event)

    if (event.target.tagName.toLowerCase() === 'a') {
      const link = event.target.getAttribute('class');
      if (link) {
        this.router.navigate([link]);
      }
      // console.log(link)
    }
  }


}
