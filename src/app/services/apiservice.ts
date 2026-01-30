import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  
  // firstly created service page ng g s services/apiservices
  // second provideHttpClient to appconfiguration page
  // Third constructor(private http:HttpClient)
  baseUrl:string="https://jsonplaceholder.typicode.com/users"
  constructor(private http:HttpClient)
  {}
  getProductsApi()
  {
    return this.http.get(this.baseUrl)
  }
}
