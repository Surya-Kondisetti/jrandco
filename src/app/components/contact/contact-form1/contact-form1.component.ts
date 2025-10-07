import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-form1',
  templateUrl: './contact-form1.component.html',
  styleUrls: ['./contact-form1.component.css']
})
export class ContactForm1Component {
formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: false
  };

  onSubmit() {
    if (!this.formData.firstName || !this.formData.lastName || !this.formData.email || !this.formData.subject || !this.formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    console.log('Form submitted:', this.formData);
    alert('Thank you for your message! We will get back to you soon.');
    this.formData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      consent: false
    };
  }
}
