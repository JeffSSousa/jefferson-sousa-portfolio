import { Component } from '@angular/core';
import { ExperienceContent } from '../../components/experience-content/experience-content';

@Component({
  selector: 'app-experience',
  imports: [
    ExperienceContent
  ],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {}
