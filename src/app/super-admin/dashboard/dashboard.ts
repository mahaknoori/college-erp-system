import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-super-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  totalAdmins = 8;
  totalStudents = 1250;
  totalFaculty = 85;
  totalDepartments = 12;

  activities = [
    {
      title: 'New Admin Added',
      description: 'A new administrator was registered.',
      time: '10 minutes ago'
    },
    {
      title: 'Department Updated',
      description: 'Computer Science department updated.',
      time: '1 hour ago'
    },
    {
      title: 'New Faculty Added',
      description: 'A new faculty member was registered.',
      time: '2 hours ago'
    }
  ];

}