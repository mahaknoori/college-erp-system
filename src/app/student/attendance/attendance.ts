import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-attendance',
  imports: [CommonModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class Attendance {


  totalAttendance = 87;

  attendanceStats = [
    { title: 'Total Classes', value: 120, icon: '📚' },
    { title: 'Classes Attended', value: 104, icon: '✅' },
    { title: 'Classes Missed', value: 16, icon: '❌' }
  ];

  subjects = [
    {
      name: 'Java Programming',
      total: 30,
      attended: 28,
      percentage: 93
    },
    {
      name: 'Database Management',
      total: 30,
      attended: 25,
      percentage: 83
    },
    {
      name: 'Computer Networks',
      total: 30,
      attended: 23,
      percentage: 77
    },
    {
      name: 'Software Engineering',
      total: 30,
      attended: 28,
      percentage: 93
    }
  ];

}
