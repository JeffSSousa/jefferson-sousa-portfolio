
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home | Jefferson Sousa',
    loadComponent: () =>
      import('./features/home/pages/home/home').then((m) => m.Home),
  },
  {
    path: 'sobre',
    title: 'Sobre | Jefferson Sousa',
    loadComponent: () =>
      import('./features/about/pages/about/about').then((m) => m.About),
  },
  {
    path: 'skills',
    title: 'Skills | Jefferson Sousa',
    loadComponent: () =>
      import('./features/skills/pages/skills/skills').then((m) => m.Skills),
  },
  {
    path: 'projetos',
    title: 'Projetos | Jefferson Sousa',
    loadComponent: () =>
      import('./features/projects/pages/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'experiencia',
    title: 'Experiência | Jefferson Sousa',
    loadComponent: () =>
      import('./features/experience/pages/experience/experience').then((m) => m.Experience),
  },
  {
    path: 'formacao',
    title: 'Formação | Jefferson Sousa',
    loadComponent: () =>
      import('./features/education/pages/education/education').then((m) => m.Education),
  },
  {
    path: 'contato',
    title: 'Contato | Jefferson Sousa',
    loadComponent: () =>
      import('./features/contact/pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
