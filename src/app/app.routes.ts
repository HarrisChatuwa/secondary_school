import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { AcademicsComponent } from './pages/academics/academics.component';
import { AdmissionsComponent } from './pages/admissions/admissions.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home - Secondary School' },
  { path: 'about', component: AboutComponent, title: 'About Us - Secondary School' },
  { path: 'academics', component: AcademicsComponent, title: 'Academics - Secondary School' },
  { path: 'admissions', component: AdmissionsComponent, title: 'Admissions - Secondary School' },
  { path: 'contact', component: ContactComponent, title: 'Contact Us - Secondary School' },
  { path: '**', redirectTo: '' }
];
