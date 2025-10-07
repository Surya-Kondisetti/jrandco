import { Component } from '@angular/core';

@Component({
  selector: 'app-resource-categories1',
  templateUrl: './resource-categories1.component.html',
  styleUrls: ['./resource-categories1.component.css']
})
export class ResourceCategories1Component {
title = 'Featured Resources';

  featuredResources = [
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Corporate Law',
      description: 'Comprehensive legal support for businesses of all sizes, from formation to complex transactions and compliance matters.',
      actionText: 'Learn More',
      icon: 'ri-building-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Intellectual Property',
      description: 'Protection for your innovations, creative works, and brand identity through comprehensive IP strategies.',
      actionText: 'Learn More',
      icon: 'ri-file-paper-2-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Contract Drafting Services',
      description: 'Professional drafting of contracts to ensure legal precision and protection of your interests.',
      actionText: 'Learn More',
      icon: 'ri-file-edit-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Legal Opinions',
      description: 'Expert legal opinions to guide your decisions and ensure compliance with the law.',
      actionText: 'Learn More',
      icon: 'ri-file-list-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Criminal Litigation Services',
      description: 'Representation and defense in criminal litigation matters to protect your rights and interests.',
      actionText: 'Learn More',
      icon: 'ri-government-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Patent Services',
      description: 'A Patent describes an invention for which the inventor claims the exclusive rights. A registered patent protects commercial inventions.',
      actionText: 'Learn More',
      icon: 'ri-lightbulb-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Trademark Services',
      description: 'This protects words, phrases, symbols, sounds, logos, smell, and color schemes that distinguish your products and services from those of your competitors.',
      actionText: 'Learn More',
      icon: 'ri-trademark-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Copyright Services',
      description: 'It is a right which gives protection to the inimitable expression of ideas. This protects written or published works such as books, songs, films, web content, and artistic works.',
      actionText: 'Learn More',
      icon: 'ri-copyright-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Design Services',
      description: 'This protects designs, such as drawings or computer models. These designs are controlled through the Designs Act 2000 and the Design Rules 2001.',
      actionText: 'Learn More',
      icon: 'ri-pencil-ruler-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Service',
      duration: '',
      title: 'Business/Company Registration',
      description: 'We do registrations for Private Limited Company, One Person Company (OPC), Limited Liability Partnership (LLP), Partnership Firm, Sole Proprietorship, Public Limited Company Registration.',
      actionText: 'Learn More',
      icon: 'ri-briefcase-line'
    }
  ];
}
