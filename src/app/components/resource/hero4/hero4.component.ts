import { Component } from '@angular/core';

@Component({
  selector: 'app-hero4',
  templateUrl: './hero4.component.html',
  styleUrls: ['./hero4.component.css']
})
export class Hero4Component {
  title = 'Resources Hub';
  description = 'Explore our collection of articles, guides, videos, and tools designed to help you succeed.';
  searchQuery: string = '';
  filteredResources: any[] = [];

  resources = [
    {
      name: 'Corporate Law',
      description: 'Comprehensive legal support for businesses of all sizes, from formation to complex transactions and compliance matters.',
      type: 'Service',
      icon: 'ri-building-line',
      iconColor: 'text-blue-400',
      features: [
        'Business formation & structuring',
        'Mergers & acquisitions',
        'Corporate governance',
        'Regulatory compliance'
      ]
    },
    {
      name: 'Intellectual Property',
      description: 'Protection for your innovations, creative works, and brand identity through comprehensive IP strategies.',
      type: 'Service',
      icon: 'ri-file-paper-2-line',
      iconColor: 'text-green-400',
      features: [
        'Patent applications & prosecution',
        'Trademark registration',
        'Copyright protection',
        'IP litigation & enforcement'
      ]
    },
    {
      name: 'Contract Drafting Services',
      description: 'Professional drafting of contracts to ensure legal precision and protection of your interests.',
      type: 'Service',
      icon: 'ri-file-edit-line',
      iconColor: 'text-purple-400',
      features: [
        'Custom contract drafting',
        'Review and negotiation',
        'Contract management'
      ]
    },
    {
      name: 'Legal Opinions',
      description: 'Expert legal opinions to guide your decisions and ensure compliance with the law.',
      type: 'Service',
      icon: 'ri-file-list-line',
      iconColor: 'text-yellow-400',
      features: [
        'Legal opinion reports',
        'Vetting reports',
        'Compliance advisory'
      ]
    },
    {
      name: 'Criminal Litigation Services',
      description: 'Representation and defense in criminal litigation matters to protect your rights and interests.',
      type: 'Service',
      icon: 'ri-government-line',
      iconColor: 'text-red-400',
      features: [
        'Criminal defense',
        'Litigation support',
        'Legal representation'
      ]
    },
    {
      name: 'Patent Services',
      description: 'A Patent describes an invention for which the inventor claims the exclusive rights. A registered patent protects commercial inventions.',
      type: 'Service',
      icon: 'ri-lightbulb-line',
      iconColor: 'text-indigo-400',
      features: [
        'Patent application',
        'Patent prosecution',
        'Patent litigation'
      ]
    },
    {
      name: 'Trademark Services',
      description: 'This protects words, phrases, symbols, sounds, logos, smell, and color schemes that distinguish your products and services from those of your competitors.',
      type: 'Service',
      icon: 'ri-trademark-line',
      iconColor: 'text-pink-400',
      features: [
        'Trademark registration',
        'Trademark litigation',
        'Trademark enforcement'
      ]
    },
    {
      name: 'Copyright Services',
      description: 'It is a right which gives protection to the inimitable expression of ideas. This protects written or published works such as books, songs, films, web content, and artistic works.',
      type: 'Service',
      icon: 'ri-copyright-line',
      iconColor: 'text-teal-400',
      features: [
        'Copyright registration',
        'Copyright protection',
        'Copyright litigation'
      ]
    },
    {
      name: 'Design Services',
      description: 'This protects designs, such as drawings or computer models. These designs are controlled through the Designs Act 2000 and the Design Rules 2001.',
      type: 'Service',
      icon: 'ri-pencil-ruler-line',
      iconColor: 'text-orange-400',
      features: [
        'Design registration',
        'Design protection',
        'Design litigation'
      ]
    },
    {
      name: 'Business/Company Registration',
      description: 'We do registrations for Private Limited Company, One Person Company (OPC), Limited Liability Partnership (LLP), Partnership Firm, Sole Proprietorship, Public Limited Company Registration.',
      type: 'Service',
      icon: 'ri-briefcase-line',
      iconColor: 'text-cyan-400',
      features: [
        'Private Limited Company registration',
        'One Person Company (OPC) registration',
        'Limited Liability Partnership (LLP) registration',
        'Partnership Firm registration',
        'Sole Proprietorship registration',
        'Public Limited Company registration'
      ]
    }
  ];

  constructor() {
    this.filteredResources = [...this.resources];
  }

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.filteredResources = [...this.resources];
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.filteredResources = this.resources.filter(resource =>
      resource.name.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query) ||
      resource.type.toLowerCase().includes(query) ||
      resource.features.some((feature: string) => feature.toLowerCase().includes(query))
    );
  }
}
