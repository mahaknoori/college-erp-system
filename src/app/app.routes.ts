import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Registration } from './registration/registration';
import { StudentLayout } from './student/student-layout/student-layout';
import { Dashboard } from './student/dashboard/dashboard';
import { Profile } from './student/profile/profile';
import { Attendance } from './student/attendance/attendance';
import { Fees } from './student/fees/fees';
import { Results } from './student/results/results';

<<<<<<< Updated upstream
=======

// Admin Components
import { AdminLayout } from './admin/admin-layout/admin-layout';
import { Dashboard as AdminDashboard } from './admin/dashboard/dashboard';
import { Attendance as AdminAttendance } from './admin/attendance/attendance';
import { Marks } from './admin/marks/marks';

// Faculty Components
import { FacultyLayout } from './faculty/faculty-layout/faculty-layout';
import { Dashboard as FacultyDashboard } from './faculty/dashboard/dashboard';
import { Attendance as FacultyAttendance } from './faculty/attendance/attendance';
import { Marks as FacultyMarks } from './faculty/marks/marks';

>>>>>>> Stashed changes
export const routes: Routes = [
  {
    path: '',
    component: Login
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Registration
  },


  {
    path: 'student',
    component: StudentLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'profile',
        component: Profile
      },
      {
        path: 'attendance',
        component: Attendance
      },
      {
        path: 'fees',
        component: Fees
      },
      {
        path: 'results',
        component: Results
      }
    ]
  },

<<<<<<< Updated upstream
=======
  // Admin Routes
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: AdminDashboard
      },
      {
        path: 'attendance',
        component: AdminAttendance
      },
      {
        path: 'marks',
        component: Marks
      }

    ]
  },
  // Faculty Routes
  {
    path: 'faculty',
    component: FacultyLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: FacultyDashboard
      },
      {
        path: 'attendance',
        component: FacultyAttendance
      },
      {
        path: 'marks',
        component: FacultyMarks
      }
    ]
  },

>>>>>>> Stashed changes
  {
    path: '**',
    redirectTo: ''
  }
];
