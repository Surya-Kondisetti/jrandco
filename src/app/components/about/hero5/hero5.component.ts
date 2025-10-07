import { Component } from '@angular/core';

@Component({
  selector: 'app-hero5',
  templateUrl: './hero5.component.html',
  styleUrls: ['./hero5.component.css']
})
export class Hero5Component {
  title = 'Our Story';
  description = "We're on a mission to transform how businesses leverage technology to achieve extraordinary results. Since 2015, we've been at the forefront of innovation.";

  stats = [
    { value: '1M+', label: 'REPORTS ISSUED' },
    { value: '14', label: 'STATES' },
    { value: '400+', label: 'DISTRICTS' },
    { value: '900+', label: 'DATA SOURCES' },
    { value: '200M+', label: 'UNIQUE PROPERTIES' },
    { value: '500M+', label: 'DOCUMENTS' }
  ];

  ngAfterViewInit() {
    this.animateCounters();
  }

  animateCounters() {
    const counters = document.querySelectorAll('.stat-counter');
    counters.forEach(counter => {
      const targetText = counter.textContent || '0';
      const target = parseInt(targetText.replace(/\D/g, ''));
      let count = 0;
      const duration = 2000;
      const increment = target / (duration / 16);

      const updateCounter = () => {
        count += increment;
        if (count < target) {
          counter.textContent = `${Math.floor(count)}+`;
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = targetText;
        }
      };
      updateCounter();
    });
  }
}
