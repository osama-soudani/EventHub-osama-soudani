import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-presentation',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './presentation.html',
  styleUrl: './presentation.css',
})
export class Presentation {}
