import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Searchservice {
  private searchSubject = new BehaviorSubject<string>(''); 
  search$ = this.searchSubject.asObservable();              

  updateSearch(term: any) {
    this.searchSubject.next(term);  
  }

}
