import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { AboutComponent } from './components/about/about.component';
import { PagenotfoundComponent } from './components/pagenotfound/pagenotfound.component';

import { ContactComponent } from './components/contact/contact.component';
import { ResourceComponent } from './components/resource/resource.component';
import { ServiceComponent } from './components/service/service.component';
import { ContractComponent } from './components/welcome/services/contract/contract.component';
import { LegalOpinionsComponent } from './components/welcome/services/legal-opinions/legal-opinions.component';
import { CriminalLitigationComponent } from './components/welcome/services/criminal-litigation/criminal-litigation.component';
import { GeneralLegalComponent } from './components/welcome/services/general-legal/general-legal.component';



const routes: Routes = [
  { path: '', component: WelcomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'services', component: ServiceComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'resources', component: ResourceComponent },
  { path: 'services/contract-drafting', component: ContractComponent },
  { path: 'services/legal-opinions', component: LegalOpinionsComponent },
  { path: 'services/criminal-litigation', component: CriminalLitigationComponent },
  { path: 'services/general-legal', component: GeneralLegalComponent },
  { path: '**', component: PagenotfoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
