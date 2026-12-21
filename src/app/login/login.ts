
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
<<<<<<< Updated upstream
=======
import { Router, RouterLink } from '@angular/router';
>>>>>>> Stashed changes

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
<<<<<<< Updated upstream
=======

  constructor(private router: Router) {}
>>>>>>> Stashed changes

  selectedRole = ' ';

  username = '';
  password = '';

  showPassword = false;

  roles = [
    { name: 'Super Admin', icon: '👑' },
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
    if (!this.username.trim() || !this.password) {
      alert('Please enter username and password');
      return;
    }

<<<<<<< Updated upstream
    alert(this.selectedRole + ' Login Successful!');
=======
    // Admin Login
    if (this.selectedRole === 'Admin') {

      if (
        this.username.trim().toLowerCase() === 'admin@gmail.com' &&
        this.password === 'admin@123'
      ) {

        alert('Admin Login Successful!');

        this.router.navigate(['/admin/dashboard']);

      } else {

        alert('Invalid Admin Email or Password!');

      }

      return;
    }

    // Faculty Login
    if (this.selectedRole === 'Faculty') {

      alert('Faculty Login Successful!');

      this.router.navigate(['/faculty/dashboard']);

      return;
    }

    // Student Login
    if (this.selectedRole === 'Student') {

      alert('Student Login Successful!');

      this.router.navigate(['/student/dashboard']);

      return;
    }

>>>>>>> Stashed changes
  }

  forgotPassword() {
    alert('Forgot Password feature coming soon!');
  }

  registerCollege() {
    alert('College Registration coming soon!');
  }
}
