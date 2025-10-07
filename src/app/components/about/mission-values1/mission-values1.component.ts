import { Component } from '@angular/core';

@Component({
  selector: 'app-mission-values1',
  templateUrl: './mission-values1.component.html',
  styleUrls: ['./mission-values1.component.css']
})
export class MissionValues1Component {
  missionTitle = 'Our Mission';
  missionDescription = 'Satyameva Jayate';
  missionAdditional = 'We believe in creating lasting partnerships with our clients, understanding their unique challenges, and delivering tailored solutions that exceed expectations.';

  valuesTitle = 'Our Core Values';
  values = [
    { icon: 'ri-lightbulb-line', title: 'Innovation', description: 'We continuously explore new technologies and methodologies to deliver cutting-edge solutions.' },
    { icon: 'ri-team-line', title: 'Collaboration', description: 'We work closely with our clients, fostering partnerships built on trust and mutual success.' },
    { icon: 'ri-award-line', title: 'Excellence', description: 'We strive for excellence in everything we do, from code quality to client communication.' }
  ];
}
