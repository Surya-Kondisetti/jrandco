import { Component } from '@angular/core';

@Component({
  selector: 'app-community-impact1',
  templateUrl: './community-impact1.component.html',
  styleUrls: ['./community-impact1.component.css']
})
export class CommunityImpact1Component {
 title = 'Our Community Impact';
  description = 'We\'re committed to giving back and creating positive change through technology and education.';

  proBonoTitle = 'Pro Bono Projects';
  proBonoProjects = [
    { icon: 'ri-heart-line', title: 'Nonprofit Tech Support', description: 'Provided free IT infrastructure upgrades for 12 local nonprofits serving underrepresented communities.' },
    { icon: 'ri-earth-line', title: 'Environmental Initiative', description: 'Developed carbon footprint tracking app for environmental organizations, now used by 20+ groups worldwide.' }
  ];

  educationTitle = 'Education & Mentorship';
  educationStats = [
    { label: 'Students Mentored', value: '150+', percentage: 75 },
    { label: 'Scholarship Recipients', value: '45', percentage: 60 },
    { label: 'Workshop Participants', value: '1,200+', percentage: 90 }
  ];

  partnersTitle = 'Our Partners';
  partners = [
    { icon: 'ri-microsoft-fill' },
    { icon: 'ri-google-fill' },
    { icon: 'ri-amazon-fill' },
    { icon: 'ri-netflix-fill' },
    { icon: 'ri-apple-fill' }
  ];
}
