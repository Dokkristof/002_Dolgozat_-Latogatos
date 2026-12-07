import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { TelepulesekComponent } from './telepulesek/telepulesek.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'telepulesek', component: TelepulesekComponent },
  { path: '**', redirectTo: 'home' }
];