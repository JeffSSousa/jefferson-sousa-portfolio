
import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Experience {
  id: number;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  activities?: string[];
  technologies?: string[];
}

@Component({
  selector: 'app-experience-content',
  imports: [],
  templateUrl: './experience-content.html',
  styleUrl: './experience-content.scss',
})
export class ExperienceContent implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly experiences = signal<Experience[]>([]);

  ngOnInit(): void {
    this.loadExperience();
  }

  private loadExperience(): void {
    this.http
      .get<Experience[]>('/assets/data/experience/experience.json')
      .subscribe({
        next: (experiences) => {
          this.experiences.set(experiences);
        },
        error: (error) => {
          console.error(
            'Erro ao carregar dados da experiência:',
            error,
          );
        },
      });
  }
}
