import { Injectable } from '@angular/core';
import { Tache } from './tache.model';

@Injectable({ providedIn: 'root' })
export class TacheService {

  private taches: Tache[] = [
    { id: 1, titre: 'Apprendre Angular', description: 'Suivre le plan d\'apprentissage complet', terminee: false, dateCreation: new Date() },
    { id: 2, titre: 'Faire la calculatrice', description: 'Projet Angular terminé !', terminee: true, dateCreation: new Date() },
  ];

  private prochainId: number = 3;

  getTaches(): Tache[] { return this.taches; }

  getTacheParId(id: number): Tache | undefined {
    return this.taches.find(t => t.id === id);
  }

  ajouterTache(titre: string, description: string): void {
    this.taches.push({
      id: this.prochainId++,
      titre,
      description,
      terminee: false,
      dateCreation: new Date()
    });
  }

  basculerTerminee(id: number): void {
    const t = this.getTacheParId(id);
    if (t) t.terminee = !t.terminee;
  }

  supprimerTache(id: number): void {
    this.taches = this.taches.filter(t => t.id !== id);
  }
}