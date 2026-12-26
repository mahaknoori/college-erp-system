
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

<<<<<<< Updated upstream
=======
  constructor(private router: Router) { }

>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      alert('Please select your role');
=======
      alert('Please select your role first!');
>>>>>>> Stashed changes
      return;
    }

    if (!this.username.trim() || !this.password) {
      alert('Please enter username and password');
      return;
    }

<<<<<<< Updated upstream
    alert(this.selectedRole + ' Login Successful!');

    if (this.selectedRole === 'Student') {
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

      if (
        this.username.trim().toLowerCase() === 'faculty@gmail.com' &&
        this.password === 'faculty@123'
      ) {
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
>>>>>>> Stashed changes
      this.router.navigate(['/student/dashboard']);
    }

<<<<<<< Updated upstream
    else if (this.selectedRole === 'Faculty') {
      this.router.navigate(['/faculty/dashboard']);
    }

    else if (this.selectedRole === 'Admin') {
      this.router.navigate(['/admin/dashboard']);
=======
    // Super Admin
    if (this.selectedRole === 'Super Admin') {
      alert('Super Admin authentication is not implemented yet!');
      return;
>>>>>>> Stashed changes
    }
  }

  forgotPassword() {
    alert('Forgot Password feature coming soon!');
  }

  registerCollege() {
    alert('College Registration coming soon!');
  }

}
