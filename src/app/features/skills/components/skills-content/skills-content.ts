
import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface SkillCategoryData {
  id: number;
  name: string;
}

interface SkillData {
  id: number;
  name: string;
  categoryId: number;
  description?: string;
  experience?: string;
  relatedTechnologies?: string[];
}

interface SkillCategory extends SkillCategoryData {
  skills: SkillData[];
}

@Component({
  selector: 'app-skills-content',
  imports: [],
  templateUrl: './skills-content.html',
  styleUrl: './skills-content.scss',
})
export class SkillsContent implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly categories = signal<SkillCategory[]>([]);
  protected readonly expandedCategory = signal<number | null>(null);
  protected readonly expandedSkill = signal<number | null>(null);

  ngOnInit(): void {
    this.loadSkills();
  }

  private loadSkills(): void {
    this.http
      .get<SkillCategoryData[]>('/assets/data/skills/categories.json')
      .subscribe((categories) => {
        this.http
          .get<SkillData[]>('/assets/data/skills/skills.json')
          .subscribe((skills) => {
            const result = categories.map((category) => ({
              ...category,
              skills: skills.filter(
                (skill) => skill.categoryId === category.id,
              ),
            }));

            this.categories.set(result);
          });
      });
  }

  protected toggleCategory(categoryId: number): void {
    this.expandedCategory.update((current) =>
      current === categoryId ? null : categoryId,
    );

    this.expandedSkill.set(null);
  }

  protected toggleSkill(skillId: number): void {
    this.expandedSkill.update((current) =>
      current === skillId ? null : skillId,
    );
  }
}
