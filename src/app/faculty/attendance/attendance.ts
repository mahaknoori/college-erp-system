import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attendance',
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css',
})
export class Attendance {

  selectedSubject = 'Java Programming';
  selectedSemester = 'Semester 5';
  selectedDate = new Date().toISOString().substring(0, 10);

  attendanceSaved = false;

  students = [
    {
      id: 1,
      name: 'Rahul Sharma',
      enrollment: 'CSE2024001',
      status: 'Present'
    },
    {
      id: 2,
      name: 'Priya Singh',
      enrollment: 'CSE2024002',
      status: 'Present'
    },
    {
      id: 3,
      name: 'Aman Verma',
      enrollment: 'CSE2024003',
      status: 'Present'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      enrollment: 'CSE2024004',
      status: 'Present'
    },
    {
      id: 5,
      name: 'Arjun Gupta',
      enrollment: 'CSE2024005',
      status: 'Present'
    },
    {
      id: 6,
      name: 'Ananya Mishra',
      enrollment: 'CSE2024006',
      status: 'Present'
    },
    {
      id: 7,
      name: 'Rohit Jain',
      enrollment: 'CSE2024007',
      status: 'Present'
    },
    {
      id: 8,
      name: 'Kavya Yadav',
      enrollment: 'CSE2024008',
      status: 'Present'
    }
  ];

  get presentCount() {
    return this.students.filter(s => s.status === 'Present').length;
  }

  get absentCount() {
    return this.students.filter(s => s.status === 'Absent').length;
  }

  get lateCount() {
    return this.students.filter(s => s.status === 'Late').length;
  }

  markAllPresent() {
    this.students.forEach(student => {
      student.status = 'Present';
    });

    this.attendanceSaved = false;
  }

  updateAttendance() {
    this.attendanceSaved = false;
  }

  saveAttendance() {

    this.attendanceSaved = true;

    console.log('Attendance Details:', {
      subject: this.selectedSubject,
      semester: this.selectedSemester,
      date: this.selectedDate,
      students: this.students
    });

  }
}
