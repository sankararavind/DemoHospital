import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="nav" [class.scrolled]="scrolled" [class.compact]="compact" [class.open]="menuOpen">
      <a class="brand" href="#top" (click)="navTo($event, '#top')">
        <span class="bm">Apex</span>
        <span class="bs serif-italic">medical center</span>
      </a>

      <ul class="links" role="menubar">
        <li *ngFor="let l of links">
          <a [href]="l.href" (click)="navTo($event, l.href)">
            <span class="lbl">
              <span class="lt">{{ l.label }}</span>
              <span class="lt alt">{{ l.label }}</span>
            </span>
          </a>
        </li>
      </ul>

      <div class="cta-cluster">
        <span class="hours">
          <span class="hours-dot"></span>
          Open today &middot; 07:00 — 22:00
        </span>
        <a href="#appointment" class="book magnetic" #book (click)="navTo($event, '#appointment')">
          <span class="book-bg"></span>
          <span class="book-text">Book appointment</span>
          <span class="book-arrow">→</span>
        </a>
      </div>

      <button class="burger" [class.open]="menuOpen" (click)="toggle()" aria-label="Menu">
        <span></span>
        <span></span>
      </button>
    </nav>

    <div class="drawer" [class.open]="menuOpen">
      <div class="drawer-grid">
        <div class="drawer-l">
          <span class="eyebrow">Index</span>
          <ul>
            <li *ngFor="let l of links; let i = index">
              <a [href]="l.href" (click)="navTo($event, l.href)">
                <span class="d-num">0{{ i + 1 }}</span>
                <span class="d-lbl">{{ l.label }}</span>
              </a>
            </li>
          </ul>
        </div>
        <div class="drawer-r">
          <span class="eyebrow">Reach us</span>
          <p class="d-line">+1 800 273 9000</p>
          <p class="d-line">hello&#64;apexmedical.com</p>
          <p class="d-quote serif-italic">"We answer the emergency line in under twelve seconds."</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .nav {
      position: fixed;
      top: 38px;
      left: 0; right: 0;
      z-index: 700;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 18px 36px;
      gap: 40px;
      background: transparent;
      border-bottom: 1px solid transparent;
      transition: top 0.55s cubic-bezier(0.16, 1, 0.3, 1),
                  background 0.5s ease,
                  padding 0.5s ease,
                  border-bottom-color 0.4s ease,
                  backdrop-filter 0.4s ease;
    }

    .nav.compact { top: 0; }

    .nav.scrolled {
      background: rgba(255, 255, 255, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom-color: var(--line);
      padding: 12px 36px;
    }

    .brand {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      color: var(--ink);
    }
    .bm {
      font-family: var(--display);
      font-size: 1.7rem;
      font-weight: 500;
      letter-spacing: -0.02em;
      font-variation-settings: 'opsz' 144, 'SOFT' 30;
    }
    .bs {
      font-family: var(--display);
      font-style: italic;
      font-size: 0.95rem;
      color: var(--blue);
      font-weight: 400;
    }

    .links {
      list-style: none;
      display: flex;
      gap: 36px;
      justify-content: center;
    }
    .links a {
      color: var(--ink);
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      font-weight: 500;
      opacity: 0.78;
      transition: opacity 0.3s ease;
    }
    .links a:hover { opacity: 1; }

    .lbl {
      position: relative;
      overflow: hidden;
      display: inline-block;
      height: 0.95rem;
      line-height: 0.95rem;
    }
    .lt {
      display: block;
      transition: transform 0.55s cubic-bezier(0.76, 0, 0.24, 1);
    }
    .lt.alt {
      position: absolute;
      top: 100%; left: 0;
      color: var(--blue);
    }
    .links a:hover .lt { transform: translateY(-100%); }

    .cta-cluster {
      display: flex;
      align-items: center;
      gap: 24px;
      justify-content: flex-end;
    }

    .hours {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--mono);
      font-size: 0.66rem;
      letter-spacing: 0.22em;
      color: var(--ink);
      opacity: 0.7;
      text-transform: uppercase;
    }
    .hours-dot {
      width: 6px; height: 6px;
      background: #1FB07A;
      border-radius: 50%;
      animation: breath 5s ease-in-out infinite;
    }

    .book {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 11px 22px 11px 24px;
      border-radius: 999px;
      color: #fff;
      overflow: hidden;
      isolation: isolate;
    }
    .book-bg {
      position: absolute;
      inset: 0;
      background: var(--blue);
      z-index: -1;
      transition: background 0.4s ease;
    }
    .book::after {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--ink);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: -1;
    }
    .book:hover::after { transform: scaleX(1); }

    .book-text {
      font-family: var(--display);
      font-size: 0.95rem;
      letter-spacing: 0.01em;
      font-weight: 500;
    }
    .book-arrow {
      font-family: var(--display);
      font-size: 1.05rem;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .book:hover .book-arrow { transform: translateX(4px) rotate(-6deg); }

    /* Burger */
    .burger {
      display: none;
      flex-direction: column;
      gap: 6px;
      align-items: flex-end;
      width: 28px;
      z-index: 720;
    }
    .burger span {
      display: block;
      height: 1.5px;
      background: var(--ink);
      transition: transform 0.5s cubic-bezier(0.76, 0, 0.24, 1),
                  width 0.5s cubic-bezier(0.76, 0, 0.24, 1);
    }
    .burger span:nth-child(1) { width: 28px; }
    .burger span:nth-child(2) { width: 18px; }
    .burger.open span:nth-child(1) { transform: translateY(4px) rotate(45deg); }
    .burger.open span:nth-child(2) { width: 28px; transform: translateY(-3px) rotate(-45deg); }

    /* Drawer */
    .drawer {
      position: fixed;
      inset: 0;
      background: var(--ink);
      color: #fff;
      z-index: 690;
      padding: 100px 36px 40px;
      transform: translateY(-100%);
      transition: transform 0.7s cubic-bezier(0.76, 0, 0.24, 1);
      pointer-events: none;
    }
    .drawer.open {
      transform: translateY(0);
      pointer-events: auto;
    }
    .drawer-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 40px;
      max-width: 1200px;
      margin: 0 auto;
      height: 100%;
      align-content: end;
      padding-bottom: 8vh;
    }
    .drawer ul {
      list-style: none;
      margin-top: 24px;
      display: grid;
      gap: 14px;
    }
    .drawer li a {
      display: inline-flex;
      align-items: baseline;
      gap: 18px;
      font-family: var(--display);
      font-size: clamp(2.4rem, 8vw, 5.5rem);
      color: #fff;
      line-height: 1;
      font-weight: 400;
    }
    .drawer li a:hover { color: var(--sky); }
    .d-num {
      font-family: var(--mono);
      font-size: 0.85rem;
      color: var(--sky);
      letter-spacing: 0.2em;
      align-self: flex-start;
      margin-top: 0.6em;
    }
    .drawer-r {
      align-self: end;
      border-left: 1px solid rgba(255, 255, 255, 0.14);
      padding-left: 36px;
    }
    .drawer-r .eyebrow { color: var(--sky); }
    .d-line {
      font-family: var(--mono);
      font-size: 0.85rem;
      letter-spacing: 0.18em;
      color: rgba(255, 255, 255, 0.85);
      margin-top: 14px;
    }
    .d-quote {
      margin-top: 36px;
      font-size: 1.4rem;
      color: var(--cream);
      max-width: 30ch;
    }

    @media (max-width: 1100px) {
      .hours { display: none; }
    }

    @media (max-width: 920px) {
      .nav { grid-template-columns: 1fr auto; padding: 14px 22px; gap: 18px; }
      .links { display: none; }
      .cta-cluster { display: none; }
      .burger { display: flex; }
      .drawer-grid { grid-template-columns: 1fr; gap: 24px; }
      .drawer-r { border-left: none; padding-left: 0; border-top: 1px solid rgba(255,255,255,0.14); padding-top: 24px; }
    }
  `]
})
export class NavComponent implements AfterViewInit {
  @ViewChild('book') book!: ElementRef<HTMLAnchorElement>;

  links = [
    { label: 'About',        href: '#stats' },
    { label: 'Departments',  href: '#departments' },
    { label: 'Doctors',      href: '#doctors' },
    { label: 'Locations',    href: '#locations' },
    { label: 'Appointment',  href: '#appointment' }
  ];

  scrolled = false;
  compact = false;
  menuOpen = false;

  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY;
    this.scrolled = y > 60;
    this.compact  = y > 200;
  }

  ngAfterViewInit() {
    if (this.book?.nativeElement) {
      this.attachMagnetic(this.book.nativeElement, 14);
    }
  }

  toggle() {
    this.menuOpen = !this.menuOpen;
    document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  navTo(e: Event, hash: string) {
    e.preventDefault();
    if (this.menuOpen) {
      this.menuOpen = false;
      document.body.style.overflow = '';
    }
    if (hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(hash);
    if (el) {
      const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  private attachMagnetic(el: HTMLElement, strength = 14) {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      xTo((e.clientX - cx) / (r.width / 2) * strength);
      yTo((e.clientY - cy) / (r.height / 2) * strength);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  }
}
