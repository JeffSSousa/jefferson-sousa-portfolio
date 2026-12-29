import { Component } from '@angular/core';
import { AboutContent } from '../../components/about-content/about-content'

@Component({
  selector: 'app-about',
  imports: [
    AboutContent    
  ],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
