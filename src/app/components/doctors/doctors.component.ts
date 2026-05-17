import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Doctor {
  name: string;
  title: string;
  spec: string;
  hours: string;
  reg: string;
  photo: string;
  facts: string;
}

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="docs" id="doctors">
      <span class="margin-num">A&middot;03</span>

      <header class="head">
        <div>
          <span class="eyebrow">Doctors &mdash; on call this week</span>
          <h2>
            <span class="reveal-line"><span class="reveal-word">Names</span><span class="reveal-word">to</span><span class="reveal-word">a</span><span class="reveal-word">face,</span></span>
            <span class="reveal-line italic"><span class="reveal-word">faces</span><span class="reveal-word">to</span><span class="reveal-word">a</span><span class="reveal-word">corridor.</span></span>
          </h2>
        </div>
        <a href="#appointment" class="all-link" (click)="navTo($event)">
          <span>See all 240 specialists</span>
          <span class="arrow">→</span>
        </a>
      </header>

      <div class="grid">
        <article class="doctor"
                 *ngFor="let d of doctors; let i = index"
                 #card>
          <div class="reg-row">
            <span class="reg-mark">{{ d.reg }}</span>
            <span class="reg-hours">{{ d.hours }}</span>
          </div>

          <div class="portrait duotone">
            <img class="duotone-img" [src]="d.photo" [alt]="d.name + ', ' + d.title" />
            <span class="hover-card">
              <span class="hc-line">{{ d.facts }}</span>
              <span class="hc-cta">View profile <i>↗</i></span>
            </span>
          </div>

          <div class="meta">
            <h3 class="d-name">
              <span class="dn">{{ d.name }}</span>
              <span class="dn alt serif-italic">{{ d.spec }}</span>
            </h3>
            <span class="d-title">{{ d.title }}</span>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .docs {
      position: relative;
      padding: 140px 36px 120px;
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
      margin: 0 auto 70px;
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 30px;
      flex-wrap: wrap;
    }
    h2 {
      font-size: clamp(2.4rem, 5.6vw, 4.6rem);
      line-height: 0.95;
      max-width: 18ch;
      margin-top: 18px;
    }
    h2 .italic { font-style: italic; color: var(--blue); }
    .reveal-word { margin-right: 0.18em; }

    .all-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 22px;
      border: 1px solid var(--ink);
      border-radius: 999px;
      color: var(--ink);
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      transition: background 0.4s ease, color 0.3s ease;
    }
    .all-link:hover { background: var(--ink); color: #fff; }
    .arrow { transition: transform 0.4s ease; }
    .all-link:hover .arrow { transform: translateX(4px); }

    .grid {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .doctor {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .reg-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--blue);
    }
    .reg-hours { color: var(--ink); opacity: 0.55; }

    .portrait {
      position: relative;
      width: 100%;
      aspect-ratio: 4/5;
      overflow: hidden;
      border: 1px solid var(--line);
      cursor: pointer;
    }
    .portrait .duotone-img {
      transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .doctor:hover .portrait .duotone-img { transform: scale(1.06); }

    .hover-card {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 12px;
      z-index: 3;
      background: var(--paper);
      padding: 14px 16px;
      border-radius: 6px;
      transform: translateY(20px);
      opacity: 0;
      transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
                  opacity 0.4s ease;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 0 14px 30px rgba(15, 26, 54, 0.14);
    }
    .doctor:hover .hover-card {
      transform: translateY(0);
      opacity: 1;
    }
    .hc-line {
      font-family: var(--display);
      font-size: 0.95rem;
      color: var(--ink);
      line-height: 1.4;
    }
    .hc-cta {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--blue);
    }
    .hc-cta i { font-style: normal; }

    .meta {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .d-name {
      position: relative;
      overflow: hidden;
      display: inline-block;
      max-width: max-content;
      font-family: var(--display);
      font-size: 1.4rem;
      line-height: 1.1;
      letter-spacing: -0.01em;
      color: var(--ink);
      font-weight: 500;
    }
    .dn {
      display: block;
      transition: transform 0.6s cubic-bezier(0.76, 0, 0.24, 1);
    }
    .dn.alt {
      position: absolute;
      top: 100%; left: 0;
      color: var(--blue);
      font-style: italic;
    }
    .doctor:hover .dn { transform: translateY(-100%); }

    .d-title {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.6;
    }

    @media (max-width: 1100px) { .grid { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 820px)  { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 480px)  { .grid { grid-template-columns: 1fr; gap: 30px; } .margin-num { display: none; } }
  `]
})
export class DoctorsComponent implements AfterViewInit {
  @ViewChildren('card') cards!: QueryList<ElementRef<HTMLElement>>;

  doctors: Doctor[] = [
    {
      name: 'Anya Larsen',
      title: 'M.D., F.A.C.C.',
      spec: 'Cardiology',
      hours: 'Mon · Wed · Fri',
      reg: 'Reg. #18-4477',
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80&auto=format&fit=crop',
      facts: 'Heart-failure clinic lead. Will return your call before the end of the same day.'
    },
    {
      name: 'Marcus Adeyemi',
      title: 'M.D., Ph.D.',
      spec: 'Neurology',
      hours: 'Tue · Thu · Sat',
      reg: 'Reg. #20-9112',
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80&auto=format&fit=crop',
      facts: 'Movement-disorders unit. Speaks French, Yoruba, and a little Italian on Tuesdays.'
    },
    {
      name: 'Hana Sato',
      title: 'M.D.',
      spec: 'Pediatrics',
      hours: 'Mon — Fri',
      reg: 'Reg. #19-2284',
      photo: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=800&q=80&auto=format&fit=crop',
      facts: 'Long appointments by default. Children pick the music in her clinic room.'
    },
    {
      name: 'Élise Moreau',
      title: 'M.D., F.R.C.S.',
      spec: 'Orthopedics',
      hours: 'Wed · Sat',
      reg: 'Reg. #16-7805',
      photo: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=800&q=80&auto=format&fit=crop',
      facts: 'Joint replacement and hand clinic. Saturday hours for working patients.'
    }
  ];

  ngAfterViewInit() {
    gsap.to('.docs .reveal-word', {
      scrollTrigger: { trigger: '.docs', start: 'top 75%' },
      y: 0,
      duration: 1.0,
      stagger: 0.05,
      ease: 'power4.out'
    });

    this.cards.forEach((ref, i) => {
      const el = ref.nativeElement;
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        y: 50,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        delay: i * 0.08
      });

      const portrait = el.querySelector('.portrait') as HTMLElement;
      if (portrait) {
        gsap.from(portrait, {
          scrollTrigger: { trigger: el, start: 'top 88%' },
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.2,
          delay: 0.1 + i * 0.08,
          ease: 'power4.out'
        });
        gsap.to(portrait, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }
    });
  }

  navTo(e: Event) {
    e.preventDefault();
    const el = document.querySelector('#appointment');
    if (!el) return;
    const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
