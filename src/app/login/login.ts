import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  selectedRole = '';
  username = '';
  password = '';
  showPassword = false;

  roles = [
    { name: 'Super Admin', icon: '👑' },
    { name: 'Admin', icon: '🏛️' },
    { name: 'Faculty', icon: '👨‍🏫' },
    { name: 'Student', icon: '🎓' }
  ];

  constructor(private router: Router) {}

  selectRole(role: string) {
    this.selectedRole = role;
    this.username = '';
    this.password = '';
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    if (!this.selectedRole.trim()) {
      alert('Please select your role first!');
      return;
    }

    if (!this.username.trim() || !this.password) {
      alert('Please enter username and password');
      return;
    }

    const email = this.username.trim().toLowerCase();

    // Super Admin Login
    if (this.selectedRole === 'Super Admin') {
      if (email === 'superadmin@gmail.com' && this.password === 'superadmin@123') {
        alert('Super Admin Login Successful!');
        this.router.navigate(['/super-admin/dashboard']);
      } else {
        alert('Invalid Super Admin Email or Password!');
      }
      return;
    }

    // Admin Login
    if (this.selectedRole === 'Admin') {
      if (email === 'admin@gmail.com' && this.password === 'admin@123') {
        alert('Admin Login Successful!');
        this.router.navigate(['/admin/dashboard']);
      } else {
        alert('Invalid Admin Email or Password!');
      }
      return;
    }

    // Faculty Login
    if (this.selectedRole === 'Faculty') {
      if (email === 'faculty@gmail.com' && this.password === 'faculty@123') {
        alert('Faculty Login Successful!');
        this.router.navigate(['/faculty/dashboard']);
      } else {
        alert('Invalid Faculty Email or Password!');
      }
      return;
    }

    // Student Login
    if (this.selectedRole === 'Student') {
      alert('Student Login Successful!');
      this.router.navigate(['/student/dashboard']);
    }
  }

  forgotPassword() {
    alert('Forgot Password feature coming soon!');
  }

  registerCollege() {
    alert('College Registration coming soon!');
  }
}