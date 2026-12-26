import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-marks',
  imports: [CommonModule, FormsModule],
  templateUrl: './marks.html',
  styleUrl: './marks.css',
})
export class Marks {

  selectedSubject = 'Java Programming';
  selectedSemester = 'Semester 5';
  examType = 'Internal Assessment';

  maxMarks = 100;
  marksSaved = false;
  validationMessage = '';

  students = [
    {
      id: 1,
      name: 'Rahul Sharma',
      enrollment: 'CSE2024001',
      marks: 85
    },
    {
      id: 2,
      name: 'Priya Singh',
      enrollment: 'CSE2024002',
      marks: 76
    },
    {
      id: 3,
      name: 'Aman Verma',
      enrollment: 'CSE2024003',
      marks: 92
    },
    {
      id: 4,
      name: 'Sneha Patel',
      enrollment: 'CSE2024004',
      marks: 68
    },
    {
      id: 5,
      name: 'Arjun Gupta',
      enrollment: 'CSE2024005',
      marks: 74
    },
    {
      id: 6,
      name: 'Ananya Mishra',
      enrollment: 'CSE2024006',
      marks: 88
    },
    {
      id: 7,
      name: 'Rohit Jain',
      enrollment: 'CSE2024007',
      marks: 59
    },
    {
      id: 8,
      name: 'Kavya Yadav',
      enrollment: 'CSE2024008',
      marks: 95
    }
  ];

  get totalStudents() {
    return this.students.length;
  }

  get enteredCount() {
    return this.students.filter(
      student => student.marks !== null &&
        student.marks !== undefined &&
        !isNaN(student.marks)
    ).length;
  }

  get averageMarks() {
    if (this.enteredCount === 0) {
      return 0;
    }

    const total = this.students.reduce(
      (sum, student) => sum + (Number(student.marks) || 0),
      0
    );

    return total / this.enteredCount;
  }

  get averagePercentage() {
    if (this.enteredCount === 0 || this.maxMarks <= 0) {
      return 0;
    }

    return (this.averageMarks / this.maxMarks) * 100;
  }

  getGrade(marks: number | null) {

    if (marks === null || marks === undefined || isNaN(marks)) {
      return '-';
    }

    const percentage = (marks / this.maxMarks) * 100;

    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';

    return 'F';
  }

  updateMarks() {
    this.marksSaved = false;
    this.validationMessage = '';
  }

  saveMarks() {

    this.marksSaved = false;
    this.validationMessage = '';

    if (!this.maxMarks || this.maxMarks <= 0) {
      this.validationMessage = 'Please enter valid maximum marks.';
      return;
    }

    const invalidStudent = this.students.find(student =>
      student.marks === null ||
      student.marks === undefined ||
      isNaN(Number(student.marks)) ||
      student.marks < 0 ||
      student.marks > this.maxMarks
    );

    if (invalidStudent) {
      this.validationMessage =
        'Please enter valid marks between 0 and ' + this.maxMarks +
        ' for every student.';

      return;
    }

    const marksData = {
      subject: this.selectedSubject,
      semester: this.selectedSemester,
      examination: this.examType,
      maximumMarks: this.maxMarks,
      students: this.students
    };

    console.log('Marks Details:', marksData);

    this.marksSaved = true;
  }

}
