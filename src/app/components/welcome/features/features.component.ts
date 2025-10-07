import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.css']
})
export class FeaturesComponent {
 civilLawServices = [
  { title: 'Suit for Recovery', description: 'Recovery of money, estate, or property (movable/immovable).' },
  { title: 'Specific Performance', description: 'Enforcement of contracts or agreements in court.' },
  { title: 'Partition Suits', description: 'Division of movable or immovable properties legally.' },
  { title: 'Injunctions', description: 'Filing for temporary, permanent, or mandatory injunctions.' },
  { title: 'Declaration Suits', description: 'Petitions for rights and status declarations.' },
  { title: 'Guardianship Petitions', description: 'Petitions under Child & Wards Act and Guardianship Act.' },
  { title: 'Custody of Children', description: 'Legal custody, guardianship, and appointment cases.' },
  { title: 'Succession Matters', description: 'Probate, letter of administration, and succession certificates.' },
  { title: 'Succession Act Suits', description: 'Cases under Hindu and Indian Succession Acts.' },
  { title: 'Accident Claims', description: 'Claims before MACT for injury or wrongful death.' },
  { title: 'DRT Recovery', description: 'Recovery of financial debts before Debt Recovery Tribunals.' },
  { title: 'Service Law Petitions', description: 'Filing with CAT under service-related disputes.' },
  { title: 'Tribunal Matters', description: 'Petitions before SEBI, FERA, MRTP and other boards.' },
  { title: 'High/Supreme Court Writs', description: 'Writ petitions including Habeas Corpus, Mandamus, etc.' },
  { title: 'Appeals & Revisions', description: 'Review, Revision, Special Leave Petitions and more.' },
  { title: 'Other Civil Petitions', description: 'All permissible matters under the Civil Procedure Code, 1908.' }
];

}
