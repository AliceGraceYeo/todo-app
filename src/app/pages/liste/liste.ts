import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { TacheService } from '../../tache';
import { Tache } from '../../tache.model';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [RouterLink, NgFor, NgIf, DatePipe],
  templateUrl: './liste.html',
  styleUrls: ['./liste.css']
})
export class ListeComponent implements OnInit {
  taches: Tache[] = [];

  constructor(private tacheService: TacheService) {}

  ngOnInit(): void {
    this.taches = this.tacheService.getTaches();
  }

  basculer(id: number): void {
    this.tacheService.basculerTerminee(id);
  }

  supprimer(id: number): void {
    this.tacheService.supprimerTache(id);
    this.taches = this.tacheService.getTaches();
  }
}