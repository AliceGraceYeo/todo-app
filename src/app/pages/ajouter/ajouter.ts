import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TacheService } from '../../tache';

@Component({
  selector: 'app-ajouter',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './ajouter.html',
  styleUrls: ['./ajouter.css']
})
export class AjouterComponent {
  titre: string = '';
  description: string = '';

  constructor(private tacheService: TacheService, private router: Router) {}

  soumettre(): void {
    if (!this.titre.trim()) return;
    this.tacheService.ajouterTache(this.titre, this.description);
    this.router.navigate(['/']);
  }
}