import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-faculty-layout',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './faculty-layout.html',
  styleUrl: './faculty-layout.css',
})
export class FacultyLayout {

  facultyName = 'Faculty Member';
  constructor(private router: Router) { }

  logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');

    if (confirmLogout) {
      this.router.navigate(['/login']);
    }
  }
}
