import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Silvan S — Senior Software Engineer & AI Engineer'
  },
  {
    path: 'about',
    component: About,
    title: 'About & Skills — Silvan S'
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact — Silvan S'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
