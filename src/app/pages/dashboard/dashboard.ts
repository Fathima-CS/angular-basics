import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-dashboard',
  standalone:true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{

  users:any=[]
  constructor(private api:Apiservice)
  {

  }
  ngOnInit(): void {
    this.getProducts();
  }


getProducts()
{
  this.api.getProductsApi().subscribe({
    next:(res:any)=>
    {
      console.log(res);
      this.users=res
    },
    error:(err:any)=>
    {
      console.log("Error in fetching"+err)
    }
  })
}
}

