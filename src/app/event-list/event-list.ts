import { Component, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
export interface EventItem {
  id: number;
  title: string;
  description: string;
  date: string;
  place: string;
  price: number;
  category: string;
  imageUrl: string;
}
@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {

  
categories = signal<string[]>(['Atelier', 'conférences', 'rencontres', 'cours', 'compétitions']);
events =signal<EventItem[]>([
  { id: 1, title: 'Atelier TypeScript', category: 'Atelier',
date: '2026-11-15', place: 'Campus', price: 0,
imageUrl: 'assets/typescript.jpg', description: 'Découverte de TypeScript' },
{ id: 2, title: 'conférences JavaScript', category: 'conférences',
date: '2026-11-15', place: 'Campus', price: 0,
imageUrl: 'assets/javascript.jpg', description: 'Découverte de JavaScript' },
{ id: 3, title: 'rencontres Angular', category: 'rencontres',
date: '2026-11-15', place: 'Campus', price: 10,
imageUrl: 'assets/angular.jpg', description: 'Découverte d\'Angular' },
{ id: 4, title: 'cours React', category: 'cours',
date: '2026-11-15', place: 'Campus', price: 15,
imageUrl: 'assets/react.jpg', description: 'Découverte de React' },
{ id: 5, title: 'compétitions Vue', category: 'compétitions',
date: '2026-11-15', place: 'Campus', price: 107,
imageUrl: 'assets/vue.jpg', description: 'Découverte de Vue' },
{ id: 6, title: 'Atelier Svelte', category: 'Atelier',
date: '2026-11-15', place: 'Campus', price: 20000,
imageUrl: 'assets/svelte.jpg', description: 'Découverte de Svelte' },

  ]);
  resetEvents=signal<EventItem[]>([
  { id: 1, title: 'Atelier TypeScript', category: 'Atelier',
date: '2026-11-15', place: 'Campus', price: 0,
imageUrl: 'assets/typescript.jpg', description: 'Découverte de TypeScript' },
{ id: 2, title: 'conférences JavaScript', category: 'conférences',
date: '2026-11-15', place: 'Campus', price: 0,
imageUrl: 'assets/javascript.jpg', description: 'Découverte de JavaScript' },
{ id: 3, title: 'rencontres Angular', category: 'rencontres',
date: '2026-11-15', place: 'Campus', price: 10,
imageUrl: 'assets/angular.jpg', description: 'Découverte d\'Angular' },
{ id: 4, title: 'cours React', category: 'cours',
date: '2026-11-15', place: 'Campus', price: 15,
imageUrl: 'assets/react.jpg', description: 'Découverte de React' },
{ id: 5, title: 'compétitions Vue', category: 'compétitions',
date: '2026-11-15', place: 'Campus', price: 107,
imageUrl: 'assets/vue.jpg', description: 'Découverte de Vue' },
{ id: 6, title: 'Atelier Svelte', category: 'Atelier',
date: '2026-11-15', place: 'Campus', price: 20000,
imageUrl: 'assets/svelte.jpg', description: 'Découverte de Svelte' },

  ]);

  favoriteEvents = signal<number[]>([]);
  toggleFavorite(eventId: number) {
   this.favoriteEvents.update(ids => 
    ids.includes(eventId) 
      ? ids.filter(id => id !== eventId) 
      : [...ids, eventId]                
  );
  }

  filterByCategory(category: string) {
    this.events.set(this.resetEvents());
    if (category) {
      this.events.set(this.events().filter(event => event.category === category));
    }
  }

}