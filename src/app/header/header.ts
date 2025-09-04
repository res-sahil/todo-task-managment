import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Searchservice } from '../Service/searchservice';
@Component({
  selector: 'app-header',
  imports: [ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})

export class Header {
  constructor(private searchService:Searchservice){}
  searchForm = new FormGroup({
    search: new FormControl('')
  });
  onSearch() {
    const value = this.searchForm.value.search;
    console.log('Searched value:', value);
    this.searchService.updateSearch(value);
  }
}
