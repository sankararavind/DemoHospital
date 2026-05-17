import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { TopbarComponent } from './components/topbar/topbar.component';
import { NavComponent } from './components/nav/nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { StatsComponent } from './components/stats/stats.component';
import { DepartmentsComponent } from './components/departments/departments.component';
import { DoctorsComponent } from './components/doctors/doctors.component';
import { TrustComponent } from './components/trust/trust.component';
import { PartnersComponent } from './components/partners/partners.component';
import { AppointmentComponent } from './components/appointment/appointment.component';
import { LocationsComponent } from './components/locations/locations.component';
import { FooterComponent } from './components/footer/footer.component';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TopbarComponent,
    NavComponent,
    HeroComponent,
    StatsComponent,
    DepartmentsComponent,
    DoctorsComponent,
    TrustComponent,
    PartnersComponent,
    AppointmentComponent,
    LocationsComponent,
    FooterComponent
  ],
  template: `
    <div class="scroll-progress" #progress></div>

    <app-topbar></app-topbar>
    <app-nav></app-nav>

    <main>
      <app-hero></app-hero>
      <app-stats></app-stats>
      <app-departments></app-departments>
      <app-doctors></app-doctors>
      <app-trust></app-trust>
      <app-partners></app-partners>
      <app-appointment></app-appointment>
      <app-locations></app-locations>
    </main>

    <app-footer></app-footer>

    <a class="emergency" href="tel:+18002739000" aria-label="Call emergency line">
      <span class="em-pulse" aria-hidden="true"></span>
      <span class="em-cross" aria-hidden="true">+</span>
      <span class="em-text">
        <span class="em-label">Emergency · 24/7</span>
        <span class="em-number">+1 800 273 9000</span>
      </span>
      <span class="em-arrow">↗</span>
    </a>
  `,
  styles: [`
    main {
      width: 100%;
      position: relative;
      z-index: 2;
    }

    .scroll-progress {
      position: fixed;
      top: 0; left: 0;
      height: 2px;
      width: 0;
      background: linear-gradient(90deg, var(--blue), var(--sky));
      box-shadow: 0 0 14px rgba(0, 181, 255, 0.4);
      z-index: 9000;
      transition: width 0.1s linear;
    }

    .emergency {
      position: fixed;
      bottom: 22px;
      right: 22px;
      z-index: 700;
      display: inline-flex;
      align-items: center;
      gap: 14px;
      background: var(--rose);
      color: #fff;
      padding: 14px 22px 14px 18px;
      border-radius: 999px;
      box-shadow: 0 10px 30px rgba(194, 77, 95, 0.35),
                  0 0 0 6px rgba(194, 77, 95, 0.06);
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.4s ease;
      isolation: isolate;
    }
    .emergency:hover {
      transform: translateY(-2px) scale(1.02);
      box-shadow: 0 16px 40px rgba(194, 77, 95, 0.45),
                  0 0 0 8px rgba(194, 77, 95, 0.08);
    }

    .em-pulse {
      position: absolute;
      top: 14px; left: 14px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.55);
      animation: pinPulse 2.4s ease-out infinite;
      z-index: -1;
    }

    .em-cross {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.18);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--display);
      font-size: 1.6rem;
      line-height: 0;
      font-weight: 300;
      animation: breath-soft 5s ease-in-out infinite;
    }

    .em-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      line-height: 1.05;
    }
    .em-label {
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      opacity: 0.85;
    }
    .em-number {
      font-family: var(--display);
      font-size: 0.95rem;
      letter-spacing: 0.02em;
      font-weight: 500;
    }

    .em-arrow {
      font-family: var(--display);
      font-size: 1rem;
      opacity: 0.85;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .emergency:hover .em-arrow {
      transform: translate(2px, -2px);
    }

    @media (max-width: 720px) {
      .emergency {
        bottom: 14px;
        right: 14px;
        padding: 10px 14px 10px 10px;
        gap: 10px;
      }
      .em-cross { width: 28px; height: 28px; font-size: 1.2rem; }
      .em-pulse { width: 28px; height: 28px; top: 10px; left: 10px; }
      .em-label { font-size: 0.56rem; }
      .em-number { font-size: 0.85rem; }
      .em-arrow { display: none; }
    }
  `]
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('progress') progress!: ElementRef<HTMLDivElement>;

  ngOnInit() {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (time: number) => {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  ngAfterViewInit() {
    this.initScrollProgress();
  }

  private initScrollProgress() {
    const bar = this.progress?.nativeElement;
    if (!bar) return;
    const update = () => {
      const h = document.documentElement;
      const pct = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.width = `${Math.max(0, Math.min(1, pct)) * 100}%`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
}
