
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css'
})
export class Attendance {

  searchText = '';
  selectedCourse = 'All';

  attendanceList = [
    {
      id: 1,
      name: 'Tanishka Sayyad',
      rollNo: 'STU001',
      course: 'B.Tech',
      semester: '6th',
      totalClasses: 100,
      present: 90,
      absent: 10
    },
    {
      id: 2,
      name: 'Rahul Sharma',
      rollNo: 'STU002',
      course: 'BCA',
      semester: '4th',
      totalClasses: 100,
      present: 85,
      absent: 15
    },
    {
      id: 3,
      name: 'Priya Verma',
      rollNo: 'STU003',
      course: 'B.Tech',
      semester: '6th',
      totalClasses: 100,
      present: 95,
      absent: 5
    },
    {
      id: 4,
      name: 'Aman Khan',
      rollNo: 'STU004',
      course: 'BBA',
      semester: '2nd',
      totalClasses: 100,
      present: 70,
      absent: 30
    },
    {
      id: 5,
      name: 'Neha Patel',
      rollNo: 'STU005',
      course: 'BCA',
      semester: '4th',
      totalClasses: 100,
      present: 80,
      absent: 20
    }
  ];

  get filteredAttendance() {
    return this.attendanceList.filter(student => {

      const matchesSearch =
        student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCourse =
        this.selectedCourse === 'All' ||
        student.course === this.selectedCourse;

      return matchesSearch && matchesCourse;

    });
  }

  get totalStudents() {
    return this.attendanceList.length;
  }

  get averageAttendance() {
    const total = this.attendanceList.reduce(
      (sum, student) => sum + student.present,
      0
    );

    return Math.round(
      (total / this.attendanceList.reduce(
        (sum, student) => sum + student.totalClasses,
        0
      )) * 100
    );
  }

  get presentStudents() {
    return this.attendanceList.filter(
      student => (student.present / student.totalClasses) * 100 >= 75
    ).length;
  }

  get lowAttendance() {
    return this.attendanceList.filter(
      student => (student.present / student.totalClasses) * 100 < 75
    ).length;
  }

}
