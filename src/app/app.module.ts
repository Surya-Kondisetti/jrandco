import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { AboutComponent } from './components/about/about.component';
import { ResourceComponent } from './components/resource/resource.component';
import { ContactComponent } from './components/contact/contact.component';

import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { PagenotfoundComponent } from './components/pagenotfound/pagenotfound.component';
import { HeroComponent } from './components/welcome/hero/hero.component';
import { FeaturesComponent } from './components/welcome/features/features.component';
import { TestimonialsComponent } from './components/welcome/testimonials/testimonials.component';
import { FaqComponent } from './components/welcome/faq/faq.component';
import { CtaComponent } from './components/welcome/cta/cta.component';
import { ServicesComponent } from './components/welcome/services/services.component';
import { ServiceComponent } from './components/service/service.component';
import { Hero1Component } from './components/service/hero1/hero1.component';
import { ServiceCategoriesComponent } from './components/service/service-categories/service-categories.component';
import { ServiceComparisonComponent } from './components/service/service-comparison/service-comparison.component';
import { AttorneyProfilesComponent } from './components/service/attorney-profiles/attorney-profiles.component';
import { CaseStudiesComponent } from './components/service/case-studies/case-studies.component';
import { FaqsComponent } from './components/service/faqs/faqs.component';
import { ContactFormComponent } from './components/service/contact-form/contact-form.component';
import { ServiceCardComponent } from './components/service/service-card/service-card.component';
import { AttorneyCardComponent } from './components/service/attorney-card/attorney-card.component';
import { CaseStudyComponent } from './components/service/case-study/case-study.component';
import { FaqItemComponent } from './components/service/faq-item/faq-item.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Hero2Component } from './components/contact/hero2/hero2.component';
import { ContactInformationComponent } from './components/contact/contact-information/contact-information.component';
import { Faq1Component } from './components/contact/faq1/faq1.component';
import { ContactForm1Component } from './components/contact/contact-form1/contact-form1.component';
import { ResourceCategories1Component } from './components/resource/resource-categories1/resource-categories1.component';
import { FeaturedResources1Component } from './components/resource/featured-resources1/featured-resources1.component';
import { NewsletterComponent } from './components/resource/newsletter/newsletter.component';
import { Hero4Component } from './components/resource/hero4/hero4.component';
import { Hero5Component } from './components/about/hero5/hero5.component';
import { MissionValues1Component } from './components/about/mission-values1/mission-values1.component';
import { Leadership1Component } from './components/about/leadership1/leadership1.component';
import { Journey1Component } from './components/about/journey1/journey1.component';
import { Testimonials1Component } from './components/about/testimonials1/testimonials1.component';
import { CommunityImpact1Component } from './components/about/community-impact1/community-impact1.component';
import { Locations1Component } from './components/about/locations1/locations1.component';
import { Awards1Component } from './components/about/awards1/awards1.component';
import { Contact1Component } from './components/about/contact1/contact1.component';
import { LegalOpinionsComponent } from './components/welcome/services/legal-opinions/legal-opinions.component';
import { ContractComponent } from './components/welcome/services/contract/contract.component';
import { CriminalLitigationComponent } from './components/welcome/services/criminal-litigation/criminal-litigation.component';
import { GeneralLegalComponent } from './components/welcome/services/general-legal/general-legal.component';
import { Hero6Component } from './components/welcome/services/contract/hero6/hero6.component';
import { CategoryFilter3Component } from './components/welcome/services/contract/category-filter3/category-filter3.component';
import { AgreementsGrid3Component } from './components/welcome/services/contract/agreements-grid3/agreements-grid3.component';
import { Cta3Component } from './components/welcome/services/contract/cta3/cta3.component';
import { Process1Component } from './components/welcome/services/contract/process1/process1.component';
import { Hero7Component } from './components/welcome/services/legal-opinions/hero7/hero7.component';
import { LegalOpinionsReportsComponent } from './components/welcome/services/legal-opinions/legal-opinions-reports/legal-opinions-reports.component';
import { Hero8Component } from './components/welcome/services/criminal-litigation/hero8/hero8.component';
import { CriminalOpinionsReportsComponent } from './components/welcome/services/criminal-litigation/criminal-opinions-reports/criminal-opinions-reports.component';



@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    AboutComponent,
    ResourceComponent,
    ContactComponent,
    NavbarComponent,
    FooterComponent,
    PagenotfoundComponent,
    HeroComponent,
    FeaturesComponent,
    TestimonialsComponent,
    FaqComponent,
    CtaComponent,
    ServicesComponent,
    ServiceComponent,
    Hero1Component,
    ServiceCategoriesComponent,
    ServiceComparisonComponent,
    AttorneyProfilesComponent,
    CaseStudiesComponent,
    FaqsComponent,
    ContactFormComponent,
    ServiceCardComponent,
    AttorneyCardComponent,
    CaseStudyComponent,
    FaqItemComponent,
    Hero2Component,
    ContactInformationComponent,
    Faq1Component,
    ContactForm1Component,
    ResourceCategories1Component,
    FeaturedResources1Component,
    NewsletterComponent,
    Hero4Component,
    Hero5Component,
    MissionValues1Component,
    Leadership1Component,
    Journey1Component,
    Testimonials1Component,
    CommunityImpact1Component,
    Locations1Component,
    Awards1Component,
    Contact1Component,
    LegalOpinionsComponent,
    ContractComponent,
    CriminalLitigationComponent,
    GeneralLegalComponent,
    Hero6Component,
    CategoryFilter3Component,
    AgreementsGrid3Component,
    Cta3Component,
    Process1Component,
    Hero7Component,
    LegalOpinionsReportsComponent,
    Hero8Component,
    CriminalOpinionsReportsComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
