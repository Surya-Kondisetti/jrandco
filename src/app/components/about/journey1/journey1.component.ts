import { Component } from '@angular/core';

@Component({
  selector: 'app-journey1',
  templateUrl: './journey1.component.html',
  styleUrls: ['./journey1.component.css']
})
export class Journey1Component {
 title = 'Our Journey';
  description = 'From a small startup to an industry leader, our path has been defined by innovation, growth, and a commitment to excellence.';

  events = [
    { year: '2015', title: 'Company Founded', description: 'Started with a team of 5 passionate technologists in a small office in San Francisco, focusing on custom software development.', top: '24', right: false },
    { year: '2017', title: 'First Major Client', description: 'Secured our first enterprise client, a Fortune 500 financial services company, and expanded our team to 15 employees.', top: '24', right: true },
    { year: '2019', title: 'International Expansion', description: 'Opened our first international office in London, UK, and launched our proprietary cloud management platform.', top: '24', right: false },
    { year: '2021', title: 'Series A Funding', description: 'Secured $12M in Series A funding to accelerate product development and market expansion. Team grew to 30 members.', top: '24', right: true },
    { year: '2023', title: 'AI Division Launch', description: 'Established dedicated AI research division and partnered with leading universities on cutting-edge machine learning projects.', top: '24', right: false },
    { year: '2025', title: 'Today', description: 'Now a team of 48 experts serving clients across 4 continents, with a focus on AI-driven enterprise solutions and digital transformation.', top: '24', right: true }
  ];
}
