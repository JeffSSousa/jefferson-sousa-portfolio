
import { DOCUMENT } from '@angular/common';
import { Component, Renderer2, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);

  protected readonly menuOpen = signal(false);
  protected readonly darkMode = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleTheme(): void {
    this.darkMode.update((isDark) => {
      const nextTheme = !isDark;

      if (nextTheme) {
        this.renderer.setAttribute(
          this.document.documentElement,
          'data-theme',
          'dark',
        );
      } else {
        this.renderer.removeAttribute(this.document.documentElement, 'data-theme');
      }

      return nextTheme;
    });
  }
}
