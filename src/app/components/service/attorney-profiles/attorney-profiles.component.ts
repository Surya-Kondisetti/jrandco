import { Component } from '@angular/core';

@Component({
  selector: 'app-attorney-profiles',
  templateUrl: './attorney-profiles.component.html',
  styleUrls: ['./attorney-profiles.component.css']
})
export class AttorneyProfilesComponent {
  attorneys = [
    {
      name: 'Priya Sharma, J.D.',
      title: 'Corporate Law Specialist',
      experience: '18 years experience',
      education: 'National Law School of India University, Bangalore',
      languages: 'English, Hindi, French'
    },
    {
      name: 'Rahul Verma, J.D.',
      title: 'Intellectual Property Expert',
      experience: '12 years experience',
      education: 'Nalsar University of Law, Hyderabad',
      languages: 'English, Hindi, Telugu'
    },
    {
      name: 'Ananya Gupta, J.D.',
      title: 'Criminal Litigation Specialist',
      experience: '15 years experience',
      education: 'The West Bengal National University of Sciences, Kolkata',
      languages: 'English, Hindi, Bengali'
    },
    {
      name: 'Vikram Singh, J.D.',
      title: 'Contract Law Expert',
      experience: '10 years experience',
      education: 'National Law University, Delhi',
      languages: 'English, Hindi, Punjabi'
    },
    {
      name: 'Neha Patel, J.D.',
      title: 'Family Law Specialist',
      experience: '14 years experience',
      education: 'Gujarat National Law University, Gandhinagar',
      languages: 'English, Hindi, Gujarati'
    },
    {
      name: 'Arjun Mehta, J.D.',
      title: 'Real Estate Law Expert',
      experience: '11 years experience',
      education: 'Rajiv Gandhi National University of Law, Patiala',
      languages: 'English, Hindi, Marathi'
    },
    {
      name: 'Swati Iyer, J.D.',
      title: 'Environmental Law Specialist',
      experience: '9 years experience',
      education: 'Tamil Nadu National Law School, Tiruchirappalli',
      languages: 'English, Hindi, Tamil'
    },
    {
      name: 'Ravi Kumar, J.D.',
      title: 'Labor Law Expert',
      experience: '13 years experience',
      education: 'Dr. Ram Manohar Lohiya National Law University, Lucknow',
      languages: 'English, Hindi, Bhojpuri'
    }
  ];

  currentIndex = 0;
  visibleAttorneys: any[] = [];

  constructor() {
    this.updateVisibleAttorneys();
  }

  updateVisibleAttorneys() {
    this.visibleAttorneys = [];
    for (let i = 0; i < 5; i++) {
      const index = (this.currentIndex + i) % this.attorneys.length;
      this.visibleAttorneys.push(this.attorneys[index]);
    }
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.attorneys.length;
    this.updateVisibleAttorneys();
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.attorneys.length) % this.attorneys.length;
    this.updateVisibleAttorneys();
  }
}
