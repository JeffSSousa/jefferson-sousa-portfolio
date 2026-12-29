import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact-content',
  imports: [],
  templateUrl: './contact-content.html',
  styleUrl: './contact-content.scss',
})
export class ContactContent {
  protected readonly email = 'jejefferson57@gmail.com';
  protected readonly emailCopied = signal(false);

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.emailCopied.set(true);

      window.setTimeout(() => this.emailCopied.set(false), 2000);
    } catch (error) {
      console.error('Erro ao copiar e-mail:', error);
    }
  }
}
