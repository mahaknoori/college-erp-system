import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departments.html',
  styleUrl: './departments.css'
})
export class Departments {

  searchText = '';
  showForm = false;
  isEditMode = false;

  departmentForm = {
    id: 0,
    name: '',
    code: '',
    hod: '',
    description: '',
    status: 'Active'
  };

  departments = [
    {
      id: 1,
      name: 'Computer Science',
      code: 'CSE',
      hod: 'Dr. Rahul Sharma',
      description: 'Computer Science and Engineering',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Information Technology',
      code: 'IT',
      hod: 'Dr. Priya Verma',
      description: 'Information Technology Department',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Mechanical Engineering',
      code: 'ME',
      hod: 'Dr. Amit Singh',
      description: 'Mechanical Engineering Department',
      status: 'Inactive'
    }
  ];

  get filteredDepartments() {
    return this.departments.filter(department =>
      department.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      department.code.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openAddForm() {
    this.isEditMode = false;

    this.departmentForm = {
      id: 0,
      name: '',
      code: '',
      hod: '',
      description: '',
      status: 'Active'
    };

    this.showForm = true;
  }

  editDepartment(department: any) {
    this.isEditMode = true;
    this.departmentForm = { ...department };
    this.showForm = true;
  }

  saveDepartment() {
    if (
      !this.departmentForm.name ||
      !this.departmentForm.code ||
      !this.departmentForm.hod
    ) {
      alert('Please fill all required fields');
      return;
    }

    if (this.isEditMode) {
      const index = this.departments.findIndex(
        department => department.id === this.departmentForm.id
      );

      if (index !== -1) {
        this.departments[index] = { ...this.departmentForm };
      }

      alert('Department Updated Successfully!');
    } else {
      this.departmentForm.id = this.departments.length
        ? Math.max(...this.departments.map(d => d.id)) + 1
        : 1;

      this.departments.push({ ...this.departmentForm });

      alert('Department Added Successfully!');
    }

    this.closeForm();
  }

  deleteDepartment(id: number) {
    if (confirm('Are you sure you want to delete this department?')) {
      this.departments = this.departments.filter(
        department => department.id !== id
      );
    }
  }

  closeForm() {
    this.showForm = false;
  }

}