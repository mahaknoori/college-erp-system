
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  adminName = 'Admin';

  stats = [
    {
      title: 'Total Students',
      value: 1250,
      icon: '🎓',
      description: 'Registered students'
    },
    {
      title: 'Total Faculty',
      value: 85,
      icon: '👨‍🏫',
      description: 'Active faculty members'
    },
    {
      title: 'Departments',
      value: 8,
      icon: '🏢',
      description: 'Available departments'
    },
    {
      title: 'Total Courses',
      value: 32,
      icon: '📚',
      description: 'Available courses'
    }
  ];

  recentStudents = [
    {
      name: 'Rahul Sharma',
      rollNo: 'STU001',
      department: 'Computer Science',
      status: 'Active'
    },
    {
      name: 'Priya Verma',
      rollNo: 'STU002',
      department: 'Information Technology',
      status: 'Active'
    },
    {
      name: 'Amit Kumar',
      rollNo: 'STU003',
      department: 'Mechanical',
      status: 'Active'
    },
    {
      name: 'Neha Singh',
      rollNo: 'STU004',
      department: 'Computer Science',
      status: 'Active'
    }
  ];

  announcements = [
    {
      title: 'Semester Examination',
      date: '25 December 2026',
      icon: '📝'
    },
    {
      title: 'Faculty Meeting',
      date: '27 December 2026',
      icon: '👨‍🏫'
    },
    {
      title: 'Admission Registration',
      date: '30 December 2026',
      icon: '🎓'
    }
  ];

}
