import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

type ContourMode = 'hero' | 'divider' | 'marginalia' | 'block';

@Component({
  selector: 'app-contour',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="contour-wrap" [class]="'mode-' + mode" #wrap>
      <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="cline" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   [attr.stop-color]="lineColor" stop-opacity="0"/>
            <stop offset="20%"  [attr.stop-color]="lineColor" stop-opacity="0.7"/>
            <stop offset="80%"  [attr.stop-color]="lineColor" stop-opacity="0.7"/>
            <stop offset="100%" [attr.stop-color]="lineColor" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <g [attr.stroke]="'url(#cline)'" stroke-width="1" fill="none" #group>
          <path d="M -50 250 C 200 180, 350 320, 600 240 S 1000 160, 1250 270" #p1 />
          <path d="M -50 290 C 220 220, 360 360, 600 280 S 1010 200, 1250 310" #p2 />
          <path d="M -50 330 C 240 260, 370 400, 600 320 S 1020 240, 1250 350" #p3 />
          <path d="M -50 370 C 260 300, 380 440, 600 360 S 1030 280, 1250 390" #p4 />
          <path d="M -50 410 C 280 340, 390 480, 600 400 S 1040 320, 1250 430" #p5 />
        </g>
      </svg>
    </div>
  `,
  styles: [`
    .contour-wrap {
      width: 100%;
      pointer-events: none;
      animation: contourPulse 5s ease-in-out infinite;
    }

    .contour-wrap svg {
      width: 100%;
      display: block;
    }

    .mode-hero {
      position: absolute;
      inset: 0;
      z-index: 1;
    }
    .mode-hero svg { height: 100%; }

    .mode-divider {
      height: 90px;
      margin: 60px auto;
      max-width: 1400px;
      opacity: 0.7;
    }
    .mode-divider svg { height: 90px; }

    .mode-marginalia {
      position: absolute;
      width: 320px;
      pointer-events: none;
      opacity: 0.55;
    }
    .mode-marginalia svg { height: 320px; }

    .mode-block {
      position: absolute;
      inset: 0;
      opacity: 0.5;
    }
    .mode-block svg { height: 100%; }

    path { will-change: stroke-dashoffset; }
  `]
})
export class ContourComponent implements AfterViewInit {
  @Input() mode: ContourMode = 'divider';
  @Input() lineColor = '#1E90FF';
  @Input() delay = 0;

  @ViewChild('wrap') wrap!: ElementRef<HTMLDivElement>;
  @ViewChild('group') group!: ElementRef<SVGGElement>;

  ngAfterViewInit() {
    const paths = Array.from(this.group.nativeElement.querySelectorAll('path')) as SVGPathElement[];

    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = String(len);
      p.style.transition = 'none';
    });

    const draw = () => {
      paths.forEach((p, i) => {
        const len = p.getTotalLength();
        p.style.transition = `stroke-dashoffset 1.6s cubic-bezier(0.16, 1, 0.3, 1) ${this.delay + i * 0.18}s`;
        // force layout, then animate
        void p.getBoundingClientRect();
        p.style.strokeDashoffset = '0';
        // small persistent offset so the line "breathes" with the parent's contourPulse opacity
        setTimeout(() => {
          p.style.transition = `stroke-dashoffset 6s ease-in-out infinite`;
        }, 1800 + this.delay * 1000 + i * 180);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            draw();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(this.wrap.nativeElement);
  }
}
