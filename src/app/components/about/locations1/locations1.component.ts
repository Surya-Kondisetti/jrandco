import { Component } from '@angular/core';

@Component({
  selector: 'app-locations1',
  templateUrl: './locations1.component.html',
  styleUrls: ['./locations1.component.css']
})
export class Locations1Component {
title = 'Our Global Presence';
  description = 'With offices across major tech hubs, we\'re positioned to serve clients around the world.';
  globalHeadquarters = 'Global Headquarters';
  globalLocation = 'San Francisco, California';

  locations = [
    {
      city: 'San Francisco',
      label: 'Global Headquarters',
      address: '101 Market Street, Suite 1500\nSan Francisco, CA 94105',
      phone: '+1 (415) 555-1234',
      email: 'sf@companyname.com',
      hours: 'Mon-Fri 9AM-6PM PST'
    },
    {
      city: 'London',
      label: 'European Headquarters',
      address: '25 Old Broad Street\nLondon, EC2N 1HQ, UK',
      phone: '+44 20 7123 4567',
      email: 'london@companyname.com',
      hours: 'Mon-Fri 9AM-6PM GMT'
    },
    {
      city: 'Singapore',
      label: 'Asia-Pacific Headquarters',
      address: '1 Raffles Place, #20-01\nSingapore 048616',
      phone: '+65 6123 4567',
      email: 'singapore@companyname.com',
      hours: 'Mon-Fri 9AM-6PM SGT'
    }
  ];
}
