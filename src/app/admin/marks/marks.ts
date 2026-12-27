
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-marks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './marks.html',
  styleUrl: './marks.css'
})
export class Marks {

  searchText = '';
  selectedCourse = 'All';
  selectedSemester = 'All';

  marksList = [
    {
      id: 1,
      rollNo: 'STU001',
      name: 'Tanishka Sayyad',
      course: 'B.Tech',
      semester: '6th',
      java: 85,
      dbms: 90,
      operatingSystem: 80,
      networking: 88
    },
    {
      id: 2,
      rollNo: 'STU002',
      name: 'Rahul Sharma',
      course: 'BCA',
      semester: '4th',
      java: 75,
      dbms: 80,
      operatingSystem: 70,
      networking: 85
    },
    {
      id: 3,
      rollNo: 'STU003',
      name: 'Priya Verma',
      course: 'B.Tech',
      semester: '6th',
      java: 95,
      dbms: 92,
      operatingSystem: 90,
      networking: 94
    },
    {
      id: 4,
      rollNo: 'STU004',
      name: 'Aman Khan',
      course: 'BBA',
      semester: '2nd',
      java: 60,
      dbms: 65,
      operatingSystem: 55,
      networking: 70
    },
    {
      id: 5,
      rollNo: 'STU005',
      name: 'Neha Patel',
      course: 'BCA',
      semester: '4th',
      java: 88,
      dbms: 85,
      operatingSystem: 82,
      networking: 90
    }
  ];

  get filteredMarks() {
    return this.marksList.filter(student => {

      const matchesSearch =
        student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCourse =
        this.selectedCourse === 'All' ||
        student.course === this.selectedCourse;

      const matchesSemester =
        this.selectedSemester === 'All' ||
        student.semester === this.selectedSemester;

      return matchesSearch && matchesCourse && matchesSemester;

    });
  }

  get totalStudents() {
    return this.marksList.length;
  }

  get totalMarks() {
    return this.marksList.reduce(
      (sum, student) =>
        sum + student.java + student.dbms +
        student.operatingSystem + student.networking,
      0
    );
  }

  get averagePercentage() {
    if (this.totalStudents === 0) {
      return 0;
    }

    return Math.round(
      this.totalMarks / (this.totalStudents * 400) * 100
    );
  }

  get passedStudents() {
    return this.marksList.filter(student =>
      this.getPercentage(student) >= 40
    ).length;
  }

  get failedStudents() {
    return this.marksList.filter(student =>
      this.getPercentage(student) < 40
    ).length;
  }

  getTotal(student: any): number {
    return student.java +
      student.dbms +
      student.operatingSystem +
      student.networking;
  }

  getPercentage(student: any): number {
    return this.getTotal(student) / 400 * 100;
  }

  getGrade(student: any): string {
    const percentage = this.getPercentage(student);

    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 40) return 'D';

    return 'F';
  }

}
