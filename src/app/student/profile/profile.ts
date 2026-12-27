import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  student = {
    name: 'Tanishka Sayyad',
    enrollment: 'CSE2024001',
    email: 'tanishka@gmail.com',
    course: 'B.Tech Computer Science',
    semester: '5th Semester',
    branch: 'Computer Science Engineering',
    status: 'Active'
  };
}
