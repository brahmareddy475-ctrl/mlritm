import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import * as _ from 'underscore';
import { GlobalVariable } from '../path/global';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NavbarService {

  private baseApiUrl = GlobalVariable.BASE_API_URL;
  constructor(private http: HttpClient) { }

  getMenus() : Observable<any[]> {
      return this.http.get<any[]>(this.baseApiUrl + 'api/v1/menus');
          //.map((response: Response) => response.json());
  }

  getScroll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseApiUrl + 'api/v1/news_scrolling');
      //  .map((response: Response) => response.json());
  }
  getplacementScroll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseApiUrl + 'api/v1/placement_scrolling');
      //  .map((response: Response) => response.json());
  }
  getCampusPlacements():Observable<any[]> {
      return this.http.get<any[]>(this.baseApiUrl + 'api/v1/placements');
          //.map((response: Response) => response.json());
  }

  getImages(): Observable<any[]> {
    console.log('anil')
    return this.http.get<any[]>(this.baseApiUrl + 'api/v1/images');
        //.map((response: Response) => response.json());
  }

  getImageDetails(slug: string): Observable<any[]> {
    return this.http.get<any[]>(this.baseApiUrl + `api/v1/images_details/${slug}`);
        //.map((res: { json: () => any; }) => res.json())   .catch(this.handleError);
  }

  getSuccessStories() : Observable<any[]> {
    return this.http.get<any[]>(this.baseApiUrl + 'api/v1/sucessStories');
        //.map((response: Response) => response.json());
  }

  awards() : Observable<any[]> {
    return this.http.get<any[]>(this.baseApiUrl + 'api/v1/awards-recognition');
    //    .map((response: Response) => response.json());
    }

    getPages(slug: string): Observable<any[]> {
        return this.http.get<any[]>(this.baseApiUrl + `api/v1/page/${slug}`)
          //  .map((res: { json: () => any; }) => res.json()).catch(this.handleError);
    }

    getNews() : Observable<any[]>{
        return this.http.get<any[]>(this.baseApiUrl + 'api/v1/campus_news');
            //.map((response: Response) => response.json());
    }

    getPager(totalItems: number, currentPage: number = 1, pageSize: number = 15) {
        // calculate total pages
        let totalPages = Math.ceil(totalItems / pageSize);
  
        let startPage: number, endPage: number;
        if (totalPages <= 4) {
            // less than 10 total pages so show all
            startPage = 1;
            endPage = totalPages;
        } else {
            // more than 10 total pages so calculate start and end pages
            if (currentPage <= 6) {
                startPage = 1;
                endPage = 4;
            } else if (currentPage + 4 >= totalPages) {
                startPage = totalPages - 9;
                endPage = totalPages;
            } else {
                startPage = currentPage - 5;
                endPage = currentPage + 4;
            }
        }
  
        // calculate start and end item indexes
        let startIndex = (currentPage - 1) * pageSize;
        let endIndex = Math.min(startIndex + pageSize - 1, totalItems - 1);
  
        // create an array of pages to ng-repeat in the pager control
        let pages = _.range(startPage, endPage + 1);
  
        // return object with all pager properties required by the view
        return {
            totalItems: totalItems,
            currentPage: currentPage,
            pageSize: pageSize,
            totalPages: totalPages,
            startPage: startPage,
            endPage: endPage,
            startIndex: startIndex,
            endIndex: endIndex,
            pages: pages
        };
    }

  /*
 

  awards() {
      return this.http.get(this.baseApiUrl + 'api/v1/awards-recognition')
          .map((response: Response) => response.json());
  }
 

  getExaminationNews() {
      return this.http.get(this.baseApiUrl + 'api/v1/examinations_news')
          .map((response: Response) => response.json());
  }

  

  getFooterLinks() {
      return this.http.get(this.baseApiUrl + 'api/v1/footerlinks')
          .map((response: Response) => response.json());
  }

  private handleError(error: Response) {
      console.error(error);
      return Observable.throw(error.json().error || 'Page under construction check back soon (or) Check path');
  }

  getPages(slug: string): Observable<any[]> {
      return this.http.get(this.baseApiUrl + `api/v1/page/${slug}`)
          .map((res: { json: () => any; }) => res.json())
          .catch(this.handleError);
  }

  getImages(): Observable<any[]> {
      console.log('anil')
      return this.http.get(this.baseApiUrl + 'api/v1/images')
          .map((response: Response) => response.json());
  }
  getImageDetails(slug: string): Observable<any[]> {
      return this.http.get(this.baseApiUrl + `api/v1/images_details/${slug}`)
          .map((res: { json: () => any; }) => res.json())
          .catch(this.handleError);
  }

  addContact(contactus: Object): Observable<any> {
      return this.http.post(this.baseApiUrl + '/api/v1/contact_us', contactus)
          .map((response: Response) => response.json())
          .catch((error: any) => Observable.throw(error.json().error || { message: "Page under construction check back soon (or) Check path" }));
  }
  //  getPages(slug:string): Observable<FooterLinks[]>{
  //   return this.http.get('/assets/api/footerlinks.json')
  //   .map((response: Response) => response.json());


  //   }
  */
}
