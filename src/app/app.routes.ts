import { Routes } from '@angular/router';
import {NotFound} from './not-found/not-found';
import {EventList} from './event-list/event-list';
import {EventDetails} from './event-details/event-details';
import { Presentation } from './presentation/presentation';
export const routes: Routes = [
    { path: '', redirectTo: '/event', pathMatch: 'full' },
    { path: 'event', component: EventList },
    { path: 'event/:id', component: EventDetails },
    { path: "about" , loadComponent: () => import('./presentation/presentation').then(m => m.Presentation) },
    { path: '**', component: NotFound }
];
