import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  user = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  register() {
    if (
      this.user.username &&
      this.user.email &&
      this.user.password &&
      this.user.confirmPassword
    ) {
      alert('Registration successful');
      
      sessionStorage.setItem('userDetails',JSON.stringify(this.user))
    } else {
      alert('Please fill the form');
    }
  }
}
