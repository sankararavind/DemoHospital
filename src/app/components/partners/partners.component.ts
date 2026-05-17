import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="partners">
      <div class="head-strip">
        <span class="eyebrow">In-network with</span>
        <span class="meta">38 insurers &middot; A sliding scale for eight common procedures &middot; No-question-asked financial aid for emergencies</span>
      </div>

      <div class="track-wrap">
        <div class="track">
          <span class="brand" *ngFor="let b of brands">
            <span class="brand-mark">{{ b.mark }}</span>
            <span class="brand-name">{{ b.name }}</span>
          </span>
          <span class="brand" *ngFor="let b of brands" aria-hidden="true">
            <span class="brand-mark">{{ b.mark }}</span>
            <span class="brand-name">{{ b.name }}</span>
          </span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .partners {
      position: relative;
      padding: 90px 36px;
      background: var(--ink);
      color: #fff;
      overflow: hidden;
    }

    .head-strip {
      max-width: 1300px;
      margin: 0 auto 50px;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
      padding-bottom: 22px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }
    .head-strip .eyebrow { color: var(--sky); }
    .meta {
      font-family: var(--display);
      font-size: 0.95rem;
      color: rgba(255, 255, 255, 0.78);
      max-width: 60ch;
      font-style: italic;
    }

    .track-wrap {
      mask-image: linear-gradient(90deg, transparent, black 6%, black 94%, transparent);
      -webkit-mask-image: linear-gradient(90deg, transparent, black 6%, black 94%, transparent);
      overflow: hidden;
    }

    .track {
      display: inline-flex;
      gap: 70px;
      white-space: nowrap;
      animation: marquee 38s linear infinite;
    }

    .partners:hover .track {
      animation-play-state: paused;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 16px;
      flex-shrink: 0;
      transition: opacity 0.4s ease, transform 0.4s ease;
      opacity: 0.65;
    }
    .brand:hover { opacity: 1; transform: translateY(-2px); }

    .brand-mark {
      width: 32px;
      height: 32px;
      border: 1px solid rgba(255, 255, 255, 0.4);
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--display);
      font-size: 1rem;
      color: var(--sky);
      flex-shrink: 0;
    }
    .brand-name {
      font-family: var(--display);
      font-size: 1.4rem;
      letter-spacing: 0.04em;
      color: #fff;
      font-weight: 400;
    }

    @media (max-width: 720px) {
      .partners { padding: 60px 18px; }
      .brand-name { font-size: 1.15rem; }
      .meta { font-size: 0.9rem; }
    }
  `]
})
export class PartnersComponent {
  brands = [
    { mark: 'A', name: 'Aetna' },
    { mark: 'B', name: 'BlueShield' },
    { mark: 'C', name: 'Cigna' },
    { mark: 'U', name: 'UnitedHealth' },
    { mark: 'H', name: 'Humana' },
    { mark: 'K', name: 'Kaiser' },
    { mark: 'M', name: 'Medicare' },
    { mark: 'A', name: 'Anthem' },
    { mark: 'M', name: 'Molina' },
    { mark: 'C', name: 'Centene' },
    { mark: 'J', name: 'JCI Accredited' },
    { mark: 'N', name: 'NABH' }
  ];
}
