import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContourComponent } from '../contour/contour.component';

gsap.registerPlugin(ScrollTrigger);

interface Stat { num: number; suffix?: string; label: string; sub: string; }

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, ContourComponent],
  template: `
    <section class="stats" id="stats">
      <span class="margin-num">A&middot;01</span>

      <header class="head">
        <div class="head-l">
          <span class="eyebrow">A few facts</span>
          <h2>
            <span class="reveal-line"><span class="reveal-word">Built</span><span class="reveal-word">slowly,</span></span>
            <span class="reveal-line italic"><span class="reveal-word">over</span><span class="reveal-word">half</span><span class="reveal-word">a</span><span class="reveal-word">century.</span></span>
          </h2>
        </div>
        <p class="head-r">
          We treat the numbers below as a quiet boundary on what we promise &mdash;
          a record we can keep, not a campaign we can run.
        </p>
      </header>

      <div class="row">
        <div class="cell"
             *ngFor="let s of stats; let i = index"
             #cell>
          <span class="cell-num" [attr.data-target]="s.num">0</span>
          <span class="cell-suffix" *ngIf="s.suffix">{{ s.suffix }}</span>
          <span class="cell-label">{{ s.label }}</span>
          <span class="cell-sub">{{ s.sub }}</span>
          <span class="cell-mark">{{ pad(i + 1) }}</span>
        </div>
      </div>

      <app-contour mode="divider" lineColor="#1E90FF" [delay]="0.1"></app-contour>
    </section>
  `,
  styles: [`
    .stats {
      position: relative;
      padding: 140px 36px 60px;
      background: var(--paper);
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
      color: var(--blue);
    }

    .head {
      max-width: 1300px;
      margin: 0 auto 80px;
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 60px;
      align-items: end;
    }
    .head-l { display: flex; flex-direction: column; gap: 22px; }
    h2 {
      font-size: clamp(2.4rem, 6vw, 5rem);
      line-height: 0.95;
      color: var(--ink);
      max-width: 16ch;
    }
    h2 .italic { font-style: italic; color: var(--blue); }
    .reveal-word { margin-right: 0.18em; }
    .head-r {
      font-family: var(--display);
      font-size: 1.1rem;
      color: var(--ink);
      opacity: 0.78;
      max-width: 45ch;
    }

    .row {
      max-width: 1300px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
    }

    .cell {
      position: relative;
      padding: 50px 30px;
      border-right: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      transition: background 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .cell:last-child { border-right: none; }
    .cell:hover { background: var(--mist); }

    .cell-num {
      font-family: var(--display);
      font-size: clamp(3rem, 6vw, 5.4rem);
      line-height: 0.9;
      color: var(--ink);
      letter-spacing: -0.03em;
      font-variation-settings: 'opsz' 144, 'SOFT' 30;
      font-weight: 500;
    }
    .cell-suffix {
      position: absolute;
      top: 50px;
      transform: translateX(calc(100% - 4px));
      margin-top: 0;
      font-family: var(--display);
      font-size: 1.4rem;
      color: var(--blue);
      font-weight: 500;
      pointer-events: none;
    }
    .cell-label {
      margin-top: 6px;
      font-family: var(--display);
      font-size: 1.15rem;
      color: var(--ink);
      letter-spacing: 0.01em;
    }
    .cell-sub {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.55;
    }

    .cell-mark {
      position: absolute;
      top: 22px;
      right: 20px;
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      color: var(--blue);
    }

    @media (max-width: 920px) {
      .head { grid-template-columns: 1fr; gap: 24px; }
      .row { grid-template-columns: repeat(2, 1fr); }
      .cell { padding: 32px 22px; }
      .cell:nth-child(2) { border-right: none; }
      .cell:nth-child(1), .cell:nth-child(2) { border-bottom: 1px solid var(--line); }
      .margin-num { display: none; }
    }
  `]
})
export class StatsComponent implements AfterViewInit {
  @ViewChildren('cell') cells!: QueryList<ElementRef<HTMLElement>>;

  stats: Stat[] = [
    { num: 1972,                label: 'Founded',       sub: 'Half a century' },
    { num: 240,                 label: 'Specialists',   sub: 'Across 24 fields' },
    { num: 65,    suffix: 'k',  label: 'Patients',      sub: 'Yearly outpatient' },
    { num: 4.9,                 label: 'Patient rating',sub: 'From 18k reviews' }
  ];

  pad(n: number): string { return n.toString().padStart(2, '0'); }

  ngAfterViewInit() {
    gsap.to('.stats .reveal-word', {
      scrollTrigger: { trigger: '.stats', start: 'top 75%' },
      y: 0,
      duration: 1.0,
      stagger: 0.06,
      ease: 'power4.out'
    });

    this.cells.forEach((ref, i) => {
      const el = ref.nativeElement;
      const numEl = el.querySelector('.cell-num') as HTMLElement;
      const target = this.stats[i]?.num ?? 0;
      const isFloat = !Number.isInteger(target);

      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: i * 0.08
      });

      const counter = { v: 0 };
      gsap.to(counter, {
        scrollTrigger: { trigger: el, start: 'top 80%' },
        v: target,
        duration: 1.6,
        ease: 'power2.out',
        delay: 0.2 + i * 0.05,
        onUpdate: () => {
          if (isFloat) {
            numEl.textContent = counter.v.toFixed(1);
          } else {
            numEl.textContent = String(Math.round(counter.v));
          }
        }
      });
    });
  }
}
