import { Component } from '@angular/core';

@Component({
  selector: 'app-service-comparison',
  templateUrl: './service-comparison.component.html',
  styleUrls: ['./service-comparison.component.css']
})
export class ServiceComparisonComponent {
  packages = [
    {
      name: 'Basic',
      price: '$1,500',
      period: 'per month',
      features: [
        { name: 'Dedicated Attorney', value: 'Junior Attorney' },
        { name: 'Monthly Consultation Hours', value: '5 hours' },
        { name: 'Document Review', value: 'Up to 25 pages' },
        { name: 'Contract Drafting', value: false },
        { name: 'Response Time', value: 'Within 48 hours' },
        { name: 'Legal Compliance Audit', value: false },
        { name: 'Litigation Support', value: false },
        { name: 'Priority Support', value: false }
      ],
      isRecommended: false
    },
    {
      name: 'Professional',
      price: '$3,500',
      period: 'per month',
      features: [
        { name: 'Dedicated Attorney', value: 'Senior Attorney' },
        { name: 'Monthly Consultation Hours', value: '15 hours' },
        { name: 'Document Review', value: 'Up to 100 pages' },
        { name: 'Contract Drafting', value: true },
        { name: 'Response Time', value: 'Within 24 hours' },
        { name: 'Legal Compliance Audit', value: true },
        { name: 'Litigation Support', value: false },
        { name: 'Priority Support', value: true }
      ],
      isRecommended: true
    },
    {
      name: 'Enterprise',
      price: '$7,500',
      period: 'per month',
      features: [
        { name: 'Dedicated Attorney', value: 'Partner-level Attorney' },
        { name: 'Monthly Consultation Hours', value: 'Unlimited' },
        { name: 'Document Review', value: 'Unlimited' },
        { name: 'Contract Drafting', value: true },
        { name: 'Response Time', value: 'Within 4 hours' },
        { name: 'Legal Compliance Audit', value: true },
        { name: 'Litigation Support', value: true },
        { name: 'Priority Support', value: true }
      ],
      isRecommended: false
    }
  ];

  isBoolean(value: any): boolean {
    return typeof value === 'boolean';
  }
}
