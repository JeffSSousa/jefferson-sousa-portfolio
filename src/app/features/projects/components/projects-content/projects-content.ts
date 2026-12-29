
import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface ProjectCategory {
  id: number;
  name: string;
}

interface Project {
  id: number;
  name: string;
  cover: string;
  categoryIds: number[];
  shortDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  architecture: string;
  decisions: string[];
  challenges: string[];
  result: string;
  github: string | null;
  demo: string | null;
}

@Component({
  selector: 'app-projects-content',
  imports: [],
  templateUrl: './projects-content.html',
  styleUrl: './projects-content.scss',
})
export class ProjectsContent implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly categories = signal<ProjectCategory[]>([]);
  protected readonly projects = signal<Project[]>([]);

  protected readonly activeCategory = signal<number | null>(null);
  protected readonly selectedProject = signal<Project | null>(null);

  protected readonly filteredProjects = computed(() => {
    const categoryId = this.activeCategory();

    if (categoryId === null) {
      return this.projects();
    }

    return this.projects().filter((project) =>
      project.categoryIds.includes(categoryId),
    );
  });

  private previousBodyOverflow = '';

  ngOnInit(): void {
    this.loadProjects();
  }

  private loadProjects(): void {
    forkJoin({
      categories: this.http.get<ProjectCategory[]>(
        '/assets/data/projects/categories.json',
      ),
      projects: this.http.get<Project[]>(
        '/assets/data/projects/projects.json',
      ),
    }).subscribe({
      next: ({ categories, projects }) => {
        this.categories.set(categories);
        this.projects.set(projects);
      },
      error: (error) => {
        console.error('Erro ao carregar os projetos:', error);
      },
    });
  }

  protected selectCategory(categoryId: number | null): void {
    this.activeCategory.set(categoryId);
  }

  protected openProjectModal(project: Project): void {
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    this.selectedProject.set(project);
  }

  protected closeProjectModal(): void {
    this.selectedProject.set(null);
    document.body.style.overflow = this.previousBodyOverflow;
  }

  @HostListener('document:keydown.escape')
  protected onEscapeKey(): void {
    if (this.selectedProject() !== null) {
      this.closeProjectModal();
    }
  }
}
