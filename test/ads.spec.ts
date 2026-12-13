import '@angular/compiler';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { AdsenseUnitComponent } from '../src/app/shared/ads/adsense-unit.component';
import { ApiServiceTopAdComponent } from '../src/app/shared/ads/api-service-top-ad.component';
import { BlindmonkPromoComponent, BLINDMONK_HIGHLIGHTS } from '../src/app/shared/ads/blindmonk-promo.component';
import { HiringServicesAdComponent } from '../src/app/shared/ads/hiring-services-ad.component';

describe('Ads & Traffic Integration', () => {
  it('serves ads.txt with exact publisher line', () => {
    const adsTxt = readFileSync(resolve(process.cwd(), 'public/ads.txt'), 'utf-8').trim();
    expect(adsTxt).toBe('google.com, pub-7129718359200150, DIRECT, f08c47fec0942fa0');
  });

  it('includes Google Tag Manager (GTM-WL747X5V) and AdSense script in index.html', () => {
    const html = readFileSync(resolve(process.cwd(), 'src/index.html'), 'utf-8');
    expect(html).toContain('https://www.googletagmanager.com/gtm.js?id=GTM-WL747X5V');
    expect(html).toContain('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7129718359200150');
  });

  it('renders all 5 AdSense units and custom ads on both catalog and tool pages in app.html', () => {
    const html = readFileSync(resolve(process.cwd(), 'src/app/app.html'), 'utf-8');
    expect(html).toContain('<app-api-service-top-ad');
    expect(html).toContain('<app-adsense-unit type="unit"');
    expect(html).toContain('<app-adsense-unit type="infeed"');
    expect(html).toContain('<app-adsense-unit type="inarticle"');
    expect(html).toContain('<app-adsense-unit type="multiplex-hr"');
    expect(html).toContain('<app-adsense-unit type="multiplex-vr"');
    expect(html).toContain('<app-blindmonk-promo mode="banner"');
    expect(html).toContain('<app-blindmonk-promo mode="floating"');
    expect(html).toContain('<app-hiring-services-ad variant="full"');
    expect(html).toContain('<app-hiring-services-ad variant="compact"');
  });

  describe('AdsenseUnitComponent', () => {
    it('maps every ad type to the exact Google AdSense slot ID and format', () => {
      const unit = new AdsenseUnitComponent();
      unit.type = 'unit';
      expect(unit.config().slot).toBe('9431588609');
      expect(unit.config().format).toBe('auto');

      unit.type = 'infeed';
      expect(unit.config().slot).toBe('8764153006');
      expect(unit.config().layoutKey).toBe('-6t+ed+2i-1n-4w');

      unit.type = 'inarticle';
      expect(unit.config().slot).toBe('9857742824');
      expect(unit.config().layout).toBe('in-article');

      unit.type = 'multiplex-hr';
      expect(unit.config().slot).toBe('4637205736');
      expect(unit.config().format).toBe('autorelaxed');

      unit.type = 'multiplex-vr';
      expect(unit.config().slot).toBe('4445634049');
      expect(unit.config().format).toBe('autorelaxed');
    });

    it('pushes to window.adsbygoogle safely on ngAfterViewInit', () => {
      const unit = new AdsenseUnitComponent();
      unit.ngAfterViewInit();
      const w = window as unknown as { adsbygoogle?: unknown[] };
      expect(Array.isArray(w.adsbygoogle)).toBe(true);
      expect(w.adsbygoogle!.length).toBeGreaterThan(0);
    });
  });

  describe('BlindmonkPromoComponent', () => {
    let promo: BlindmonkPromoComponent;

    beforeEach(() => {
      promo = new BlindmonkPromoComponent();
      promo.autoRotateMs = 0;
    });

    afterEach(() => {
      promo.ngOnDestroy();
    });

    it('cycles through BlindMonk services and product pillars and supports dismiss', () => {
      expect(promo.activeIndex()).toBe(0);
      expect(promo.activeHighlight().id).toBe(BLINDMONK_HIGHLIGHTS[0].id);

      promo.next();
      expect(promo.activeIndex()).toBe(1);

      promo.selectIndex(3);
      expect(promo.activeIndex()).toBe(3);
      expect(promo.activeHighlight().tags).toContain('Minrok');

      expect(promo.dismissed()).toBe(false);
      promo.dismiss();
      expect(promo.dismissed()).toBe(true);
    });
  });

  describe('HiringServicesAdComponent', () => {
    it('supports full and compact variants', () => {
      const comp = new HiringServicesAdComponent();
      expect(comp.variant).toBe('full');
      comp.variant = 'compact';
      expect(comp.variant).toBe('compact');
    });
  });

  describe('ApiServiceTopAdComponent', () => {
    it('starts visible and can be dismissed', () => {
      const topAd = new ApiServiceTopAdComponent();
      expect(topAd.dismissed()).toBe(false);
      topAd.dismiss();
      expect(topAd.dismissed()).toBe(true);
    });
  });
});
