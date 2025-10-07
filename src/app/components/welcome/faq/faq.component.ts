import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
 faqs = [
    {
      question: 'How do I schedule a consultation?',
      answer: 'You can schedule a consultation through our online booking system or by calling our office.',
      expanded: false
    },
    {
      question: 'What information should I prepare for my first meeting?',
      answer: 'For your initial consultation, please bring any relevant documents related to your legal matter.',
      expanded: false
    },
    {
      question: 'How are your legal fees structured?',
      answer: 'We offer several fee arrangements depending on the nature of your legal matter.',
      expanded: false
    },
    {
      question: 'How can I contact J R & Co. Law Firm?',
      answer: 'You can contact us via phone, email, or by filling out the contact form on our website.',
      expanded: false
    },
    {
      question: 'What is your typical response time?',
      answer: 'We aim to respond to all inquiries within 24 hours during business days.',
      expanded: false
    },
    {
      question: 'Where is your office located?',
      answer: 'Our main office is located in [City, State], and we also offer online consultations for clients nationwide.',
      expanded: false
    }
  ];
}
