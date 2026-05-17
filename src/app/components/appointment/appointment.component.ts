import { AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContourComponent } from '../contour/contour.component';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, ContourComponent],
  template: `
    <section class="appt" id="appointment">
      <span class="margin-num">A&middot;05</span>

      <div class="grid">
        <header class="info">
          <span class="eyebrow">Book an appointment</span>
          <h2>
            <span class="reveal-line"><span class="reveal-word">Tell</span><span class="reveal-word">us</span><span class="reveal-word">a</span><span class="reveal-word">little.</span></span>
            <span class="reveal-line italic"><span class="reveal-word">We&rsquo;ll</span><span class="reveal-word">call</span><span class="reveal-word">you</span><span class="reveal-word">back.</span></span>
          </h2>
          <p class="lede">
            We do not over-schedule. A short note here reaches a real
            human at the front desk; you&rsquo;ll hear from us within the
            day, with two or three suggested times.
          </p>

          <ul class="info-list">
            <li>
              <span class="il-key">Front desk</span>
              <span class="il-val">07:00 — 22:00 daily</span>
            </li>
            <li>
              <span class="il-key">Concierge</span>
              <span class="il-val">always answering</span>
            </li>
            <li>
              <span class="il-key">Emergencies</span>
              <span class="il-val">+1 800 273 9000 &middot; 24/7</span>
            </li>
          </ul>

          <div class="contour-bg">
            <app-contour mode="block" lineColor="#1E90FF" [delay]="0.1"></app-contour>
          </div>
        </header>

        <form class="form" (ngSubmit)="submit()" #f="ngForm" autocomplete="off">
          <label class="field"
                 [class.filled]="!!data.name"
                 [class.focused]="focus === 'name'">
            <span class="label">
              <span class="lbl-num">01</span>
              <span class="lbl-text">Your name</span>
            </span>
            <input type="text" name="name"
                   [(ngModel)]="data.name"
                   (focus)="focus = 'name'"
                   (blur)="focus = null"
                   required>
            <span class="underline"></span>
          </label>

          <label class="field"
                 [class.filled]="!!data.phone"
                 [class.focused]="focus === 'phone'">
            <span class="label">
              <span class="lbl-num">02</span>
              <span class="lbl-text">Phone</span>
            </span>
            <input type="tel" name="phone"
                   [(ngModel)]="data.phone"
                   (focus)="focus = 'phone'"
                   (blur)="focus = null"
                   required>
            <span class="underline"></span>
          </label>

          <label class="field full"
                 [class.filled]="!!data.email"
                 [class.focused]="focus === 'email'">
            <span class="label">
              <span class="lbl-num">03</span>
              <span class="lbl-text">Email (optional, for confirmation)</span>
            </span>
            <input type="email" name="email"
                   [(ngModel)]="data.email"
                   (focus)="focus = 'email'"
                   (blur)="focus = null">
            <span class="underline"></span>
          </label>

          <div class="dept-pick full">
            <span class="label-static">
              <span class="lbl-num">04</span>
              <span class="lbl-text">Which department</span>
            </span>
            <div class="chips">
              <button type="button"
                      *ngFor="let d of departments"
                      class="chip"
                      [class.active]="data.dept === d"
                      (click)="data.dept = d">
                {{ d }}
              </button>
            </div>
          </div>

          <label class="field"
                 [class.filled]="!!data.preferDate"
                 [class.focused]="focus === 'preferDate'">
            <span class="label">
              <span class="lbl-num">05</span>
              <span class="lbl-text">Preferred date</span>
            </span>
            <input type="text" name="preferDate"
                   placeholder="dd · mm · yyyy"
                   [(ngModel)]="data.preferDate"
                   (focus)="focus = 'preferDate'"
                   (blur)="focus = null">
            <span class="underline"></span>
          </label>

          <label class="field"
                 [class.filled]="!!data.preferTime"
                 [class.focused]="focus === 'preferTime'">
            <span class="label">
              <span class="lbl-num">06</span>
              <span class="lbl-text">Preferred time</span>
            </span>
            <input type="text" name="preferTime"
                   placeholder="morning, afternoon, or hh:mm"
                   [(ngModel)]="data.preferTime"
                   (focus)="focus = 'preferTime'"
                   (blur)="focus = null">
            <span class="underline"></span>
          </label>

          <label class="field full"
                 [class.filled]="!!data.note"
                 [class.focused]="focus === 'note'">
            <span class="label">
              <span class="lbl-num">07</span>
              <span class="lbl-text">A short note (symptoms, anything we should know)</span>
            </span>
            <textarea name="note" rows="3"
                      [(ngModel)]="data.note"
                      (focus)="focus = 'note'"
                      (blur)="focus = null"></textarea>
            <span class="underline"></span>
          </label>

          <div class="actions full">
            <span class="ack">
              <span class="ack-dot"></span>
              We do not share your data. Used only to schedule the visit.
            </span>
            <button type="submit"
                    class="send"
                    [class.sending]="state === 'sending'"
                    [class.sent]="state === 'sent'"
                    [disabled]="state === 'sending'"
                    (click)="ripple($event)">
              <span class="send-bg"></span>
              <span class="send-text">
                {{ state === 'sent'
                   ? 'Sent. We&rsquo;ll call you back.'
                   : (state === 'sending' ? 'Sending…' : 'Request appointment') }}
              </span>
              <span class="send-arrow" *ngIf="state !== 'sent'">→</span>
              <span class="send-arrow" *ngIf="state === 'sent'">✓</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .appt {
      position: relative;
      padding: 150px 36px 130px;
      background: var(--paper);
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
      z-index: 2;
    }

    .grid {
      max-width: 1300px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
      gap: 80px;
      align-items: start;
    }

    .info {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 28px;
      padding-top: 8px;
    }
    h2 {
      font-size: clamp(2.4rem, 5.6vw, 4.6rem);
      line-height: 0.95;
      max-width: 14ch;
    }
    h2 .italic { font-style: italic; color: var(--blue); }
    .reveal-word { margin-right: 0.18em; }
    .lede {
      font-family: var(--display);
      font-size: 1.05rem;
      color: var(--ink);
      opacity: 0.78;
      max-width: 42ch;
    }

    .info-list {
      list-style: none;
      border-top: 1px solid var(--line);
      margin-top: 16px;
    }
    .info-list li {
      display: grid;
      grid-template-columns: 130px 1fr;
      gap: 18px;
      padding: 16px 0;
      border-bottom: 1px solid var(--line);
    }
    .il-key {
      font-family: var(--mono);
      font-size: 0.65rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--blue);
    }
    .il-val {
      font-family: var(--display);
      font-size: 1rem;
      color: var(--ink);
    }

    .contour-bg {
      position: absolute;
      bottom: -100px;
      left: -80px;
      width: 480px;
      height: 320px;
      pointer-events: none;
      opacity: 0.4;
      z-index: -1;
    }

    /* Form */
    .form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 36px 28px;
      padding: 40px;
      background: var(--mist);
      border-radius: 8px;
      border: 1px solid var(--line);
      position: relative;
      z-index: 1;
    }
    .form::before {
      content: '';
      position: absolute;
      top: -1px; left: -1px;
      width: 22px;
      height: 22px;
      border-top: 2px solid var(--blue);
      border-left: 2px solid var(--blue);
    }
    .form::after {
      content: '';
      position: absolute;
      bottom: -1px; right: -1px;
      width: 22px;
      height: 22px;
      border-bottom: 2px solid var(--blue);
      border-right: 2px solid var(--blue);
    }

    .field {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .field.full { grid-column: 1 / -1; }
    .dept-pick.full { grid-column: 1 / -1; }

    .label, .label-static {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.7;
      transition: color 0.3s ease, opacity 0.3s ease;
    }
    .field.focused .label { color: var(--blue); opacity: 1; }
    .lbl-num { color: var(--blue); }

    .field input, .field textarea {
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--line-2);
      color: var(--ink);
      font-family: var(--display);
      font-size: 1.3rem;
      letter-spacing: 0.005em;
      padding: 8px 0 10px;
      outline: none;
      width: 100%;
      resize: none;
    }
    .field input::placeholder,
    .field textarea::placeholder {
      color: var(--ink);
      opacity: 0.32;
      font-style: italic;
    }

    .underline {
      position: absolute;
      bottom: 0; left: 0;
      width: 100%;
      height: 2px;
      background: var(--blue);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .field.focused .underline { transform: scaleX(1); }

    .dept-pick {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      font-family: var(--mono);
      font-size: 0.68rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      padding: 9px 14px;
      border: 1px solid var(--line-2);
      border-radius: 999px;
      background: transparent;
      color: var(--ink);
      transition: border-color 0.4s ease, color 0.4s ease,
                  background 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .chip:hover { border-color: var(--blue); color: var(--blue); }
    .chip.active {
      background: var(--blue);
      color: #fff;
      border-color: var(--blue);
    }

    .actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
      margin-top: 8px;
    }

    .ack {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--mono);
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.65;
      max-width: 36ch;
    }
    .ack-dot {
      width: 6px; height: 6px;
      background: #1FB07A;
      border-radius: 50%;
      animation: breath 5s ease-in-out infinite;
    }

    .send {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 14px;
      padding: 16px 28px;
      border-radius: 999px;
      color: #fff;
      font-family: var(--display);
      font-size: 1.1rem;
      letter-spacing: 0.01em;
      overflow: hidden;
      isolation: isolate;
      box-shadow: 0 14px 30px rgba(30, 144, 255, 0.25);
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .send:hover { transform: translateY(-2px); }

    .send-bg {
      position: absolute;
      inset: 0;
      background: var(--blue);
      z-index: -2;
      transition: background 0.4s ease;
    }
    .send::after {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--ink);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: -1;
    }
    .send:hover::after { transform: scaleX(1); }

    .send-text {
      position: relative;
      z-index: 1;
      font-weight: 500;
    }
    .send-arrow {
      position: relative;
      z-index: 1;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .send:hover .send-arrow { transform: translateX(4px); }

    .send.sending .send-text::after {
      content: '…';
      display: inline-block;
      animation: dotEllipsis 1.2s steps(4) infinite;
      width: 1em;
      text-align: left;
    }
    @keyframes dotEllipsis {
      0% { content: ''; }
      33% { content: '.'; }
      66% { content: '..'; }
      100% { content: '…'; }
    }

    .send.sent .send-bg { background: #1FB07A; }
    .send.sent { box-shadow: 0 14px 30px rgba(31, 176, 122, 0.3); }
    .send:disabled { cursor: progress; }

    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      pointer-events: none;
      transform: scale(0);
      animation: rippleOut 0.7s ease-out forwards;
      z-index: 0;
    }
    @keyframes rippleOut { to { transform: scale(4); opacity: 0; } }

    @media (max-width: 1024px) {
      .grid { grid-template-columns: 1fr; gap: 50px; }
      .form { grid-template-columns: 1fr; gap: 30px; padding: 30px; }
      .field.full, .dept-pick.full { grid-column: 1 / -1; }
      .margin-num { display: none; }
      .actions { flex-direction: column; align-items: flex-start; }
    }
  `]
})
export class AppointmentComponent implements AfterViewInit {
  data = {
    name: '',
    phone: '',
    email: '',
    dept: '' as string,
    preferDate: '',
    preferTime: '',
    note: ''
  };

  focus: 'name' | 'phone' | 'email' | 'preferDate' | 'preferTime' | 'note' | null = null;

  departments = ['Cardiology', 'Neurology', 'Pediatrics', 'Emergency', 'Radiology', 'Orthopedics', 'Not sure'];

  state: 'idle' | 'sending' | 'sent' = 'idle';

  ngAfterViewInit() {
    gsap.to('.appt .reveal-word', {
      scrollTrigger: { trigger: '.appt', start: 'top 75%' },
      y: 0,
      duration: 1.0,
      stagger: 0.05,
      ease: 'power4.out'
    });

    gsap.from('.appt .field, .appt .dept-pick, .appt .actions', {
      scrollTrigger: { trigger: '.appt .form', start: 'top 80%' },
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      delay: 0.2,
      ease: 'power3.out'
    });

    gsap.from('.appt .info-list li', {
      scrollTrigger: { trigger: '.appt .info-list', start: 'top 85%' },
      x: -16,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out'
    });
  }

  ripple(e: MouseEvent) {
    const btn = e.currentTarget as HTMLElement;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.width = dot.style.height = `${size}px`;
    dot.style.left = `${e.clientX - r.left - size / 2}px`;
    dot.style.top = `${e.clientY - r.top - size / 2}px`;
    btn.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  }

  submit() {
    if (this.state === 'sending') return;
    this.state = 'sending';
    setTimeout(() => {
      console.log('Appointment request:', this.data);
      this.state = 'sent';
      this.data = { name: '', phone: '', email: '', dept: '', preferDate: '', preferTime: '', note: '' };
      setTimeout(() => (this.state = 'idle'), 4500);
    }, 1500);
  }
}
