import { Component } from '@angular/core';

@Component({
  selector: 'app-faqs',
  templateUrl: './faqs.component.html',
  styleUrls: ['./faqs.component.css']
})
export class FaqsComponent {
  searchQuery: string = '';
  faqCategories: string[] = ['General', 'Billing', 'Support'];
  activeTab: string = 'General';
  filteredFAQs: any[] = [];
  allFAQs: any[] = [
    { question: 'Question 1', answer: 'Answer 1', category: 'General' },
    { question: 'Question 2', answer: 'Answer 2', category: 'Billing' },
    { question: 'Question 3', answer: 'Answer 3', category: 'Support' },
    // Add more FAQs as needed
  ];

  setActiveTab(tab: string) {
    this.activeTab = tab;
    this.filterFAQs();
  }

  filterFAQs() {
    this.filteredFAQs = this.allFAQs.filter(faq => faq.category === this.activeTab);
  }

  constructor() {
    this.filterFAQs();
  }
}
