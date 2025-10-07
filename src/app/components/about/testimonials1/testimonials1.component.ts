import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials1',
  templateUrl: './testimonials1.component.html',
  styleUrls: ['./testimonials1.component.css']
})
export class Testimonials1Component {
  title = 'What Our Clients Say';
  description = 'We take pride in our clients\' success and the lasting relationships we\'ve built together.';

  testimonials = [
    {
      quote: 'Their team\'s technical expertise and commitment to understanding our business needs resulted in a solution that exceeded our expectations and drove measurable ROI within months.',
      name: 'Priya Menon',
      position: 'CIO, Global Financial Services',
      imageUrl: 'https://via.placeholder.com/100',
      rating: 5
    },
    {
      quote: 'We\'ve worked with several technology partners over the years, but none have matched the level of strategic insight and technical execution that this team delivers consistently.',
      name: 'Rahul Nair',
      position: 'CEO, TechNova Solutions',
      imageUrl: 'https://via.placeholder.com/100',
      rating: 5
    },
    {
      quote: 'The AI solution they implemented has transformed our customer service operations, reducing response times by 65% while improving satisfaction scores. A true game-changer.',
      name: 'Ananya Iyer',
      position: 'Director of Innovation, Retail Chain',
      imageUrl: 'https://via.placeholder.com/100',
      rating: 4.5
    },
    {
      quote: 'The legal advice and strategic guidance we received were instrumental in navigating complex regulatory challenges and achieving our business objectives.',
      name: 'Vikram Kapoor',
      position: 'Founder, HealthPlus Pharmacy',
      imageUrl: 'https://via.placeholder.com/100',
      rating: 5
    },
    {
      quote: 'Their innovative approach to problem-solving and dedication to client success are unparalleled. They have become a trusted partner in our growth journey.',
      name: 'Swati Reddy',
      position: 'CTO, EduTech Solutions',
      imageUrl: 'https://via.placeholder.com/100',
      rating: 4.5
    },
    {
      quote: 'Thanks to their expertise, we were able to streamline our operations and enhance efficiency, leading to significant cost savings and improved service delivery.',
      name: 'Arjun Desai',
      position: 'Operations Manager, LogiServe',
      imageUrl: 'https://via.placeholder.com/100',
      rating: 5
    }
  ];
}
