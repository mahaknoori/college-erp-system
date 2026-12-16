import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-registration',
  imports: [ CommonModule,FormsModule,RouterLink ],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {

  selectedRole = 'Student';

  roles = [
    { name: 'Super Admin', icon: '👑' },
    { name: 'Admin', icon: '🏛️' },
    { name: 'Faculty', icon: '👨‍🏫' },
    { name: 'Student', icon: '🎓' }
  ];

  fullName = '';
  email = '';
  username = '';
  phone = '';
  password = '';
  confirmPassword = '';

  department = '';
  rollNumber = '';
  employeeId = '';
  course = '';

  selectRole(role: string) {
    this.selectedRole = role;
  }

  register() {

    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert(this.selectedRole + ' Registration Successful!');

  }
}
