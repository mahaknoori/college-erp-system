import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admins',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admins.html',
  styleUrl: './admins.css'
})
export class Admins {

  searchText = '';

  showForm = false;

  isEditMode = false;

  adminForm = {
    id: 0,
    name: '',
    email: '',
    phone: '',
    department: '',
    status: 'Active'
  };

  admins = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      phone: '9876543210',
      department: 'Computer Science',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Verma',
      email: 'priya@gmail.com',
      phone: '9876543211',
      department: 'Management',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Aman Khan',
      email: 'aman@gmail.com',
      phone: '9876543212',
      department: 'Information Technology',
      status: 'Inactive'
    }
  ];

  get filteredAdmins() {
    return this.admins.filter(admin =>
      admin.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      admin.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openAddForm() {
    this.isEditMode = false;
    this.adminForm = {
      id: 0,
      name: '',
      email: '',
      phone: '',
      department: '',
      status: 'Active'
    };
    this.showForm = true;
  }

  editAdmin(admin: any) {
    this.isEditMode = true;
    this.adminForm = { ...admin };
    this.showForm = true;
  }

  saveAdmin() {
    if (!this.adminForm.name || !this.adminForm.email ||
        !this.adminForm.phone || !this.adminForm.department) {
      alert('Please fill all fields');
      return;
    }

    if (this.isEditMode) {
      const index = this.admins.findIndex(
        admin => admin.id === this.adminForm.id
      );

      this.admins[index] = { ...this.adminForm };
      alert('Admin Updated Successfully!');
    } else {
      this.adminForm.id = this.admins.length
        ? Math.max(...this.admins.map(admin => admin.id)) + 1
        : 1;

      this.admins.push({ ...this.adminForm });
      alert('Admin Added Successfully!');
    }

    this.closeForm();
  }

  deleteAdmin(id: number) {
    if (confirm('Are you sure you want to delete this admin?')) {
      this.admins = this.admins.filter(admin => admin.id !== id);
    }
  }

  closeForm() {
    this.showForm = false;
  }

}