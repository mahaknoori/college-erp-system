import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-student-layout',
  imports: [CommonModule, RouterLink,RouterLinkActive, RouterOutlet],
  templateUrl: './student-layout.html',
  styleUrl: './student-layout.css',
})
export class StudentLayout {
  studentName = 'Tanishka Sayyad';

  menuItems = [
    {
      name: 'Dashboard',
      icon: '📊',
      route: 'dashboard'
    },
    {
      name: 'My Profile',
      icon: '👤',
      route: 'profile'
    },
    {
      name: 'Attendance',
      icon: '📅',
      route: 'attendance'
    },
    {
      name: 'Fees',
      icon: '💳',
      route: 'fees'
    },
    {
      name: 'Results',
      icon: '📚',
      route: 'results'
    }
  ];

  logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');

    if (confirmLogout) {
      // We will connect this to your authentication
      // and login routing later.
      window.location.href = '/login';
    }
  }

}
