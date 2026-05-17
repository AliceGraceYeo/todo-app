import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf, DatePipe } from '@angular/common';
import { TacheService } from '../../tache';
import { Tache } from '../../tache.model';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [RouterLink, NgIf, DatePipe],
  templateUrl: './detail.html',
  styleUrls: ['./detail.css']
})
export class DetailComponent implements OnInit {
  tache: Tache | undefined;

  constructor(
    private route: ActivatedRoute,
    private tacheService: TacheService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.tache = this.tacheService.getTacheParId(id);
  }
}