import { Component } from '@angular/core';

@Component({
  selector: 'app-faq1',
  templateUrl: './faq1.component.html',
  styleUrls: ['./faq1.component.css']
})
export class Faq1Component {
 faqs = [
    { question: 'What is the typical response time for inquiries?', answer: 'We strive to respond to all inquiries within 24 hours during business days. For urgent matters, please call our office directly.', isActive: false },
    { question: 'How can I schedule a meeting with your team?', answer: 'You can schedule a meeting by filling out our contact form or calling our office. Our team will coordinate with you to find a suitable time.', isActive: false },
    { question: 'What information should I include in my inquiry?', answer: 'Please include your name, contact information, a brief description of your request or question, and any relevant details about your business or project. The more information you provide, the better we can assist you.', isActive: false },
    { question: 'Do you offer support for existing clients?', answer: 'Yes, we offer dedicated support for our existing clients. If you\'re an existing client, please include your account or project details in your message for faster assistance.', isActive: false }
  ];

  toggleAccordion(faq: any) {
    faq.isActive = !faq.isActive;
  }
}
