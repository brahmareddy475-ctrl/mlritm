import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GlobalVariable } from '../path/global';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdmisionRegistrationService {

  constructor(private http:HttpClient) { }
  baseApiUrl = GlobalVariable.BASE_API_URL;
  register(user: Object): Observable<any> {
    return this.http.post(this.baseApiUrl+'api/v1/register', user);
      /*.map((response: Response) => response.json())
      .catch((error: any) => Observable.throw(error.json().error || { message: "Server Error" }));*/
  }
}
