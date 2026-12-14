import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hiring-services-ad',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (variant === 'compact') {
      <section
        aria-label="Hiring Services Compact"
        class="rounded-2xl border border-indigo-500/30 bg-slate-900/90 backdrop-blur-md p-4 sm:p-5 shadow-lg space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span class="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Hiring Services
            </span>
            <h3 class="text-sm sm:text-base font-bold text-white mt-1">
              Hiring Made Effortless — End-to-End Recruiting &amp; Private Listings
            </h3>
          </div>
          <a
            href="https://wa.me/918098905135"
            target="_blank"
            rel="noopener noreferrer"
            class="shrink-0 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors text-center">
            WhatsApp +91 80989 05135
          </a>
        </div>

        <ul class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-slate-300">
          <li class="bg-slate-800/80 border border-slate-700/70 rounded-xl p-3">
            <span class="font-bold text-amber-300 block">Private Job Listing</span>
            <span>INR 1,000 for 10 days on Jobhunter</span>
          </li>
          <li class="bg-slate-800/80 border border-slate-700/70 rounded-xl p-3">
            <span class="font-bold text-indigo-300 block">End-to-End Hiring</span>
            <span>Custom-question interviews &amp; shortlisting (20% of annual salary)</span>
          </li>
          <li class="bg-slate-800/80 border border-slate-700/70 rounded-xl p-3">
            <span class="font-bold text-teal-300 block">Referral Rewards</span>
            <span>Company referral bonus + agreed commission share on hire</span>
          </li>
        </ul>

        <div class="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-300">
          <a href="mailto:support@blindmonk.in" class="text-indigo-300 hover:text-indigo-200 underline">
            support&#64;blindmonk.in
          </a>
          <span>•</span>
          <a href="https://jobhunter.blindmonk.in/" target="_blank" rel="noopener noreferrer" class="text-teal-300 hover:text-teal-200 underline">
            Jobhunter Portal
          </a>
          <span>•</span>
          <a href="https://whatsapp.com/channel/0029Vb9ILzDHwXbAV6EAsw1K" target="_blank" rel="noopener noreferrer" class="text-emerald-300 hover:text-emerald-200 underline">
            WhatsApp Channel
          </a>
          <span>•</span>
          <a href="https://www.linkedin.com/showcase/jobhunterbyblindmonk-in/" target="_blank" rel="noopener noreferrer" class="text-sky-300 hover:text-sky-200 underline">
            LinkedIn
          </a>
        </div>
      </section>
    } @else {
      <section
        aria-label="Hiring Services"
        class="rounded-2xl border border-slate-700/80 bg-slate-800/70 backdrop-blur-md p-5 sm:p-7 shadow-2xl space-y-6">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-700/70 pb-5">
          <div class="space-y-2 max-w-3xl">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              💼 HIRING SERVICES • JOBHUNTER BY BLINDMONK
            </span>
            <h2 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Hire Smarter. Screen Faster. Earn While You Refer.
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Whether you just want visibility for an urgent role or a complete end-to-end hiring pipeline with custom-question interviews, we handle the heavy lifting—and even reward you for referrals.
            </p>
          </div>

          <div class="flex flex-wrap gap-2 shrink-0">
            <a
              href="https://wa.me/918098905135"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-colors shadow-md">
              WhatsApp: +91 80989 05135
            </a>
            <a
              href="mailto:support@blindmonk.in"
              class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-700 text-slate-100 border border-slate-600 font-semibold text-xs sm:text-sm transition-colors">
              support&#64;blindmonk.in
            </a>
          </div>
        </div>

        <!-- 3 Service Pillars -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Pillar 1 -->
          <article class="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 flex flex-col justify-between space-y-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xl">📌</span>
                <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  INR 1,000 • 10 Days
                </span>
              </div>
              <h3 class="text-base font-bold text-white">
                Private Job Listing — Fast &amp; Direct
              </h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                Post a private job listing for <strong class="text-white">INR 1,000 for 10 days</strong> on
                <a href="https://jobhunter.blindmonk.in/" target="_blank" rel="noopener noreferrer" class="text-teal-300 hover:underline">jobhunter.blindmonk.in</a>
                and reach serious, vetted candidates without public noise—with distribution across our WhatsApp Channel and LinkedIn page.
              </p>
            </div>
            <div class="pt-3 border-t border-slate-800 flex flex-wrap gap-2 text-xs">
              <a
                href="https://wa.me/918098905135"
                target="_blank"
                rel="noopener noreferrer"
                class="text-emerald-300 hover:text-emerald-200 font-semibold">
                Post on WhatsApp →
              </a>
              <span class="text-slate-600">|</span>
              <a
                href="https://jobhunter.blindmonk.in/"
                target="_blank"
                rel="noopener noreferrer"
                class="text-teal-300 hover:text-teal-200 font-semibold">
                View Job Board →
              </a>
            </div>
          </article>

          <!-- Pillar 2 -->
          <article class="rounded-2xl border border-indigo-500/40 bg-slate-900/80 p-5 flex flex-col justify-between space-y-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xl">🎯</span>
                <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  20% of Annual Salary
                </span>
              </div>
              <h3 class="text-base font-bold text-white">
                End-to-End Hiring &amp; Custom Interviews
              </h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                Skip the screening fatigue. Our <strong class="text-white">end-to-end hiring service</strong> manages everything from sourcing to
                <strong class="text-white">conducting interviews with custom questions</strong> tailored to your exact role and tech stack, delivering a curated shortlist ready for your final round—at <strong class="text-white">20% of the candidate's annual salary</strong>.
              </p>
              <ul class="text-[11px] text-slate-300 space-y-1 list-disc list-inside pt-1">
                <li>Role-specific custom interview questions</li>
                <li>Candidate screening &amp; technical/fit evaluation</li>
                <li>Curated shortlist matched to your requirements</li>
              </ul>
            </div>
            <div class="pt-3 border-t border-slate-800 text-xs">
              <a
                href="https://wa.me/918098905135"
                target="_blank"
                rel="noopener noreferrer"
                class="text-indigo-300 hover:text-indigo-200 font-semibold">
                Book End-to-End Hiring →
              </a>
            </div>
          </article>

          <!-- Pillar 3 -->
          <article class="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 flex flex-col justify-between space-y-4">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xl">🤝</span>
                <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  Shared Placement Commission
                </span>
              </div>
              <h3 class="text-base font-bold text-white">
                Get Paid for Referrals (Company Referral Bonus)
              </h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                Turn your network into a revenue stream. <strong class="text-white">Refer candidates we connect you with</strong>—if a referral results in a hire, you unlock your own company referral bonus and <strong class="text-white">both you and we receive an agreed share of the placement commission</strong>.
              </p>
            </div>
            <div class="pt-3 border-t border-slate-800 text-xs">
              <a
                href="mailto:support@blindmonk.in"
                class="text-teal-300 hover:text-teal-200 font-semibold">
                Refer via support&#64;blindmonk.in →
              </a>
            </div>
          </article>
        </div>

        <!-- Official Channels & Links -->
        <div class="pt-2 border-t border-slate-700/70 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span class="text-slate-400 font-medium">Official Channels &amp; Job Portal:</span>
          <div class="flex flex-wrap gap-2">
            <a
              href="https://jobhunter.blindmonk.in/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-700 text-teal-300 font-semibold transition-colors">
              🌐 Jobhunter Portal
            </a>
            <a
              href="https://whatsapp.com/channel/0029Vb9ILzDHwXbAV6EAsw1K"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-700 text-emerald-300 font-semibold transition-colors">
              📢 WhatsApp Channel
            </a>
            <a
              href="https://www.linkedin.com/showcase/jobhunterbyblindmonk-in/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-700 text-sky-300 font-semibold transition-colors">
              💼 LinkedIn Showcase
            </a>
          </div>
        </div>
      </section>
    }
  `
})
export class HiringServicesAdComponent {
  @Input() variant: 'full' | 'compact' = 'full';
}
