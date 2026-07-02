import { StaffLoginComponent } from './../login/login.component';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class StaffRegisterComponent {

  constructor(private router: Router) {}

  data = {
    name: '',
    staffID: '',
    dePT: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  showPassword = false;
  showConfirm = false;
  submitted = false;
  successMsg = '';

  get passwordMismatch(): boolean {
    return this.data.confirmPassword.length > 0 &&
      this.data.password !== this.data.confirmPassword;
  }

  get passwordStrength(): 'weak' | 'medium' | 'strong' | '' {
    const p = this.data.password;
    if (!p) return '';
    if (p.length < 6) return 'weak';
    const hasUpper = /[A-Z]/.test(p);
    const hasNum = /[0-9]/.test(p);
    const hasSpecial = /[^a-zA-Z0-9]/.test(p);
    if (p.length >= 8 && hasUpper && hasNum && hasSpecial) return 'strong';
    if (p.length >= 6 && (hasNum || hasUpper)) return 'medium';
    return 'weak';
  }

  get staffIDValid(): boolean {
    return /^[6-9][0-9]{9}$/.test(this.data.staffID);
  }

  get emailValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.data.email);
  }

  get dePTValid(): boolean {
    return this.data.dePT.trim().length >= 4;
  }

  onSubmit() {
    this.submitted = true;

    if (!this.data.name || !this.data.staffID || !this.data.dePT ||
        !this.data.email || !this.data.password || !this.data.confirmPassword) return;

    if (!this.staffIDValid || !this.emailValid || this.passwordMismatch ||
        this.passwordStrength === 'weak') return;

    // TODO: Call your API service here
    console.log('Register:', this.data);
    this.successMsg = 'Account created! Redirecting to login...';
    setTimeout(() => this.router.navigate(['/staff/login']), 2000);
  }

  goToLogin() {
    this.router.navigate(['/staff/login']);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
