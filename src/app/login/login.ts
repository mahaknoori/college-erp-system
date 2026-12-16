
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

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

    alert(this.selectedRole + ' Login Successful!');
  }

  forgotPassword() {
    alert('Forgot Password feature coming soon!');
  }

  registerCollege() {
    alert('College Registration coming soon!');
  }
}
