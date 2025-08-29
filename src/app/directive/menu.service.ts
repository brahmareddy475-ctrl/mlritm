import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  globalMenu = new Subject<any>();
  menuData$ = this.globalMenu.asObservable();
  setMenu(data: any) {
      this.globalMenu.next(data)

  }


}
