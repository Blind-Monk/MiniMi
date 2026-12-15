import { Component, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BlindmonkHighlight {
  id: string;
  badge: string;
  title: string;
  summary: string;
  tags: string[];
}

export const BLINDMONK_HIGHLIGHTS: BlindmonkHighlight[] = [
  {
    id: 'engineering',
    badge: 'Services & Engineering',
    title: 'Full-Stack SaaS, AI/LLM, Cloud DevOps & Apps',
    summary:
      '29+ professional services spanning Custom AI Agents, RAG & Fine-Tuning, Full-Stack SaaS, Mobile Apps, Cloud Hosting, VPS, Domain/DNS, Business Email, CI/CD & Systems Automation.',
    tags: ['Custom AI & RAG', 'Full-Stack SaaS', 'Mobile Apps', 'Cloud DevOps', 'Backend & API']
  },
  {
    id: 'security',
    badge: 'Security & Automation',
    title: 'AIST, SAST, DAST, SCA & Cybersecurity Pentesting',
    summary:
      'Automated Security Testing (AIST), Static (SAST), Dynamic (DAST), Software Composition Analysis (SCA), zero-trust security audits, penetration testing, and ethical hacking workshops.',
    tags: ['AIST & SAST', 'DAST & SCA', 'Penetration Testing', 'Ethical Hacking', 'Workshops']
  },
  {
    id: 'products',
    badge: 'Products & Ecosystem',
    title: 'JobHunter, Minimi, WiseWords, Minrok & Wisdom',
    summary:
      'Explore JobHunter for hiring & private listings, Minimi developer tools, WiseWords AI router, Minrok payment orchestration, Wisdom OSINT platform, Mumble, and Project Woof media.',
    tags: ['JobHunter', 'Minimi', 'WiseWords', 'Minrok', 'Wisdom OSINT']
  },
  {
    id: 'strategy',
    badge: 'Strategy & GTM',
    title: 'Architecture Reviews, Technical Due Diligence & Ads',
    summary:
      'Expert architecture & scaling reviews, GTM strategy, technical due diligence, tech stack quote consultation, hiring services with custom interviews, and performance marketing ads.',
    tags: ['Architecture Reviews', 'Due Diligence', 'Hiring Services', 'Performance Marketing', 'Hardware']
  }
];

@Component({
  selector: 'app-blindmonk-promo',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (!dismissed()) {
      @if (mode === 'floating') {
        <aside
          aria-label="BlindMonk Deep-Tech Promotion"
          class="fixed bottom-16 md:bottom-4 right-4 z-40 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-cyan-400/30 bg-[#0B0F19]/95 backdrop-blur-md p-4 shadow-2xl shadow-cyan-950/40 text-slate-100 transition-all duration-300">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="flex items-center space-x-2">
              <span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                BlindMonk.in • {{ activeHighlight().badge }}
              </span>
            </div>
            <button
              type="button"
              (click)="dismiss()"
              aria-label="Dismiss BlindMonk promotion"
              class="text-slate-400 hover:text-white text-sm leading-none px-1.5 py-0.5 rounded hover:bg-slate-800 transition-colors">
              ×
            </button>
          </div>

          <h4 class="text-sm font-bold text-white leading-snug">
            {{ activeHighlight().title }}
          </h4>
          <p class="text-[11px] text-slate-300 mt-1 leading-relaxed">
            {{ activeHighlight().summary }}
          </p>

          <div class="flex flex-wrap gap-1 mt-2.5">
            @for (tag of activeHighlight().tags; track tag) {
              <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                {{ tag }}
              </span>
            }
          </div>

          <div class="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2">
            <div class="flex space-x-1">
              @for (item of highlights; track item.id; let i = $index) {
                <button
                  type="button"
                  (click)="selectIndex(i)"
                  [attr.aria-label]="'Show ' + item.title"
                  [class.bg-cyan-400]="activeIndex() === i"
                  [class.w-4]="activeIndex() === i"
                  [class.bg-slate-700]="activeIndex() !== i"
                  [class.w-1.5]="activeIndex() !== i"
                  class="h-1.5 rounded-full transition-all duration-300"></button>
              }
            </div>
            <a
              href="https://blindmonk.in/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-[#0B0F19] font-bold text-[11px] transition-transform hover:scale-[1.02]">
              Explore BlindMonk →
            </a>
          </div>
        </aside>
      } @else {
        <section
          aria-label="BlindMonk Engineering & Products"
          class="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0B0F19] p-5 sm:p-6 shadow-xl text-slate-100">
          <div class="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>

          <button
            type="button"
            (click)="dismiss()"
            aria-label="Close BlindMonk banner"
            class="absolute top-3 right-3 text-slate-400 hover:text-white text-base leading-none px-2 py-1 rounded-lg hover:bg-slate-800/80 transition-colors">
            ×
          </button>

          <div class="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div class="space-y-3 max-w-3xl">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[11px] font-mono font-semibold">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>BLINDMONK.IN • DEEP-TECH &amp; ZERO-TRUST ENGINEERING</span>
                </span>
                <div class="flex flex-wrap gap-1.5">
                  @for (item of highlights; track item.id; let i = $index) {
                    <button
                      type="button"
                      (click)="selectIndex(i)"
                      [class.bg-cyan-500/25]="activeIndex() === i"
                      [class.text-cyan-200]="activeIndex() === i"
                      [class.border-cyan-400/50]="activeIndex() === i"
                      [class.bg-slate-900/80]="activeIndex() !== i"
                      [class.text-slate-400]="activeIndex() !== i"
                      [class.border-slate-800]="activeIndex() !== i"
                      class="px-2.5 py-0.5 rounded-md border text-[11px] font-mono transition-colors hover:text-white">
                      {{ item.badge }}
                    </button>
                  }
                </div>
              </div>

              <div>
                <h3 class="text-lg sm:text-xl font-bold text-white">
                  {{ activeHighlight().title }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-300 mt-1">
                  {{ activeHighlight().summary }}
                </p>
              </div>

              <div class="flex flex-wrap gap-1.5">
                @for (tag of activeHighlight().tags; track tag) {
                  <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900/90 text-emerald-300 border border-emerald-500/20">
                    {{ tag }}
                  </span>
                }
              </div>
            </div>

            <div class="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <a
                href="https://blindmonk.in/"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-[#0B0F19] font-bold text-xs sm:text-sm shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5">
                Explore BlindMonk →
              </a>
              <a
                href="https://blindmonk.in/"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 rounded-xl border border-cyan-400/40 bg-slate-900/80 hover:bg-slate-800 text-cyan-200 font-semibold text-xs sm:text-sm transition-colors">
                Book a Strategy Call
              </a>
            </div>
          </div>
        </section>
      }
    }
  `
})
export class BlindmonkPromoComponent implements OnInit, OnDestroy {
  @Input() mode: 'banner' | 'floating' = 'banner';
  @Input() autoRotateMs = 5000;

  highlights = BLINDMONK_HIGHLIGHTS;
  activeIndex = signal<number>(0);
  dismissed = signal<boolean>(false);

  private timerId: ReturnType<typeof setInterval> | null = null;

  activeHighlight(): BlindmonkHighlight {
    return this.highlights[this.activeIndex()];
  }

  ngOnInit(): void {
    if (this.autoRotateMs > 0 && typeof setInterval !== 'undefined') {
      this.timerId = setInterval(() => {
        this.next();
      }, this.autoRotateMs);
    }
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  next(): void {
    this.activeIndex.set((this.activeIndex() + 1) % this.highlights.length);
  }

  selectIndex(index: number): void {
    if (index >= 0 && index < this.highlights.length) {
      this.activeIndex.set(index);
    }
  }

  dismiss(): void {
    this.dismissed.set(true);
    this.ngOnDestroy();
  }
}
