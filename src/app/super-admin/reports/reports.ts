import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {

  selectedReport = 'All';

  reports = [
    {
      id: 1,
      title: 'Student Report',
      category: 'Students',
      total: 1250,
      date: '27 Dec 2026',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Faculty Report',
      category: 'Faculty',
      total: 85,
      date: '26 Dec 2026',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Admin Report',
      category: 'Admins',
      total: 8,
      date: '25 Dec 2026',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Department Report',
      category: 'Departments',
      total: 12,
      date: '24 Dec 2026',
      status: 'Completed'
    }
  ];

  get filteredReports() {
    if (this.selectedReport === 'All') {
      return this.reports;
    }

    return this.reports.filter(
      report => report.category === this.selectedReport
    );
  }

  downloadCSV(report: any) {

    const csvContent =
      'ID,Report Title,Category,Total,Date,Status\n' +
      `${report.id},${report.title},${report.category},${report.total},${report.date},${report.status}`;

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = report.title.replaceAll(' ', '_') + '.csv';

    link.click();

    window.URL.revokeObjectURL(url);
  }

  downloadAllReports() {

    let csvContent = 'ID,Report Title,Category,Total,Date,Status\n';

    this.filteredReports.forEach(report => {
      csvContent +=
        `${report.id},${report.title},${report.category},${report.total},${report.date},${report.status}\n`;
    });

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'College_ERP_Reports.csv';

    link.click();

    window.URL.revokeObjectURL(url);
  }

}