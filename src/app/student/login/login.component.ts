import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private router: Router) {}

  data = {
    email: '',
    regNo:'',
    password: ''
  };

  showPassword = false;
  submitted = false;
  successMsg = '';

  get emailValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.data.email);
  }
    get regNoValid(): boolean {
    return this.data.regNo.trim().length >= 4;
  }

  onSubmit() {
    this.submitted = true;

    if (!this.data.email || !this.data.regNo || !this.data.password) return;
    if (!this.emailValid) return;

    // TODO: API call
    // console.log('Login:', this.data);

    // this.successMsg = 'Login successful! Redirecting...';

    // setTimeout(() => {
    //   this.router.navigate(['/student/student-dashboard/side-nav/sidebar']);
    // }, 1500);

    //  goToStudentDashboard () {
    //   this.router.navigate(['/student/student-dashboard/side-nav/sidebar']);
    //  }

    this.router.navigate(['/student/student-dashboard']);
  }

  goToRegister() {
    this.router.navigate(['/student/register']);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}


