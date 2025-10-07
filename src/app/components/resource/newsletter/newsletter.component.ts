import { Component } from '@angular/core';

@Component({
  selector: 'app-newsletter',
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.css']
})
export class NewsletterComponent {
title = 'Stay Updated';
  description = 'Subscribe to our newsletter to receive the latest resources, news, and updates directly in your inbox.';
  email = '';
  consent = false;

  onSubmit() {
    if (!this.email || !this.consent) {
      alert('Please fill in all required fields and give consent.');
      return;
    }
    alert('Thank you for subscribing to our newsletter!');
    this.email = '';
    this.consent = false;
  }
}
