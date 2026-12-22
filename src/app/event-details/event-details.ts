import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventItem } from '../event-list/event-list';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  private route = inject(ActivatedRoute);
  eventId: string | null = null;
  event: EventItem | undefined;
events: EventItem[] = [
    { id: 1, title: 'Atelier TypeScript', category: 'Atelier', date: '2026-11-15', place: 'Campus', price: 0, imageUrl: 'assets/typescript.jpg', description: 'Découverte de TypeScript' },
    { id: 2, title: 'conférences JavaScript', category: 'conférences', date: '2026-11-15', place: 'Campus', price: 0, imageUrl: 'assets/javascript.jpg', description: 'Découverte de JavaScript' },
    { id: 3, title: 'rencontres Angular', category: 'rencontres', date: '2026-11-15', place: 'Campus', price: 10, imageUrl: 'assets/angular.jpg', description: 'Découverte d\'Angular' },
    { id: 4, title: 'cours React', category: 'cours', date: '2026-11-15', place: 'Campus', price: 15, imageUrl: 'assets/react.jpg', description: 'Découverte de React' },
    { id: 5, title: 'compétitions Vue', category: 'compétitions', date: '2026-11-15', place: 'Campus', price: 107, imageUrl: 'assets/vue.jpg', description: 'Découverte de Vue' },
    { id: 6, title: 'Atelier Svelte', category: 'Atelier', date: '2026-11-15', place: 'Campus', price: 20000, imageUrl: 'assets/svelte.jpg', description: 'Découverte de Svelte' },
  ];
  ngOnInit() {
    this.eventId = this.route.snapshot.paramMap.get('id');
    this.route.paramMap.subscribe(params => {
      this.eventId = params.get('id');
    });
    this.event = this.events.find(event => event.id === Number(this.eventId));
  }

}
