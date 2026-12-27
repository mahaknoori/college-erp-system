import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  admin = {
    name: 'Super Admin',
    email: 'superadmin@gmail.com',
    phone: '9876543210'
  };

  college = {
    name: 'Aditya College of Technology and Science',
    address: 'Maihar, Madhya Pradesh',
    email: 'college@gmail.com',
    phone: '9876543210'
  };

  password = {
    current: '',
    new: '',
    confirm: ''
  };

  notifications = true;
  maintenanceMode = false;

  saveProfile() {
    alert('Profile Updated Successfully!');
  }

  saveCollege() {
    alert('College Information Updated Successfully!');
  }

  changePassword() {

    if (!this.password.current ||
        !this.password.new ||
        !this.password.confirm) {
      alert('Please fill all password fields');
      return;
    }

    if (this.password.new !== this.password.confirm) {
      alert('New Password and Confirm Password do not match!');
      return;
    }

    alert('Password Changed Successfully!');

    this.password = {
      current: '',
      new: '',
      confirm: ''
    };
  }

  saveSystemSettings() {
    alert('System Settings Saved Successfully!');
  }

}