import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { PotfolioComponent } from './components/potfolio/potfolio.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home' },
  { path: 'about', component: AboutComponent, title: 'About' },
  { path: 'contact', component: ContactComponent, title: 'Contact' },
  { path: 'portfolio', component: PotfolioComponent, title: 'Portfolio' },
  { path: 'notFound', component: NotFoundComponent, title: 'Not_Found' },
  { path: '**', component: NotFoundComponent, title: 'not-found' },
];
