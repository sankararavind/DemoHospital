import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Dept {
  num: string;
  name: string;
  desc: string;
  doctors: number;
  glyph: string;
  img: string;
}

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="depts" id="departments">
      <span class="margin-num">A&middot;02</span>

      <header class="head">
        <span class="eyebrow">Departments &mdash; six</span>
        <h2>
          <span class="reveal-line"><span class="reveal-word">A&nbsp;narrow</span><span class="reveal-word">set</span><span class="reveal-word">of</span></span>
          <span class="reveal-line italic"><span class="reveal-word">specialties,</span><span class="reveal-word">deeply</span><span class="reveal-word">staffed.</span></span>
        </h2>
      </header>

      <div class="layout">
        <ol class="list">
          <li class="row"
              *ngFor="let d of depts; let i = index"
              #row
              (mouseenter)="hover(i)"
              (mouseleave)="unhover()">
            <span class="r-num">{{ d.num }}</span>

            <div class="r-mid">
              <h3>
                <span class="rh">{{ d.name }}</span>
                <span class="rh alt serif-italic">{{ d.name }}</span>
              </h3>
              <p class="r-desc">{{ d.desc }}</p>
            </div>

            <div class="r-r">
              <span class="r-count">{{ d.doctors }} doctors</span>
              <span class="r-glyph">{{ d.glyph }}</span>
            </div>

            <span class="r-arrow">→</span>
          </li>
        </ol>

        <aside class="panel" #panel>
          <span class="panel-tag">Now showing</span>
          <h4 #panelName>{{ depts[0].name }}</h4>
          <div class="panel-image duotone" #panelImg>
            <img class="duotone-img" [src]="depts[0].img" alt="{{ depts[0].name }}" #panelPic />
            <span class="pi-mark">REF · {{ depts[0].num }}</span>
          </div>
          <p class="panel-meta">
            Hover any department to see the unit. Click to read the full overview.
          </p>
        </aside>
      </div>
    </section>
  `,
  styles: [`
    .depts {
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
      margin: 0 auto 80px;
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
    h2 {
      font-size: clamp(2.4rem, 6vw, 5rem);
      line-height: 0.95;
      max-width: 18ch;
    }
    h2 .italic { font-style: italic; color: var(--blue); }
    .reveal-word { margin-right: 0.18em; }

    .layout {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 60px;
      align-items: start;
    }

    /* List */
    .list {
      list-style: none;
      border-top: 1px solid var(--line-2);
    }

    .row {
      display: grid;
      grid-template-columns: 80px 1fr 220px 60px;
      gap: 24px;
      align-items: start;
      padding: 32px 12px 32px 0;
      border-bottom: 1px solid var(--line-2);
      cursor: pointer;
      position: relative;
      transition: padding 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .row::before {
      content: '';
      position: absolute;
      left: -36px;
      top: 0;
      width: 0;
      height: 100%;
      background: var(--paper);
      transition: width 0.55s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    }
    .row:hover::before { width: calc(100% + 72px); }
    .row:hover { padding-left: 14px; padding-right: 14px; }

    .r-num {
      font-family: var(--display);
      font-size: clamp(2.4rem, 4vw, 3.4rem);
      color: var(--blue);
      line-height: 0.9;
      letter-spacing: -0.02em;
      font-weight: 500;
      position: relative;
      z-index: 1;
    }

    .r-mid {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-top: 8px;
      position: relative;
      z-index: 1;
    }

    h3 {
      font-family: var(--display);
      font-size: clamp(1.6rem, 3vw, 2.2rem);
      letter-spacing: -0.01em;
      line-height: 1;
      position: relative;
      overflow: hidden;
      display: inline-block;
      max-width: max-content;
    }
    .rh {
      display: block;
      transition: transform 0.6s cubic-bezier(0.76, 0, 0.24, 1);
    }
    .rh.alt {
      position: absolute;
      top: 100%; left: 0;
      color: var(--blue);
    }
    .row:hover .rh { transform: translateY(-100%); }

    .r-desc {
      font-family: var(--display);
      font-size: 1rem;
      color: var(--ink);
      opacity: 0.78;
      line-height: 1.5;
      max-width: 50ch;
    }

    .r-r {
      align-self: end;
      text-align: right;
      display: flex;
      flex-direction: column;
      gap: 6px;
      align-items: flex-end;
      position: relative;
      z-index: 1;
    }
    .r-count {
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.7;
    }
    .r-glyph {
      font-family: var(--display);
      font-size: 1.6rem;
      color: var(--blue);
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .row:hover .r-glyph { transform: rotate(45deg); }

    .r-arrow {
      align-self: center;
      font-family: var(--display);
      font-size: 1.5rem;
      color: var(--blue);
      opacity: 0;
      transform: translateX(-10px);
      transition: opacity 0.4s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
      z-index: 1;
    }
    .row:hover .r-arrow {
      opacity: 1;
      transform: translateX(0);
    }

    /* Panel */
    .panel {
      position: sticky;
      top: 130px;
      align-self: start;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .panel-tag {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--blue);
    }

    h4 {
      font-family: var(--display);
      font-size: 1.6rem;
      color: var(--ink);
      letter-spacing: -0.005em;
      font-weight: 500;
    }

    .panel-image {
      width: 100%;
      aspect-ratio: 4/5;
      overflow: hidden;
      position: relative;
      border: 1px solid var(--line-2);
    }

    .pi-mark {
      position: absolute;
      bottom: 14px;
      left: 14px;
      z-index: 3;
      font-family: var(--mono);
      font-size: 0.6rem;
      letter-spacing: 0.28em;
      color: var(--cream);
    }

    .panel-meta {
      font-family: var(--display);
      font-size: 0.95rem;
      color: var(--ink);
      opacity: 0.7;
      max-width: 38ch;
    }

    @media (max-width: 1024px) {
      .layout { grid-template-columns: 1fr; gap: 50px; }
      .panel { position: static; max-width: 480px; }
      .row { grid-template-columns: 60px 1fr; gap: 18px; }
      .r-r { grid-column: 1 / -1; flex-direction: row; align-items: baseline; gap: 14px; text-align: left; }
      .r-arrow { display: none; }
      .margin-num { display: none; }
    }
  `]
})
export class DepartmentsComponent implements AfterViewInit {
  @ViewChildren('row') rowEls!: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('panelName') panelName!: ElementRef<HTMLHeadingElement>;
  @ViewChild('panelPic') panelPic!: ElementRef<HTMLImageElement>;
  @ViewChild('panelImg') panelImg!: ElementRef<HTMLDivElement>;
  @ViewChild('panel') panel!: ElementRef<HTMLElement>;

  depts: Dept[] = [
    {
      num: '01',
      name: 'Cardiology',
      desc: 'Two cath labs, one of the lowest readmission rates in the region, and a heart-failure clinic that calls patients on day three.',
      doctors: 38,
      glyph: '+',
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80&auto=format&fit=crop'
    },
    {
      num: '02',
      name: 'Neurology',
      desc: 'Stroke unit with door-to-needle under 28 minutes. Headache, epilepsy, and a quietly excellent movement-disorders programme.',
      doctors: 24,
      glyph: '∼',
      img: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=900&q=80&auto=format&fit=crop'
    },
    {
      num: '03',
      name: 'Pediatrics',
      desc: 'Children\'s wing with a separate, calmer entrance. Long appointments. No fluorescent lighting after 19:00.',
      doctors: 32,
      glyph: '✦',
      img: 'https://images.unsplash.com/photo-1632053002130-cb95d3ddc78b?w=900&q=80&auto=format&fit=crop'
    },
    {
      num: '04',
      name: 'Emergency',
      desc: 'Open 24 hours, two ambulance bays, ten resuscitation rooms. The emergency line is answered in under twelve seconds.',
      doctors: 46,
      glyph: '+',
      img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&q=80&auto=format&fit=crop'
    },
    {
      num: '05',
      name: 'Radiology',
      desc: 'Three MRIs, two CTs, low-dose protocols across the board, and second-reads available within the hour.',
      doctors: 22,
      glyph: '◉',
      img: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=900&q=80&auto=format&fit=crop'
    },
    {
      num: '06',
      name: 'Orthopedics',
      desc: 'Joint replacement, sports medicine, and a hand clinic that keeps Saturday hours for working patients.',
      doctors: 28,
      glyph: '✕',
      img: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=900&q=80&auto=format&fit=crop'
    }
  ];

  ngAfterViewInit() {
    gsap.to('.depts .reveal-word', {
      scrollTrigger: { trigger: '.depts', start: 'top 75%' },
      y: 0,
      duration: 1.0,
      stagger: 0.06,
      ease: 'power4.out'
    });

    this.rowEls.forEach((ref, i) => {
      gsap.from(ref.nativeElement, {
        scrollTrigger: { trigger: ref.nativeElement, start: 'top 90%' },
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: i * 0.05
      });
    });

    gsap.from(this.panel.nativeElement, {
      scrollTrigger: { trigger: this.panel.nativeElement, start: 'top 80%' },
      y: 40,
      opacity: 0,
      duration: 1,
      delay: 0.2,
      ease: 'power3.out'
    });
  }

  hover(i: number) {
    const d = this.depts[i];
    if (!d) return;
    const nameEl = this.panelName.nativeElement;
    const imgEl  = this.panelPic.nativeElement;
    const wrap   = this.panelImg.nativeElement;

    // Crossfade name
    gsap.to(nameEl, {
      opacity: 0,
      y: -6,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        nameEl.textContent = d.name;
        gsap.fromTo(nameEl,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' });
      }
    });

    // Crossfade image
    gsap.to(wrap, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        imgEl.src = d.img;
        const mark = wrap.querySelector('.pi-mark');
        if (mark) mark.textContent = `REF · ${d.num}`;
        gsap.to(wrap, { opacity: 1, duration: 0.5, ease: 'power3.out' });
      }
    });
  }

  unhover() { /* keep last hovered visible */ }
}
