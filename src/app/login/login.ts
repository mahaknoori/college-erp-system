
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
  constructor(private router: Router) { }

  selectedRole = '';

  username = '';
  password = '';

  showPassword = false;

  roles = [
    { name: 'Admin', icon: '🏛️' },
    { name: 'Faculty', icon: '👨‍🏫' },
    { name: 'Student', icon: '🎓' }
  ];

  selectRole(role: string) {
    this.selectedRole = role;
    this.username = '';
    this.password = '';
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {

    if (!this.selectedRole) {
      alert('Please select your role');
      return;
    }

    if (!this.username.trim() || !this.password) {
      alert('Please enter username and password');
      return;
    }

    alert(this.selectedRole + ' Login Successful!');

    if (this.selectedRole === 'Student') {
      this.router.navigate(['/student/dashboard']);
    }

    else if (this.selectedRole === 'Faculty') {
      this.router.navigate(['/faculty/dashboard']);
    }

    else if (this.selectedRole === 'Admin') {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  forgotPassword() {
    alert('Forgot Password feature coming soon!');
  }

  registerCollege() {
    alert('College Registration coming soon!');
  }

}
