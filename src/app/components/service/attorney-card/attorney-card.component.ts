import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-attorney-card',
  templateUrl: './attorney-card.component.html',
  styleUrls: ['./attorney-card.component.css']
})
export class AttorneyCardComponent {
  @Input() attorney: any;
}
