import { AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Loc {
  num: string;
  name: string;
  tag: string;
  address: string;
  city: string;
  hours: string;
  phone: string;
  coords: string;
  pinX: number;
  pinY: number;
}

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="locs" id="locations">
      <span class="margin-num">A&middot;06</span>

      <header class="head">
        <span class="eyebrow">Two campuses</span>
        <h2>
          <span class="reveal-line"><span class="reveal-word">A&nbsp;short</span><span class="reveal-word">walk</span></span>
          <span class="reveal-line italic"><span class="reveal-word">from</span><span class="reveal-word">most</span><span class="reveal-word">of</span><span class="reveal-word">the</span><span class="reveal-word">city.</span></span>
        </h2>
      </header>

      <div class="locs-grid">
        <article class="loc"
                 *ngFor="let l of locations; let i = index">
          <div class="map-plate">
            <span class="mp-grid"></span>
            <span class="mp-axis-x"></span>
            <span class="mp-axis-y"></span>
            <span class="mp-coord">{{ l.coords }}</span>
            <span class="mp-pin" [style.top.%]="l.pinY" [style.left.%]="l.pinX">
              <span class="mp-pulse"></span>
              <span class="mp-dot"></span>
            </span>
            <svg class="mp-river" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
              <path d="M -20 220 C 100 180, 220 260, 360 200 S 600 180, 640 240" fill="none" stroke="rgba(30, 144, 255, 0.5)" stroke-width="2" />
            </svg>
            <span class="mp-tag">{{ l.tag }}</span>
            <span class="mp-mark">{{ l.num }}</span>
          </div>

          <div class="loc-meta">
            <h3>{{ l.name }}</h3>
            <p class="addr">
              <span>{{ l.address }}</span>
              <span class="serif-italic">{{ l.city }}</span>
            </p>
            <div class="loc-row">
              <span class="lr-key">Hours</span>
              <span class="lr-val">{{ l.hours }}</span>
            </div>
            <div class="loc-row">
              <span class="lr-key">Phone</span>
              <a class="lr-val phone-link" [attr.href]="telHref(l.phone)">{{ l.phone }}</a>
            </div>
            <a class="dir-link" href="#" (click)="$event.preventDefault()">
              <span>Directions</span>
              <span class="dir-arrow">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .locs {
      position: relative;
      padding: 140px 36px 130px;
      background: var(--mist);
      overflow: hidden;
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
      margin: 0 auto 70px;
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
    h2 {
      font-size: clamp(2.4rem, 5.6vw, 4.6rem);
      line-height: 0.95;
      max-width: 18ch;
    }
    h2 .italic { font-style: italic; color: var(--blue); }
    .reveal-word { margin-right: 0.18em; }

    .locs-grid {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
    }

    .loc {
      background: var(--paper);
      border: 1px solid var(--line-2);
      border-radius: 6px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.5s ease;
    }
    .loc:hover {
      transform: translateY(-4px);
      box-shadow: 0 30px 60px rgba(15, 26, 54, 0.10);
    }

    .map-plate {
      position: relative;
      width: 100%;
      aspect-ratio: 5/3;
      background:
        linear-gradient(135deg, #0F1A36 0%, #1A2547 100%);
      overflow: hidden;
    }

    .mp-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      background-size: 28px 28px;
    }

    .mp-axis-x {
      position: absolute;
      top: 50%;
      left: 0; right: 0;
      height: 1px;
      background: rgba(0, 181, 255, 0.18);
    }
    .mp-axis-y {
      position: absolute;
      top: 0; bottom: 0;
      left: 50%;
      width: 1px;
      background: rgba(0, 181, 255, 0.18);
    }

    .mp-river {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0.5;
    }

    .mp-coord {
      position: absolute;
      bottom: 14px;
      left: 14px;
      font-family: var(--mono);
      font-size: 0.6rem;
      letter-spacing: 0.28em;
      color: var(--cream);
      opacity: 0.85;
    }

    .mp-tag {
      position: absolute;
      top: 14px;
      left: 14px;
      font-family: var(--mono);
      font-size: 0.6rem;
      letter-spacing: 0.28em;
      color: var(--sky);
    }

    .mp-mark {
      position: absolute;
      top: 14px;
      right: 16px;
      font-family: var(--display);
      font-size: 1.4rem;
      color: var(--cream);
      letter-spacing: -0.02em;
      font-style: italic;
      opacity: 0.8;
    }

    .mp-pin {
      position: absolute;
      width: 24px;
      height: 24px;
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    .mp-pulse {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: rgba(30, 144, 255, 0.6);
      animation: pinPulse 2.4s ease-out infinite;
    }
    .mp-dot {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--blue);
      transform: translate(-50%, -50%);
      box-shadow: 0 0 0 3px var(--paper);
    }

    .loc-meta {
      padding: 30px 30px 36px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    h3 {
      font-family: var(--display);
      font-size: 1.8rem;
      color: var(--ink);
      letter-spacing: -0.01em;
      font-weight: 500;
    }
    .addr {
      font-family: var(--display);
      font-size: 1.05rem;
      color: var(--ink);
      opacity: 0.85;
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 4px;
    }
    .addr .serif-italic { color: var(--blue); }

    .loc-row {
      display: grid;
      grid-template-columns: 100px 1fr;
      gap: 14px;
      padding: 12px 0;
      border-top: 1px solid var(--line);
    }
    .lr-key {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--blue);
    }
    .lr-val {
      font-family: var(--display);
      font-size: 0.95rem;
      color: var(--ink);
    }
    .phone-link { transition: color 0.3s ease; }
    .phone-link:hover { color: var(--blue); }

    .dir-link {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 6px;
      padding: 12px 0;
      border-top: 1px solid var(--line);
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      transition: color 0.3s ease;
    }
    .dir-link:hover { color: var(--blue); }
    .dir-arrow {
      font-family: var(--display);
      font-size: 1rem;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .dir-link:hover .dir-arrow { transform: translate(3px, -3px); }

    @media (max-width: 920px) {
      .locs-grid { grid-template-columns: 1fr; }
      .margin-num { display: none; }
    }
  `]
})
export class LocationsComponent implements AfterViewInit {
  locations: Loc[] = [
    {
      num: '01',
      name: 'Apex Downtown',
      tag: 'CAMPUS · MAIN',
      address: '418 Linden Ave., Suite 200',
      city: 'Brookline · Riverside District',
      hours: 'Front desk · 07:00 — 22:00 daily',
      phone: '+1 800 273 9000',
      coords: '40.7128° N · 74.0060° W',
      pinX: 42,
      pinY: 38
    },
    {
      num: '02',
      name: 'Apex Northgate',
      tag: 'CAMPUS · NORTH',
      address: '12 Almond Lane',
      city: 'Northgate · Hillside Quarter',
      hours: 'Front desk · 08:00 — 20:00 weekdays',
      phone: '+1 800 273 9100',
      coords: '40.7589° N · 73.9851° W',
      pinX: 65,
      pinY: 60
    }
  ];

  telHref(phone: string): string {
    return 'tel:' + phone.replace(/\s/g, '');
  }

  ngAfterViewInit() {
    gsap.to('.locs .reveal-word', {
      scrollTrigger: { trigger: '.locs', start: 'top 75%' },
      y: 0,
      duration: 1.0,
      stagger: 0.05,
      ease: 'power4.out'
    });

    gsap.from('.locs .loc', {
      scrollTrigger: { trigger: '.locs-grid', start: 'top 80%' },
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });

    gsap.from('.map-plate', {
      scrollTrigger: { trigger: '.locs-grid', start: 'top 80%' },
      clipPath: 'inset(0 100% 0 0)',
      duration: 1.4,
      stagger: 0.15,
      delay: 0.2,
      ease: 'power4.out'
    });
  }
}
