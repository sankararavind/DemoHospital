import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="foot">
      <div class="foot-top">
        <div class="lockup">
          <span class="lk-1">apex</span>
          <span class="lk-2 serif-italic">medical.</span>
        </div>
        <div class="lockup-meta">
          <span class="lm-1">A teaching hospital, two campuses</span>
          <span class="lm-2">Est. 1972 &middot; Brookline · Northgate</span>
        </div>
      </div>

      <div class="cols">
        <div class="col col-wide">
          <span class="eyebrow">Newsletter</span>
          <p class="news-line">A short letter, three times a year, with hospital news and a piece written by someone on staff.</p>
          <form class="news-form" (submit)="subscribe($event)">
            <input type="email" placeholder="your email" required />
            <button type="submit"><span>Subscribe</span><span class="ns-arrow">→</span></button>
          </form>
        </div>

        <div class="col">
          <span class="eyebrow">Departments</span>
          <ul class="links">
            <li *ngFor="let l of depts">
              <a href="#departments" (click)="navTo($event, '#departments')">
                <span>{{ l }}</span>
                <span class="alt serif-italic">{{ l }}</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="col">
          <span class="eyebrow">Visit</span>
          <ul class="links">
            <li *ngFor="let l of visit">
              <a [href]="l.h" (click)="navTo($event, l.h)">
                <span>{{ l.t }}</span>
                <span class="alt serif-italic">{{ l.t }}</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="col">
          <span class="eyebrow">Patients</span>
          <ul class="links">
            <li *ngFor="let l of patients">
              <a href="#" (click)="$event.preventDefault()">
                <span>{{ l }}</span>
                <span class="alt serif-italic">{{ l }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="rule"></div>

      <div class="meta">
        <span>&copy; 2026 Apex Medical Center &middot; All rights reserved.</span>
        <span class="lonlat">40.7128&deg; N &middot; 74.0060&deg; W</span>
        <span>Lic. NM-001 &middot; Joint Commission accredited</span>
        <span class="legal">
          <a href="#" (click)="$event.preventDefault()">Privacy</a>
          <span>·</span>
          <a href="#" (click)="$event.preventDefault()">HIPAA</a>
          <span>·</span>
          <a href="#" (click)="$event.preventDefault()">Accessibility</a>
        </span>
      </div>
    </footer>
  `,
  styles: [`
    .foot {
      position: relative;
      padding: 90px 36px 40px;
      background: var(--ink);
      color: #fff;
      overflow: hidden;
    }

    .foot::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--blue), transparent);
      opacity: 0.4;
    }

    .foot-top {
      max-width: 1500px;
      margin: 0 auto 60px;
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 30px;
      flex-wrap: wrap;
    }

    .lockup {
      font-family: var(--display);
      font-size: clamp(5rem, 16vw, 14rem);
      line-height: 0.85;
      letter-spacing: -0.04em;
      display: flex;
      align-items: baseline;
      gap: 0.18em;
      font-weight: 400;
    }
    .lk-1 { color: #fff; }
    .lk-2 { color: var(--sky); }

    .lockup-meta {
      display: flex;
      flex-direction: column;
      gap: 6px;
      align-items: flex-end;
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.7);
    }
    .lm-2 { color: var(--sky); }

    .cols {
      max-width: 1500px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1fr;
      gap: 50px;
    }

    .col {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .col .eyebrow { color: var(--sky); }

    .news-line {
      font-family: var(--display);
      font-size: 1rem;
      color: rgba(255, 255, 255, 0.85);
      max-width: 38ch;
    }

    .news-form {
      display: flex;
      align-items: center;
      gap: 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.18);
      padding: 10px 0;
      transition: border-color 0.4s ease;
    }
    .news-form:focus-within { border-color: var(--sky); }
    .news-form input {
      flex: 1;
      background: transparent;
      border: none;
      color: #fff;
      font-family: var(--display);
      font-size: 1.05rem;
      padding: 6px 0;
      outline: none;
    }
    .news-form input::placeholder {
      color: rgba(255, 255, 255, 0.45);
      font-style: italic;
    }
    .news-form button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px;
      color: var(--sky);
      font-family: var(--mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      transition: color 0.3s ease;
    }
    .news-form button:hover { color: #fff; }
    .ns-arrow { transition: transform 0.4s ease; }
    .news-form button:hover .ns-arrow { transform: translateX(3px); }

    .links {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .links a {
      position: relative;
      display: inline-block;
      overflow: hidden;
      height: 1.4em;
      font-family: var(--display);
      font-size: 1.05rem;
      letter-spacing: 0.005em;
      color: rgba(255, 255, 255, 0.85);
    }
    .links a > span {
      display: block;
      transition: transform 0.55s cubic-bezier(0.76, 0, 0.24, 1);
    }
    .links a .alt {
      position: absolute;
      top: 100%; left: 0;
      color: var(--sky);
    }
    .links a:hover > span { transform: translateY(-100%); }

    .rule {
      max-width: 1500px;
      margin: 70px auto 26px;
      height: 1px;
      background: rgba(255, 255, 255, 0.10);
    }

    .meta {
      max-width: 1500px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      font-family: var(--mono);
      font-size: 0.65rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.55);
    }
    .meta .lonlat { color: var(--sky); }
    .legal { display: inline-flex; gap: 8px; }
    .legal a { color: rgba(255, 255, 255, 0.7); transition: color 0.3s ease; }
    .legal a:hover { color: #fff; }

    @media (max-width: 1100px) {
      .cols { grid-template-columns: 1fr 1fr; gap: 40px; }
      .foot-top { flex-direction: column; align-items: flex-start; }
      .lockup-meta { align-items: flex-start; }
    }
    @media (max-width: 600px) {
      .cols { grid-template-columns: 1fr; gap: 30px; }
      .meta { flex-direction: column; align-items: flex-start; gap: 8px; }
    }
  `]
})
export class FooterComponent {
  depts = ['Cardiology', 'Neurology', 'Pediatrics', 'Emergency', 'Radiology', 'Orthopedics'];
  visit = [
    { t: 'Two campuses',   h: '#locations' },
    { t: 'Hours',          h: '#locations' },
    { t: 'Parking',        h: '#locations' },
    { t: 'Visiting hours', h: '#locations' }
  ];
  patients = ['Patient portal', 'Insurance & billing', 'Records request', 'Patient rights', 'Feedback'];

  navTo(e: Event, hash: string) {
    e.preventDefault();
    const el = document.querySelector(hash);
    if (!el) return;
    const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  subscribe(e: Event) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    form.reset();
  }
}
