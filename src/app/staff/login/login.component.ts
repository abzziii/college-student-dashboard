import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class StaffLoginComponent {
[x: string]: any;

  constructor(private router: Router) {}

  data = {
    email: '',
    password: ''
  };

  submitted = false;
  showPassword = false;

  get emailValid() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.data.email);
  }

  onSubmit() {
    this.submitted = true;

    if (!this.data.email || !this.data.password) return;
    if (!this.emailValid) return;

    console.log('Staff Login:', this.data);

    this.router.navigate(['/staff/dashboard']);
  }

  goToRegister() {
    this.router.navigate(['/staff/register']);
  }
   goBack() {
    this.router.navigate(['/']);
  }
}
