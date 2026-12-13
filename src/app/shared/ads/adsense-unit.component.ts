import { AfterViewInit, Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AdsenseSlotType =
  | 'unit'
  | 'infeed'
  | 'inarticle'
  | 'multiplex-hr'
  | 'multiplex-vr';

interface AdSlotConfig {
  slot: string;
  format: string;
  layout?: string;
  layoutKey?: string;
  fullWidthResponsive?: string;
  style: string;
  label: string;
}

const AD_SLOT_CONFIGS: Record<AdsenseSlotType, AdSlotConfig> = {
  unit: {
    slot: '9431588609',
    format: 'auto',
    fullWidthResponsive: 'true',
    style: 'display:block',
    label: 'Sponsored Display'
  },
  infeed: {
    slot: '8764153006',
    format: 'fluid',
    layoutKey: '-6t+ed+2i-1n-4w',
    style: 'display:block',
    label: 'Sponsored Feed'
  },
  inarticle: {
    slot: '9857742824',
    format: 'fluid',
    layout: 'in-article',
    style: 'display:block; text-align:center;',
    label: 'Sponsored'
  },
  'multiplex-hr': {
    slot: '4637205736',
    format: 'autorelaxed',
    style: 'display:block',
    label: 'Recommended Content'
  },
  'multiplex-vr': {
    slot: '4445634049',
    format: 'autorelaxed',
    style: 'display:block',
    label: 'Recommended'
  }
};

@Component({
  selector: 'app-adsense-unit',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full overflow-hidden rounded-xl border border-slate-700/50 bg-slate-900/40 p-2 my-2">
      <div class="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1 px-1 flex items-center justify-between">
        <span>{{ config().label }}</span>
        <span>Ad</span>
      </div>
      <ins
        class="adsbygoogle"
        [attr.style]="config().style"
        data-ad-client="ca-pub-7129718359200150"
        [attr.data-ad-slot]="config().slot"
        [attr.data-ad-format]="config().format"
        [attr.data-ad-layout]="config().layout ?? null"
        [attr.data-ad-layout-key]="config().layoutKey ?? null"
        [attr.data-full-width-responsive]="config().fullWidthResponsive ?? null">
      </ins>
    </div>
  `
})
export class AdsenseUnitComponent implements AfterViewInit {
  private typeSignal = signal<AdsenseSlotType>('unit');

  @Input() set type(value: AdsenseSlotType) {
    this.typeSignal.set(value);
  }
  get type(): AdsenseSlotType {
    return this.typeSignal();
  }

  config = computed(() => AD_SLOT_CONFIGS[this.typeSignal()]);

  ngAfterViewInit(): void {
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      // Safe no-op when AdSense script is blocked or in test environments
    }
  }
}
