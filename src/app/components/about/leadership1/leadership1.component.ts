import { Component } from '@angular/core';

@Component({
  selector: 'app-leadership1',
  templateUrl: './leadership1.component.html',
  styleUrls: ['./leadership1.component.css']
})
export class Leadership1Component {
  title = 'Meet Our Leadership';
  description = 'Our diverse team of experts brings decades of combined experience across technology, business strategy, and industry specialization.';

  leaders = [
    {
      imageUrl: 'https://via.placeholder.com/300',
      name: 'Rahul Menon',
      position: 'Chief Executive Officer',
      bio: 'Former VP at Techsoft with 15+ years of experience leading digital transformation initiatives for Fortune 500 companies.'
    },
    {
      imageUrl: 'https://via.placeholder.com/300',
      name: 'Anjali Kapoor',
      position: 'Chief Technology Officer',
      bio: 'IIT graduate with extensive background in AI and machine learning. Previously led engineering teams at leading tech firms.'
    },
    {
      imageUrl: 'https://via.placeholder.com/300',
      name: 'Vikram Nair',
      position: 'Chief Operations Officer',
      bio: 'Strategic operations expert with a background in management consulting. Specializes in scaling operations for high-growth tech companies.'
    },
    {
      imageUrl: 'https://via.placeholder.com/300',
      name: 'Priya Iyer',
      position: 'Chief Financial Officer',
      bio: 'Chartered Accountant with over 20 years of experience in financial management and strategic planning in multinational corporations.'
    },
    {
      imageUrl: 'https://via.placeholder.com/300',
      name: 'Arjun Reddy',
      position: 'Chief Marketing Officer',
      bio: 'Dynamic marketing professional with a proven track record in brand management and digital marketing strategies.'
    },
    {
      imageUrl: 'https://via.placeholder.com/300',
      name: 'Swati Desai',
      position: 'Chief Human Resources Officer',
      bio: 'HR specialist with expertise in talent acquisition, employee engagement, and organizational development.'
    }
  ];
}
