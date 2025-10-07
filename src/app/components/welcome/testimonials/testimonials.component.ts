import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  testimonials = [
    {
      quote: 'The team at J R & Co. guided us through a complex partnership agreement smoothly and professionally.',
      name: 'Ravi Kumar',
      position: 'Managing Partner, SouthTech Solutions',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY8DgdZOpIbFKQvcbHXEowoiUb6X0sgAVGtw&s'
    },
    {
      quote: 'Thanks to their legal support, our family property dispute was resolved amicably and efficiently.',
      name: 'Lakshmi Priya',
      position: 'Entrepreneur, Vizag',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZmBqiWkFxedpAWZ_lIxCywCz6BScrjjzM9A&s'
    },
    {
      quote: 'J R & Co. handled our litigation matter with such precision and dedication. Highly recommended.',
      name: 'Arun Raj',
      position: 'Business Owner, Coimbatore',
      image: 'https://randomuser.me/api/portraits/men/76.jpg'
    }
  ];
}
