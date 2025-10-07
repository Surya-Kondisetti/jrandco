import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
 services = [
  {
    icon: 'ri-file-list-3-line',
    title: 'Contract Drafting Services',
    description: 'We draft clear, customized legal agreements including NDAs, lease, vendor, and employment contracts.',
    route: '/services/contract-drafting'
  },
  {
    icon: 'ri-search-eye-line',
    title: 'Legal Opinions',
    description: 'Get expert legal insights and written opinions on compliance, legality, and risk assessments.',
    route: '/services/legal-opinions'
  },
  {
    icon: 'ri-shield-user-line',
    title: 'Criminal Litigation Services',
    description: 'Robust legal representation in criminal defense, including bail, trial, and appeals.',
    route: '/services/criminal-litigation'
  },
  // {
  //   icon: 'ri-briefcase-4-line',
  //   title: 'General Legal Services',
  //   description: 'From dispute resolution to legal notices, we offer a broad range of legal support services.',
  //   route: '/services/general-legal'
  // }
];

}
