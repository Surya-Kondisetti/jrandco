import { Component } from '@angular/core';

@Component({
  selector: 'app-awards1',
  templateUrl: './awards1.component.html',
  styleUrls: ['./awards1.component.css']
})
export class Awards1Component {
 title = 'Awards & Recognition';
  description = 'Our commitment to excellence has been recognized by industry leaders and organizations worldwide.';

  awards = [
    { icon: 'ri-award-fill', title: 'Best Tech Workplace', source: 'TechCrunch', year: '2023' },
    { icon: 'ri-trophy-fill', title: 'Innovation Award', source: 'AI Summit', year: '2022' },
    { icon: 'ri-medal-fill', title: 'Top 50 Startups', source: 'Forbes', year: '2021' },
    { icon: 'ri-star-fill', title: 'Excellence in UX', source: 'Design Awards', year: '2020' }
  ];

  certificationsTitle = 'Industry Certifications';
  certifications = [
    { icon: 'ri-shield-check-fill', label: 'ISO 27001' },
    { icon: 'ri-shield-check-fill', label: 'GDPR Compliant' },
    { icon: 'ri-shield-check-fill', label: 'SOC 2 Type II' },
    { icon: 'ri-shield-check-fill', label: 'HIPAA Compliant' },
    { icon: 'ri-shield-check-fill', label: 'PCI DSS' }
  ];
}
