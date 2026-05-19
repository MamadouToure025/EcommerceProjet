import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [
    RouterOutlet
  ],
  styleUrl: './app.css'
})
export class App {
  // Le composant racine ne gère plus le chargement des produits.
  // Cela est maintenant fait dans les composants de page (Home, NewArrivals, etc.)
}
