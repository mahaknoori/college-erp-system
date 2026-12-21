import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  studentName = 'Tanishka Sayyad';

  stats = [
    {
      title: 'Total Attendance',
      value: '87%',
      icon: '📅',
      description: 'Your overall attendance',
      color: 'blue'
    },
    {
      title: 'Fees Paid',
      value: '₹45,000',
      icon: '💳',
      description: 'Fees paid this semester',
      color: 'green'
    },
    {
      title: 'Pending Fees',
      value: '₹5,000',
      icon: '💰',
      description: 'Remaining amount',
      color: 'orange'
    },
    {
      title: 'Current CGPA',
      value: '8.2',
      icon: '🏆',
      description: 'Your academic performance',
      color: 'purple'
    }
  ];

  announcements = [
    {
      title: 'Mid Semester Examination',
      date: '25 December 2026',
      description: 'Mid semester examination timetable will be announced soon.'
    },
    {
      title: 'Fee Payment Reminder',
      date: '28 December 2026',
      description: 'Please clear your pending semester fees.'
    },
    {
      title: 'College Holiday',
      date: '31 December 2026',
      description: 'College will remain closed on this day.'
    }
  ];

  subjects = [
    { name: 'Java Programming', percentage: 92 },
    { name: 'Database Management', percentage: 85 },
    { name: 'Computer Networks', percentage: 78 },
    { name: 'Software Engineering', percentage: 93 }
  ];

}
