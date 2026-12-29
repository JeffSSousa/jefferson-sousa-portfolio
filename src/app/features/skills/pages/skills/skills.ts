import { Component } from '@angular/core';
import { SkillsContent } from '../../components/skills-content/skills-content';

@Component({
  selector: 'app-skills',
  imports: [
    SkillsContent
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {}
