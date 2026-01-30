import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email: string = '';
  password: string = '';

  user: any = null;

  login() {
    const storedUser = sessionStorage.getItem('userDetails');

    if (!storedUser) {
      alert('No registered user found');
      return;
    }

    this.user = JSON.parse(storedUser);

    if (
      this.email === this.user.email &&
      this.password === this.user.password
    ) {
      alert('Login successful');
    } else {
      alert('Invalid email or password');
    }
  }
}
