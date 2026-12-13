import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-api-service-top-ad',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (!dismissed()) {
      <aside
        aria-label="API as a Service Promotion"
        class="w-full bg-gradient-to-r from-indigo-950 via-slate-900 to-teal-950 border-b border-cyan-500/30 px-3 sm:px-4 py-2 text-xs text-slate-100">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div class="flex items-center flex-wrap justify-center sm:justify-start gap-2 text-center sm:text-left">
            <span class="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-wider">
              API as a Service
            </span>
            <p class="text-slate-200 font-medium">
              Need a dedicated backend? <strong class="text-white">All of these tools can run with a backend as an API-as-a-Service.</strong>
            </p>
          </div>

          <div class="flex items-center flex-wrap justify-center gap-2 shrink-0">
            <a
              href="https://wa.me/918098905135"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] transition-colors">
              Contact on WhatsApp
            </a>
            <a
              href="mailto:support@blindmonk.in?subject=API-as-a-Service%20Inquiry"
              class="px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold text-[11px] transition-colors">
              support&#64;blindmonk.in
            </a>
            <a
              href="https://blindmonk.in/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-semibold text-[11px] transition-colors">
              BlindMonk.in →
            </a>
            <button
              type="button"
              (click)="dismiss()"
              aria-label="Dismiss API-as-a-Service banner"
              class="text-slate-400 hover:text-white px-1.5 py-0.5 rounded hover:bg-slate-800 transition-colors text-sm leading-none">
              ×
            </button>
          </div>
        </div>
      </aside>
    }
  `
})
export class ApiServiceTopAdComponent {
  dismissed = signal<boolean>(false);

  dismiss(): void {
    this.dismissed.set(true);
  }
}
