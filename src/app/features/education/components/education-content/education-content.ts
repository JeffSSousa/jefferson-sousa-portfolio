
import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface EducationItem {
  id: number;
  institution: string;
  course: string;
  degree: string;
  startDate: string;
  endDate: string;
  status: string;
  description: string;
  logo: string;
}

interface CourseItem {
  id: number;
  name: string;
  institution: string;
  completionDate: string;
  description: string;
  logo: string;
  technologies?: string[];
}

interface CertificationItem {
  id: number;
  name: string;
  institution: string;
  date: string;
  logo: string;
  credential?: string;
  link?: string;
}

type EducationCategory = 'education' | 'courses' | 'certifications';

@Component({
  selector: 'app-education-content',
  imports: [],
  templateUrl: './education-content.html',
  styleUrl: './education-content.scss',
})
export class EducationContent implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly expandedCategory = signal<EducationCategory | null>(null);

  protected readonly education = signal<EducationItem[]>([]);
  protected readonly courses = signal<CourseItem[]>([]);
  protected readonly certifications = signal<CertificationItem[]>([]);

  protected readonly tabs = [
    { id: 'education', name: 'Formação acadêmica' },
    { id: 'courses', name: 'Cursos' },
    { id: 'certifications', name: 'Certificações' },
  ] as const;

  ngOnInit(): void {
    this.loadEducation();
  }

  private loadEducation(): void {
    forkJoin({
      education: this.http.get<EducationItem[]>(
        '/assets/data/education/education.json',
      ),
      courses: this.http.get<CourseItem[]>(
        '/assets/data/education/courses.json',
      ),
      certifications: this.http.get<CertificationItem[]>(
        '/assets/data/education/certifications.json',
      ),
    }).subscribe({
      next: ({ education, courses, certifications }) => {
        this.education.set(education);
        this.courses.set(courses);
        this.certifications.set(certifications);
      },
      error: (error) => {
        console.error('Erro ao carregar dados de formação:', error);
      },
    });
  }

  protected toggleCategory(categoryId: EducationCategory): void {
    this.expandedCategory.update((current) =>
      current === categoryId ? null : categoryId,
    );
  }

  protected getAssetPath(path: string): string {
    return path.startsWith('/') ? path : `/${path}`;
  }
}
