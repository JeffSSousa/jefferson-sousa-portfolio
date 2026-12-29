import { Component } from '@angular/core';
import { ProjectsContent } from '../../components/projects-content/projects-content';

@Component({
  selector: 'app-projects',
  imports: [
    ProjectsContent
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {}
