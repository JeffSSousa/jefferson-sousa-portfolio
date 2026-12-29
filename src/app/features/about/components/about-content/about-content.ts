import { Component, signal, Signal } from '@angular/core';

@Component({
  selector: 'app-about-content',
  imports: [],
  templateUrl: './about-content.html',
  styleUrl: './about-content.scss',
})
export class AboutContent {
  protected readonly activeTab = signal<'professional' | 'personal'>(
    'professional',
  );

  protected selectTab(tab: 'professional' | 'personal'): void {
    this.activeTab.set(tab);
  }
}