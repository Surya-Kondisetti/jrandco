import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-faq-item',
  templateUrl: './faq-item.component.html',
  styleUrls: ['./faq-item.component.css']
})
export class FaqItemComponent {
  @Input() faq: any;
  isActive: boolean = false;

  toggleAccordion() {
    this.isActive = !this.isActive;
  }
}
