import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-fees',
  imports: [CommonModule],
  templateUrl: './fees.html',
  styleUrl: './fees.css',
})
export class Fees {

  feeDetails = {
    total: 50000,
    paid: 45000,
    pending: 5000
  };

  payments = [
    {
      receipt: 'REC001',
      date: '10 August 2026',
      description: 'Semester Tuition Fees',
      amount: 25000,
      status: 'Paid'
    },
    {
      receipt: 'REC002',
      date: '15 September 2026',
      description: 'Examination Fees',
      amount: 10000,
      status: 'Paid'
    },
    {
      receipt: 'REC003',
      date: '10 October 2026',
      description: 'College Development Fees',
      amount: 10000,
      status: 'Paid'
    }
  ];
}
