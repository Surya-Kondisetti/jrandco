import { Component } from '@angular/core';

@Component({
  selector: 'app-contact1',
  templateUrl: './contact1.component.html',
  styleUrls: ['./contact1.component.css']
})
export class Contact1Component {
 title = 'Ready to Transform Your Business?';
  description = 'Let\'s discuss how our solutions can address your unique challenges and drive your success.';
  nameLabel = 'Full Name';
  namePlaceholder = 'Your name';
  emailLabel = 'Email Address';
  emailPlaceholder = 'Your email';
  companyLabel = 'Company';
  companyPlaceholder = 'Your company';
  messageLabel = 'Message';
  messagePlaceholder = 'Tell us about your project or inquiry';
  consentLabel = 'I agree to receive communications from your company and understand that I can unsubscribe at any time.';
  submitLabel = 'Submit Inquiry';
  socialMediaLabel = 'Or connect with us on social media';

  name = '';
  email = '';
  company = '';
  message = '';
  consent = false;

  socialMedia = [
    { icon: 'ri-linkedin-fill' },
    { icon: 'ri-twitter-x-fill' },
    { icon: 'ri-facebook-fill' },
    { icon: 'ri-instagram-fill' }
  ];

  onSubmit() {
    if (!this.name || !this.email || !this.message) {
      alert('Please fill in all required fields.');
      return;
    }
    alert('Thank you for your inquiry! We will get back to you soon.');
    this.name = '';
    this.email = '';
    this.company = '';
    this.message = '';
    this.consent = false;
  }
}
