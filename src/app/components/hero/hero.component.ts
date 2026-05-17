import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ContourComponent } from '../contour/contour.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ContourComponent],
  template: `
    <section class="hero" id="top">
      <div class="hero-bg">
        <div class="halo halo-1"></div>
        <div class="halo halo-2"></div>
        <app-contour mode="hero" lineColor="#1E90FF" [delay]="0.2"></app-contour>
      </div>

      <aside class="margin-l">
        <span class="m-vert">Apex&nbsp;·&nbsp;Est.&nbsp;1972</span>
      </aside>

      <aside class="margin-r">
        <span class="m-vert">REF&nbsp;/&nbsp;NM-001</span>
      </aside>

      <div class="hero-grid">
        <div class="hero-text">
          <span class="eyebrow">A teaching hospital, two campuses</span>

          <h1>
            <span class="reveal-line">
              <span class="reveal-word">Care</span>
              <span class="reveal-word">that</span>
              <span class="reveal-word">begins</span>
            </span>
            <span class="reveal-line italic">
              <span class="reveal-word">with</span>
              <span class="reveal-word">listening.</span>
            </span>
          </h1>

          <p class="lede fade-up">
            Apex is built around a quieter idea of medicine &mdash;
            longer first appointments, smaller wards, and an emergency
            line answered in <span class="serif-italic">under twelve seconds</span>.
          </p>

          <div class="cta-row fade-up">
            <a class="cta magnetic" href="#appointment" #cta (click)="navTo($event, '#appointment')">
              <span class="cta-circle">
                <span class="cta-arrow">→</span>
              </span>
              <span class="cta-label">
                <span>Book an appointment</span>
                <span class="alt serif-italic">Book an appointment</span>
              </span>
            </a>

            <a class="phone" href="tel:+18002739000">
              <span class="ph-label">or call</span>
              <span class="ph-num">+1&nbsp;800&nbsp;273&nbsp;9000</span>
            </a>
          </div>

          <div class="hero-meta fade-up">
            <div class="meta-item">
              <span class="mi-num">07s</span>
              <span class="mi-lbl">Avg. emergency<br>line answer</span>
            </div>
            <div class="meta-divider"></div>
            <div class="meta-item">
              <span class="mi-num">240</span>
              <span class="mi-lbl">Specialists<br>across 24 fields</span>
            </div>
            <div class="meta-divider"></div>
            <div class="meta-item">
              <span class="mi-num">4.9</span>
              <span class="mi-lbl">Patient rating<br>across 18k reviews</span>
            </div>
          </div>
        </div>

        <div class="hero-portrait" #portrait>
          <div class="portrait-frame duotone">
            <img class="duotone-img"
                 src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=1200&q=80&auto=format&fit=crop"
                 alt="Apex Medical Center physician portrait" />
            <span class="pf-tag">PORTRAIT&nbsp;·&nbsp;DR.&nbsp;A.&nbsp;LARSEN</span>
            <span class="pf-bracket pf-tl"></span>
            <span class="pf-bracket pf-tr"></span>
            <span class="pf-bracket pf-bl"></span>
            <span class="pf-bracket pf-br"></span>
          </div>

          <div class="badge badge-1">
            <span class="b-num">+</span>
            <span class="b-text">
              <span class="b-l">In-network with</span>
              <span class="b-h">38 insurers</span>
            </span>
          </div>

          <div class="badge badge-2">
            <span class="b-pulse">
              <span class="bp-dot"></span>
            </span>
            <span class="b-text">
              <span class="b-l">Open today</span>
              <span class="b-h">07:00 — 22:00</span>
            </span>
          </div>
        </div>
      </div>

      <div class="hero-foot">
        <div class="foot-l">
          <span class="foot-tag">Trusted accreditation by</span>
          <span class="foot-marks">
            <span>JCI</span>
            <span class="dot"></span>
            <span>NABH</span>
            <span class="dot"></span>
            <span>ISO 9001</span>
            <span class="dot"></span>
            <span>HIPAA</span>
          </span>
        </div>
        <div class="foot-r">
          <span class="serif-italic">Scroll to read</span>
          <span class="foot-line"><i></i></span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      min-height: 100vh;
      width: 100%;
      padding: 200px 36px 30px;
      background: linear-gradient(180deg, var(--mist) 0%, var(--paper) 80%);
      overflow: hidden;
    }

    .hero-bg { position: absolute; inset: 0; pointer-events: none; }
    .halo {
      position: absolute;
      border-radius: 50%;
      filter: blur(90px);
      animation: breath 6s ease-in-out infinite;
    }
    .halo-1 {
      top: -10%;
      right: -5%;
      width: 640px;
      height: 640px;
      background: radial-gradient(circle, rgba(30, 144, 255, 0.35), transparent 65%);
    }
    .halo-2 {
      bottom: -20%;
      left: -8%;
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, rgba(0, 181, 255, 0.25), transparent 65%);
      animation-delay: -2s;
    }

    .margin-l, .margin-r {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 36px;
      display: flex;
      align-items: center;
      pointer-events: none;
      z-index: 3;
    }
    .margin-l { left: 0; }
    .margin-r { right: 0; }
    .m-vert {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.55;
    }
    .margin-r .m-vert { transform: rotate(0deg); }

    .hero-grid {
      position: relative;
      z-index: 2;
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 70px;
      align-items: end;
    }

    .hero-text {
      display: flex;
      flex-direction: column;
      gap: 36px;
    }

    h1 {
      font-size: clamp(3.2rem, 8vw, 7.2rem);
      line-height: 0.95;
      color: var(--ink);
      font-variation-settings: 'opsz' 144, 'SOFT' 30, 'WONK' 0;
      letter-spacing: -0.025em;
    }
    h1 .italic {
      font-style: italic;
      color: var(--blue);
    }

    .reveal-word {
      margin-right: 0.18em;
    }

    .lede {
      font-family: var(--display);
      font-weight: 300;
      font-size: 1.3rem;
      line-height: 1.5;
      max-width: 50ch;
      color: var(--ink);
      opacity: 0.85;
    }

    .cta-row {
      display: flex;
      align-items: center;
      gap: 30px;
      flex-wrap: wrap;
    }

    .cta {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 18px;
      padding: 6px;
      color: var(--ink);
    }

    .cta-circle {
      width: 78px;
      height: 78px;
      border-radius: 50%;
      background: var(--blue);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 14px 30px rgba(30, 144, 255, 0.35);
    }
    .cta:hover .cta-circle { background: var(--ink); }

    .cta-arrow {
      font-family: var(--display);
      font-size: 1.7rem;
      color: #fff;
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .cta:hover .cta-arrow { transform: translateX(4px); }

    .cta-label {
      position: relative;
      overflow: hidden;
      display: inline-block;
      height: 1.2em;
      font-family: var(--display);
      font-size: 1.5rem;
      letter-spacing: 0.01em;
      font-weight: 500;
    }
    .cta-label > span {
      display: block;
      transition: transform 0.55s cubic-bezier(0.76, 0, 0.24, 1);
    }
    .cta-label .alt {
      position: absolute;
      top: 100%; left: 0;
      color: var(--blue);
    }
    .cta:hover .cta-label > span { transform: translateY(-100%); }

    .phone {
      display: inline-flex;
      flex-direction: column;
      gap: 2px;
      color: var(--ink);
      transition: color 0.3s ease;
    }
    .phone:hover { color: var(--blue); }
    .ph-label {
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--blue);
    }
    .ph-num {
      font-family: var(--display);
      font-size: 1.3rem;
      letter-spacing: 0.01em;
      font-weight: 500;
    }

    /* Stats meta strip */
    .hero-meta {
      display: flex;
      align-items: stretch;
      gap: 24px;
      padding-top: 28px;
      border-top: 1px solid var(--line);
      max-width: 540px;
    }
    .meta-item { display: flex; flex-direction: column; gap: 6px; }
    .mi-num {
      font-family: var(--display);
      font-size: 2rem;
      line-height: 1;
      color: var(--ink);
      font-weight: 500;
    }
    .mi-lbl {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.65;
      line-height: 1.4;
    }
    .meta-divider {
      width: 1px;
      background: var(--line);
    }

    /* Portrait */
    .hero-portrait {
      position: relative;
      width: 100%;
      max-width: 480px;
      justify-self: end;
      margin-bottom: 50px;
      will-change: transform;
    }

    .portrait-frame {
      position: relative;
      width: 100%;
      aspect-ratio: 4/5;
      border: 1px solid var(--line);
      overflow: hidden;
      background: var(--ink);
    }

    .pf-tag {
      position: absolute;
      bottom: 16px;
      left: 16px;
      z-index: 3;
      font-family: var(--mono);
      font-size: 0.6rem;
      letter-spacing: 0.28em;
      color: var(--cream);
    }

    .pf-bracket {
      position: absolute;
      width: 14px;
      height: 14px;
      z-index: 3;
    }
    .pf-tl { top: 10px; left: 10px;  border-top: 1px solid var(--cream); border-left: 1px solid var(--cream); }
    .pf-tr { top: 10px; right: 10px; border-top: 1px solid var(--cream); border-right: 1px solid var(--cream); }
    .pf-bl { bottom: 10px; left: 10px;  border-bottom: 1px solid var(--cream); border-left: 1px solid var(--cream); }
    .pf-br { bottom: 10px; right: 10px; border-bottom: 1px solid var(--cream); border-right: 1px solid var(--cream); }

    /* Floating badges */
    .badge {
      position: absolute;
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 12px 16px;
      box-shadow: 0 18px 40px rgba(15, 26, 54, 0.10);
      display: inline-flex;
      align-items: center;
      gap: 12px;
      animation: breath-soft 5s ease-in-out infinite;
    }
    .badge-1 {
      top: 18%;
      left: -12%;
      animation-delay: 0s;
    }
    .badge-2 {
      bottom: 14%;
      right: -8%;
      animation-delay: -1.5s;
    }

    .b-num {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--mist);
      color: var(--blue);
      font-family: var(--display);
      font-size: 1.6rem;
      line-height: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 300;
    }
    .b-pulse {
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--mist);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .bp-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #1FB07A;
      box-shadow: 0 0 0 0 rgba(31, 176, 122, 0.5);
      animation: pulseDot 2.4s ease-out infinite;
    }
    @keyframes pulseDot {
      0%   { box-shadow: 0 0 0 0    rgba(31, 176, 122, 0.5); }
      80%  { box-shadow: 0 0 0 12px rgba(31, 176, 122, 0); }
      100% { box-shadow: 0 0 0 0    rgba(31, 176, 122, 0); }
    }
    .b-text { display: flex; flex-direction: column; line-height: 1.1; }
    .b-l {
      font-family: var(--mono);
      font-size: 0.6rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.6;
    }
    .b-h {
      font-family: var(--display);
      font-size: 1rem;
      color: var(--ink);
      font-weight: 500;
      letter-spacing: 0.01em;
    }

    .hero-foot {
      position: relative;
      z-index: 2;
      max-width: 1400px;
      margin: 70px auto 0;
      padding-top: 24px;
      border-top: 1px solid var(--line);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
      flex-wrap: wrap;
    }
    .foot-tag {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.55;
      margin-right: 14px;
    }
    .foot-marks {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      font-family: var(--display);
      font-size: 1.05rem;
      color: var(--ink);
      letter-spacing: 0.04em;
    }
    .foot-marks .dot {
      width: 4px; height: 4px; border-radius: 50%;
      background: var(--blue);
    }

    .foot-r {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      color: var(--ink);
      opacity: 0.7;
    }
    .foot-line {
      position: relative;
      width: 60px;
      height: 1px;
      background: var(--line);
      overflow: hidden;
    }
    .foot-line i {
      position: absolute;
      top: 0; left: 0;
      width: 30%;
      height: 100%;
      background: var(--blue);
      animation: cueRun 2.4s ease-in-out infinite;
    }
    @keyframes cueRun {
      0%   { transform: translateX(-100%); }
      100% { transform: translateX(330%); }
    }

    @media (max-width: 1100px) {
      .hero { padding-top: 170px; }
      .hero-grid { grid-template-columns: 1fr; gap: 50px; }
      .hero-portrait { max-width: 380px; justify-self: start; margin-top: 30px; }
      .badge-1 { left: -4%; }
      .badge-2 { right: -2%; }
    }

    @media (max-width: 720px) {
      .hero { padding: 150px 18px 30px; }
      .margin-l, .margin-r { display: none; }
      .badge-1 { left: 10%; top: 10%; }
      .badge-2 { right: 8%; bottom: 10%; }
      .hero-meta { flex-wrap: wrap; gap: 18px; }
      .meta-divider { display: none; }
      .meta-item { flex: 1 1 calc(50% - 9px); }
    }
  `]
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('cta') cta!: ElementRef<HTMLAnchorElement>;
  @ViewChild('portrait') portrait!: ElementRef<HTMLDivElement>;

  ngAfterViewInit() {
    gsap.to('.hero .reveal-word', {
      y: 0,
      duration: 1.0,
      stagger: 0.08,
      ease: 'power4.out',
      delay: 0.15
    });

    gsap.to('.hero .fade-up', {
      opacity: 1,
      y: 0,
      duration: 1.0,
      stagger: 0.12,
      delay: 0.55,
      ease: 'power3.out'
    });

    gsap.from('.hero .badge', {
      opacity: 0,
      y: 16,
      duration: 0.9,
      stagger: 0.15,
      delay: 0.9,
      ease: 'power3.out'
    });

    gsap.from(this.portrait.nativeElement, {
      clipPath: 'inset(100% 0 0 0)',
      duration: 1.5,
      delay: 0.4,
      ease: 'power4.out'
    });

    if (this.cta?.nativeElement) {
      this.attachMagnetic(this.cta.nativeElement, 16);
    }

    // Mouse parallax for portrait
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 22;
      const y = (e.clientY / window.innerHeight - 0.5) * 22;
      gsap.to(this.portrait.nativeElement, { x, y, duration: 1.2, ease: 'power2.out' });
    });

    // Scroll parallax
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      gsap.to(this.portrait.nativeElement, { yPercent: y * 0.04, overwrite: 'auto', duration: 0.4 });
    }, { passive: true });
  }

  navTo(e: Event, hash: string) {
    e.preventDefault();
    const el = document.querySelector(hash);
    if (!el) return;
    const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  private attachMagnetic(el: HTMLElement, strength = 16) {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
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
