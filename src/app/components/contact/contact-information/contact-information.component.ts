import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-information',
  templateUrl: './contact-information.component.html',
  styleUrls: ['./contact-information.component.css']
})
export class ContactInformationComponent {
 contacts = [
    { icon: 'ri-map-pin-line', title: 'Our Address', description: '101 Market Street, Suite 1500<br>San Francisco, CA 94105' },
    { icon: 'ri-phone-line', title: 'Phone Number', description: '+1 (415) 555-1234' },
    { icon: 'ri-mail-line', title: 'Email Address', description: 'info@companyname.com' },
    { icon: 'ri-time-line', title: 'Business Hours', description: 'Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday - Sunday: Closed' }
  ];
}
