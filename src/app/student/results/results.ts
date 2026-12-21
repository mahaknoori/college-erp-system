import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-results',
  imports: [CommonModule],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  academicSummary = {
    cgpa: 8.2,
    sgpa: 8.5,
    semester: '5th Semester',
    result: 'Pass'
  };

  subjects = [
    {
      name: 'Java Programming',
      internal: 25,
      external: 65,
      total: 90,
      grade: 'A+'
    },
    {
      name: 'Database Management',
      internal: 23,
      external: 61,
      total: 84,
      grade: 'A'
    },
    {
      name: 'Computer Networks',
      internal: 22,
      external: 58,
      total: 80,
      grade: 'A'
    },
    {
      name: 'Software Engineering',
      internal: 24,
      external: 63,
      total: 87,
      grade: 'A+'
    }
  ];

}
