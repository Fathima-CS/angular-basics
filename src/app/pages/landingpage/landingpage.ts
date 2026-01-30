import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landingpage',
  imports: [],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css',
})
export class Landingpage {

  // array of data

  todo:any= [
  { userId: 1, id: 1, title: 'Learn Angular basics', completed: false },
  { userId: 1, id: 2, title: 'Create login page', completed: true },
  { userId: 2, id: 3, title: 'Build landing page', completed: false },
  { userId: 2, id: 4, title: 'Understand components', completed: true },
  { userId: 3, id: 5, title: 'Practice TypeScript', completed: false },
];


  isStatus:boolean=true


  // dependency injection -constructor(access specifier var:className)

  constructor(private route:Router)
  {

  }
  // string interpolation(ts->html)
  databinding:string="Welcome to the Angular Basics Application";
  version:number=20
  // property binding(ts->html)
  imgUrl:string="https://angular.io/assets/images/logos/angular/angular.png"

  btnclick()
  {
   this.route.navigateByUrl('/login')
  }

  getDetails(event:any)
  {
    console.log(event.target.value);
  }
  getName(name:any)
  {
    console.log(name.value)
  }
}
