import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Registration } from './registration/registration';
import { StudentLayout } from './student/student-layout/student-layout';
import { Dashboard } from './student/dashboard/dashboard';
import { Profile } from './student/profile/profile';
import { Attendance } from './student/attendance/attendance';
import { Fees } from './student/fees/fees';
import { Results } from './student/results/results';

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

  {
    path: '**',
    redirectTo: ''
  }
];
