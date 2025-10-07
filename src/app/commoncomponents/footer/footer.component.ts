import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  quickLinks = ['About Us', 'Our Services', 'Our Attorneys', 'Case Studies', 'Legal Resources', 'Careers'];
  practiceAreas = ['Corporate Law', 'Intellectual Property', 'Real Estate Law', 'Family Law', 'Immigration Law', 'Employment Law'];
}
