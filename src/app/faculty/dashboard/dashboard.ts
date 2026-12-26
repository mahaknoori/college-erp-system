import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  facultyName = 'Faculty Member';
  today = new Date();

  stats = [
    {
      title: 'Total Students',
      value: 120,
      icon: '👨‍🎓',
      color: 'blue',
      description: 'Students assigned to you'
    },
    {
      title: 'Subjects Assigned',
      value: 4,
      icon: '📚',
      color: 'purple',
      description: 'Active subjects'
    },
    {
      title: 'Classes Today',
      value: 3,
      icon: '🏫',
      color: 'orange',
      description: 'Scheduled classes'
    },
    {
      title: 'Average Attendance',
      value: '92%',
      icon: '📊',
      color: 'green',
      description: 'Overall student attendance'
    }
  ];

  classes = [
    {
      subject: 'Java Programming',
      semester: 'Semester 5',
      time: '09:00 AM - 10:00 AM',
      room: 'Room 201'
    },
    {
      subject: 'Database Management',
      semester: 'Semester 5',
      time: '11:00 AM - 12:00 PM',
      room: 'Room 105'
    },
    {
      subject: 'Web Development',
      semester: 'Semester 5',
      time: '02:00 PM - 03:00 PM',
      room: 'Lab 02'
    }
  ];

  activities = [
    'Attendance marked for Java Programming',
    'Marks updated for Database Management',
    'New semester schedule published'
  ];

}
