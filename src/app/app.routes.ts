
import { Routes } from '@angular/router';

import { Login } from './login/login';
<<<<<<< Updated upstream
=======
import { Registration } from './registration/registration';

// Student Components
import { StudentLayout } from './student/student-layout/student-layout';
import { Dashboard } from './student/dashboard/dashboard';
import { Profile } from './student/profile/profile';
import { Attendance } from './student/attendance/attendance';
import { Fees } from './student/fees/fees';
import { Results } from './student/results/results';
>>>>>>> Stashed changes

// Admin Components
import { AdminLayout } from './admin/admin-layout/admin-layout';
import { Dashboard as AdminDashboard } from './admin/dashboard/dashboard';
import { Attendance as AdminAttendance } from './admin/attendance/attendance';
import { Marks } from './admin/marks/marks';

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
<<<<<<< Updated upstream
=======
    path: 'register',
    component: Registration
  },

  // Student Routes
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

  {
>>>>>>> Stashed changes
    path: '**',
    redirectTo: ''
  }

];
