import '@angular/compiler';
import { describe, it, expect, beforeEach } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { FrontendApiService } from '../src/app/core/services/frontend-api.service';

describe('FrontendApiService (Client-Side Backend Functions)', () => {
  let service: FrontendApiService;

  beforeEach(() => {
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
    service = new FrontendApiService();
  });

  describe('checkHealth', () => {
    it('returns ok status in client-side mode', () => {
      const res = service.checkHealth();
      expect(res.status).toBe('ok');
      expect(res.mode).toBe('client-side');
      expect(res.version).toBe('1.0.0');
      expect(res.service).toContain('Minimi');
      expect(Number.isNaN(Date.parse(res.timestamp))).toBe(false);
    });
  });

  describe('accessPremium', () => {
    it('returns free tier when no key is provided', () => {
      const res = service.accessPremium({});
      expect(res.status).toBe('success');
      expect(res.active).toBe(false);
      expect(res.isPremium).toBe(false);
      expect(res.premiumFeatures?.length).toBeGreaterThan(0);
      expect(res.trialKey).toBe('MINIMI-PREMIUM-PRO-2026');
    });

    it('returns free tier for invalid keys', () => {
      const res = service.accessPremium({ apiKey: 'INVALID-KEY-123' });
      expect(res.active).toBe(false);
      expect(res.isPremium).toBe(false);
    });

    it('activates premium for MINIMI-PREMIUM-PRO-2026', () => {
      const res = service.accessPremium({
        apiKey: 'MINIMI-PREMIUM-PRO-2026',
        userEmail: 'dev@minimi.app',
        toolId: 'pdf-tools'
      });
      expect(res.active).toBe(true);
      expect(res.isPremium).toBe(true);
      expect(res.tier).toBe('Enterprise VIP');
      expect(res.userEmail).toBe('dev@minimi.app');
      expect(res.toolId).toBe('pdf-tools');
      expect(res.quotaRemaining).toBe(10000);
      expect(service.getSavedPremiumState()?.active).toBe(true);
    });

    it('activates premium for PREMIUM-DEMO-2025 (case-insensitive)', () => {
      const res = service.accessPremium({ licenseKey: '  premium-demo-2025  ' });
      expect(res.active).toBe(true);
      expect(res.isPremium).toBe(true);
    });

    it('generates and activates a trial key when requestTrial is true', () => {
      const res = service.accessPremium({ requestTrial: true });
      expect(res.active).toBe(true);
      expect(res.isPremium).toBe(true);
      expect(res.tier).toBe('Pro Trial');
      expect(res.trialKey).toBe('MINIMI-TRIAL-888');
      expect(service.getSavedPremiumState()?.key).toBe('MINIMI-TRIAL-888');
    });
  });

  describe('processPdf', () => {
    it('processes PDF metadata client-side', async () => {
      const res = await service.processPdf({
        action: 'compress',
        fileName: 'report.pdf',
        level: 'high'
      });
      expect(res.status).toBe('success');
      expect(res.action).toBe('compress');
      expect(res.originalFile).toBe('report.pdf');
      expect(res.processedFile).toBe('processed_report.pdf');
      expect(res.compressionRatio).toBe('58% reduction');
      expect(Number.isNaN(Date.parse(res.processedAt))).toBe(false);
    });

    it('processes real PDF bytes using pdf-lib', async () => {
      const doc = await PDFDocument.create();
      doc.addPage([300, 400]);
      doc.addPage([300, 400]);
      const bytes = await doc.save();

      const res = await service.processPdf({
        action: 'compress',
        fileName: 'sample.pdf',
        bytes
      });

      expect(res.status).toBe('success');
      expect(res.pageCount).toBe(2);
      expect(res.processedBytes).toBeInstanceOf(Uint8Array);
      expect(res.processedBytes!.byteLength).toBeGreaterThan(0);
      expect(res.compressionRatio).toMatch(/^\d+% reduction$/);
    });

    it('returns N/A compression ratio for non-compress actions', async () => {
      const res = await service.processPdf({ action: 'rotate', fileName: 'deck.pdf' });
      expect(res.action).toBe('rotate');
      expect(res.compressionRatio).toBe('N/A');
    });
  });

  describe('generateQrCode', () => {
    it('generates a client-side SVG QR data URL', async () => {
      const res = await service.generateQrCode({
        text: 'https://example.com',
        color: '#1e293b',
        moduleShape: 'rounded',
        width: 200
      });

      expect(res.status).toBe('success');
      expect(res.text).toBe('https://example.com');
      expect(res.color).toBe('#1e293b');
      expect(res.moduleShape).toBe('rounded');
      expect(res.qrDataUrl.startsWith('data:image/svg+xml;utf8,')).toBe(true);
      expect(decodeURIComponent(res.qrDataUrl)).toContain('<svg');
    });

    it('uses default values when called with empty request', async () => {
      const res = await service.generateQrCode();
      expect(res.text).toBe('https://minimi.app');
      expect(res.color).toBe('#000000');
      expect(res.qrDataUrl).toContain('data:image/svg+xml;utf8,');
    });
  });
});
