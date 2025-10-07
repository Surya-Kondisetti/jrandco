import { Component } from '@angular/core';

@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html',
  styleUrls: ['./case-studies.component.css']
})
export class CaseStudiesComponent {
  caseStudies = [
    {
      title: 'Successful Merger of Tech Startups',
      category: 'Corporate Law',
      year: '2025',
      challenge: 'Two competing tech startups needed to navigate complex regulatory hurdles for a $50M merger while protecting intellectual property and ensuring compliance.',
      solution: 'Our corporate team structured a comprehensive merger strategy, conducted thorough due diligence, and negotiated favorable terms while addressing regulatory concerns.',
      outcome: 'Successful merger completed 30% faster than industry average, with all IP assets protected and zero regulatory issues. The combined entity secured $30M in additional funding post-merger.',
      testimonial: {
        quote: 'Their strategic approach and attention to detail made our complex merger process remarkably smooth. The team anticipated issues before they arose and provided creative solutions.',
        author: 'Alexander Winters',
        position: 'CEO, NexTech Solutions'
      }
    },
    // Add other case studies similarly
  ];
}
