import { Component, input, model, output } from '@angular/core';
import { EventItem } from '../event-list/event-list';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-card',
  imports: [UpperCasePipe,CurrencyPipe,DatePipe,RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event=input.required<EventItem>();
  isFavorite=input.required<boolean>();
  favoriteToggled=output<number>();
  toggleFavorite() {
    this.favoriteToggled.emit(this.event().id);
  }
}