import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <mat-toolbar class="footer custom-footer">
      <span>© InnoAd - 2025</span>
    </mat-toolbar>
  `,
  styles: [`
    .footer {
      position: fixed;
      bottom: 0;
      width: 100%;
      color: white;
      font-weight: 500;
      justify-content: center;
    }

    /* 🎨 Nuevo degradado profesional */
    .custom-footer {
      background: linear-gradient(135deg, #000434 0%, #0082B8 50%, #0082B8 100%);
    }
  `]
})
export class FooterComponent {}
