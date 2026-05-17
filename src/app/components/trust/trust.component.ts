import { AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContourComponent } from '../contour/contour.component';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [CommonModule, ContourComponent],
  template: `
    <section class="trust">
      <span class="margin-num">A&middot;04</span>

      <div class="contour-margin">
        <app-contour mode="block" lineColor="#C24D5F" [delay]="0"></app-contour>
      </div>

      <div class="grid">
        <div class="quote-col">
          <span class="eyebrow">A note from the chief of staff</span>

          <blockquote class="big-quote">
            <span class="open-mark">&ldquo;</span>
            <p>
              <span class="reveal-line"><span class="reveal-word">In</span><span class="reveal-word">fifty-three</span><span class="reveal-word">years</span></span>
              <span class="reveal-line"><span class="reveal-word">we</span><span class="reveal-word">have</span><span class="reveal-word">not</span><span class="reveal-word">lost</span></span>
              <span class="reveal-line italic"><span class="reveal-word">a</span><span class="reveal-word">single</span><span class="reveal-word">afternoon</span><span class="reveal-word">to</span><span class="reveal-word">hurry.</span></span>
            </p>
          </blockquote>

          <div class="attr">
            <span class="attr-line"></span>
            <span class="attr-text">
              Dr. Henrik Vasi-Roy &middot; Chief of Staff
              <span class="attr-tenure">at Apex since 1998</span>
            </span>
          </div>
        </div>

        <div class="facts-col">
          <span class="eyebrow eyebrow-cream">A few markers</span>
          <ul class="facts">
            <li class="fact" *ngFor="let f of facts; let i = index">
              <span class="f-num">{{ pad(i + 1) }}</span>
              <div class="f-body">
                <span class="f-h">{{ f.h }}</span>
                <span class="f-t">{{ f.t }}</span>
              </div>
            </li>
          </ul>
        </div>

        <div class="img-col">
          <div class="img-frame duotone">
            <img class="duotone-img"
                 src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=900&q=80&auto=format&fit=crop"
                 alt="Apex Medical Center corridor at dusk" />
            <span class="if-tag">Plate · West corridor, dusk</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .trust {
      position: relative;
      padding: 150px 36px 140px;
      background: var(--cream);
      overflow: hidden;
    }

    .trust::before {
      content: '';
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse at 80% 10%, rgba(194, 77, 95, 0.10), transparent 50%),
        radial-gradient(ellipse at 10% 90%, rgba(176, 141, 87, 0.10), transparent 55%);
      pointer-events: none;
    }

    .margin-num {
      position: absolute;
      top: 90px;
      left: 36px;
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--rose);
      z-index: 2;
    }

    .contour-margin {
      position: absolute;
      top: 12%;
      right: -8%;
      width: 600px;
      height: 320px;
      pointer-events: none;
      opacity: 0.45;
      transform: rotate(-8deg);
    }

    .grid {
      position: relative;
      max-width: 1300px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 80px;
    }

    .quote-col {
      grid-column: 1 / 2;
      display: flex;
      flex-direction: column;
      gap: 36px;
      position: relative;
      z-index: 2;
    }

    .big-quote {
      position: relative;
      padding-left: 0;
    }

    .open-mark {
      position: absolute;
      top: -50px;
      left: -10px;
      font-family: var(--display);
      font-size: 8rem;
      color: var(--rose);
      line-height: 1;
      opacity: 0.5;
    }

    .big-quote p {
      font-family: var(--display);
      font-size: clamp(2rem, 4.4vw, 3.6rem);
      line-height: 1.05;
      color: var(--ink);
      letter-spacing: -0.015em;
      max-width: 22ch;
    }
    .big-quote .italic {
      font-style: italic;
      color: var(--rose);
    }
    .reveal-word { margin-right: 0.18em; }

    .attr {
      display: flex;
      align-items: center;
      gap: 18px;
      margin-top: 12px;
    }
    .attr-line {
      width: 60px;
      height: 1px;
      background: var(--ink);
      opacity: 0.6;
    }
    .attr-text {
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .attr-tenure { color: var(--rose); }

    .facts-col {
      grid-column: 2 / 3;
      grid-row: 1 / 3;
      align-self: start;
      display: flex;
      flex-direction: column;
      gap: 22px;
      position: relative;
      z-index: 2;
    }

    .eyebrow-cream {
      color: var(--rose);
    }

    .facts {
      list-style: none;
      display: flex;
      flex-direction: column;
      border-top: 1px solid rgba(15, 26, 54, 0.18);
    }

    .fact {
      display: grid;
      grid-template-columns: 60px 1fr;
      gap: 18px;
      padding: 22px 0;
      border-bottom: 1px solid rgba(15, 26, 54, 0.18);
      align-items: start;
      transition: padding 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .fact:hover { padding-left: 8px; }

    .f-num {
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      color: var(--rose);
      padding-top: 4px;
    }
    .f-body { display: flex; flex-direction: column; gap: 4px; }
    .f-h {
      font-family: var(--display);
      font-size: 1.3rem;
      color: var(--ink);
      letter-spacing: -0.005em;
      font-weight: 500;
    }
    .f-t {
      font-family: var(--display);
      font-size: 0.95rem;
      color: var(--ink);
      opacity: 0.78;
    }

    .img-col {
      grid-column: 1 / 2;
      max-width: 480px;
      position: relative;
      z-index: 2;
    }
    .img-frame {
      width: 100%;
      aspect-ratio: 4/3;
      overflow: hidden;
      border: 1px solid rgba(15, 26, 54, 0.18);
      position: relative;
      will-change: clip-path;
    }
    .if-tag {
      position: absolute;
      bottom: 14px;
      left: 14px;
      z-index: 3;
      font-family: var(--mono);
      font-size: 0.6rem;
      letter-spacing: 0.28em;
      color: var(--cream);
    }

    @media (max-width: 1024px) {
      .grid { grid-template-columns: 1fr; gap: 50px; }
      .quote-col, .facts-col, .img-col { grid-column: 1 / -1; grid-row: auto; }
      .img-col { max-width: 100%; }
      .margin-num { display: none; }
    }
  `]
})
export class TrustComponent implements AfterViewInit {
  facts = [
    { h: 'Joint Commission accredited',     t: 'Re-certified in 2024 with three commendations for patient-centered care.' },
    { h: '64 ICU beds, 18 surgical bays',   t: 'Distributed across two campuses, kept under capacity by design.' },
    { h: 'Six in-house ambulances',         t: 'Two are critical-care fitted; one stays with paediatrics.' },
    { h: 'In-network with 38 insurers',     t: 'And a sliding scale for the eight most common procedures, no questions asked.' }
  ];

  pad(n: number): string { return n.toString().padStart(2, '0'); }

  ngAfterViewInit() {
    gsap.to('.trust .reveal-word', {
      scrollTrigger: { trigger: '.trust', start: 'top 70%' },
      y: 0,
      duration: 1.1,
      stagger: 0.05,
      ease: 'power4.out'
    });

    gsap.from('.trust .fact', {
      scrollTrigger: { trigger: '.trust .facts', start: 'top 80%' },
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out'
    });

    gsap.from('.trust .img-frame', {
      scrollTrigger: { trigger: '.trust .img-frame', start: 'top 85%' },
      clipPath: 'inset(100% 0 0 0)',
      duration: 1.4,
      ease: 'power4.out'
    });
  }
}
