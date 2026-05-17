import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="topbar" [class.gone]="hidden">
      <div class="strip">
        <span class="loc">
          <span class="dot"></span>
          Two campuses · Downtown &amp; Northgate
        </span>

        <div class="contact">
          <a class="item" href="tel:+18002739000">
            <span class="ic">▸</span>
            +1 800 273 9000
          </a>
          <a class="item" href="mailto:hello&#64;apexmedical.com">
            <span class="ic">✕</span>
            hello&#64;apexmedical.com
          </a>
          <span class="lang">
            <button class="lang-btn active">EN</button>
            <span>·</span>
            <button class="lang-btn">FR</button>
            <span>·</span>
            <button class="lang-btn">ES</button>
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .topbar {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 750;
      background: var(--ink);
      color: #fff;
      transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
                  opacity 0.4s ease;
    }
    .topbar.gone {
      transform: translateY(-100%);
      opacity: 0;
    }

    .strip {
      max-width: 1500px;
      margin: 0 auto;
      padding: 10px 36px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }

    .loc {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: rgba(255, 255, 255, 0.85);
    }

    .dot {
      width: 6px; height: 6px;
      background: var(--sky);
      border-radius: 50%;
      animation: breath 5s ease-in-out infinite;
    }

    .contact {
      display: inline-flex;
      align-items: center;
      gap: 28px;
    }

    .item {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: rgba(255, 255, 255, 0.85);
      transition: color 0.3s ease;
    }
    .item:hover { color: var(--sky); }

    .ic { color: var(--sky); font-size: 0.6rem; }

    .lang {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: rgba(255, 255, 255, 0.55);
    }
    .lang-btn {
      color: rgba(255, 255, 255, 0.55);
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.18em;
      transition: color 0.3s ease;
    }
    .lang-btn.active, .lang-btn:hover { color: #fff; }

    @media (max-width: 920px) {
      .loc { display: none; }
      .strip { justify-content: center; padding: 8px 18px; }
      .contact { gap: 16px; flex-wrap: wrap; justify-content: center; }
      .item { font-size: 0.65rem; }
    }
  `]
})
export class TopbarComponent {
  hidden = false;

  @HostListener('window:scroll')
  onScroll() {
    this.hidden = window.scrollY > 200;
  }
}
