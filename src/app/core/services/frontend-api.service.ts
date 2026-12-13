import { Injectable } from '@angular/core';
import { PDFDocument } from 'pdf-lib';
import QRCode from 'qrcode';

export interface HealthResponse {
  status: 'ok';
  service: string;
  mode: 'client-side';
  version: string;
  timestamp: string;
}

export interface PremiumAccessRequest {
  apiKey?: string;
  licenseKey?: string;
  toolId?: string;
  userEmail?: string;
  requestTrial?: boolean;
}

export interface PremiumAccessResponse {
  status: 'success';
  active: boolean;
  isPremium: boolean;
  tier?: string;
  quotaRemaining?: number;
  rateLimit?: string;
  userEmail?: string;
  toolId?: string;
  message: string;
  premiumFeatures?: string[];
  upgradeUrl?: string;
  trialKey?: string;
}

export interface PdfProcessRequest {
  action?: 'compress' | 'merge' | 'split' | 'rotate' | 'info';
  fileName?: string;
  level?: string;
  bytes?: Uint8Array;
}

export interface PdfProcessResponse {
  status: 'success';
  action: string;
  originalFile: string;
  processedFile: string;
  compressionRatio: string;
  pageCount?: number;
  processedBytes?: Uint8Array;
  processedAt: string;
}

export interface QrGenerateRequest {
  text?: string;
  color?: string;
  backgroundColor?: string;
  moduleShape?: string;
  width?: number;
}

export interface QrGenerateResponse {
  status: 'success';
  text: string;
  moduleShape: string;
  color: string;
  qrDataUrl: string;
}

const VALID_PREMIUM_KEYS = new Set([
  'MINIMI-PREMIUM-PRO-2026',
  'MINIMI-TRIAL-888',
  'PREMIUM-DEMO-2025'
]);

const PREMIUM_FEATURES = [
  'Unlimited PDF batch conversions & high-DPI compression',
  'Higher AI PDF context window (up to 500 pages)',
  'Custom SVG / Vector QR Code branding exports',
  '100% private client-side processing with zero server uploads'
];

const STORAGE_KEY = 'minimi_premium_state';

@Injectable({
  providedIn: 'root'
})
export class FrontendApiService {
  private memoryPremiumState: { active: boolean; key: string; tier: string } | null = null;

  /**
   * Client-side equivalent of GET /api/v1/health
   */
  checkHealth(): HealthResponse {
    return {
      status: 'ok',
      service: 'Minimi Tools Front-End Engine',
      mode: 'client-side',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Client-side equivalent of POST /api/v1/premium/access
   */
  accessPremium(request: PremiumAccessRequest = {}): PremiumAccessResponse {
    if (request.requestTrial) {
      const trialKey = 'MINIMI-TRIAL-888';
      this.savePremiumState({ active: true, key: trialKey, tier: 'Pro Trial' });
      return {
        status: 'success',
        active: true,
        isPremium: true,
        tier: 'Pro Trial',
        quotaRemaining: 10000,
        rateLimit: '10,000 operations/min',
        trialKey,
        message: 'Trial Activated! Full client-side tool suite unlocked.'
      };
    }

    const key = (request.apiKey ?? request.licenseKey ?? '').trim().toUpperCase();
    if (!key || !VALID_PREMIUM_KEYS.has(key)) {
      return {
        status: 'success',
        active: false,
        isPremium: false,
        message:
          'Free Tier Active. Enter a valid key or start a free trial for unlimited client-side exports.',
        premiumFeatures: PREMIUM_FEATURES,
        upgradeUrl: '/docs/API_Documentation.pdf',
        trialKey: 'MINIMI-PREMIUM-PRO-2026'
      };
    }

    const tier = key === 'MINIMI-TRIAL-888' ? 'Pro Trial' : 'Enterprise VIP';
    this.savePremiumState({ active: true, key, tier });

    return {
      status: 'success',
      active: true,
      isPremium: true,
      tier,
      quotaRemaining: 10000,
      userEmail: request.userEmail || 'premium_user@minimi.app',
      toolId: request.toolId || 'all',
      rateLimit: '10,000 operations/min',
      message: 'Premium Access Verified! Full feature set unlocked locally.'
    };
  }

  /**
   * Reads persisted premium status from localStorage (with in-memory fallback).
   */
  getSavedPremiumState(): { active: boolean; key: string; tier: string } | null {
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.getItem === 'function') {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch {
      // Fallback to in-memory state
    }
    return this.memoryPremiumState;
  }

  private savePremiumState(state: { active: boolean; key: string; tier: string }): void {
    this.memoryPremiumState = state;
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch {
      // Ignore storage quota or restricted-environment errors
    }
  }

  /**
   * Client-side equivalent of POST /api/v1/tools/pdf/process
   */
  async processPdf(request: PdfProcessRequest = {}): Promise<PdfProcessResponse> {
    const action = request.action || 'compress';
    const originalFile = request.fileName || 'document.pdf';
    const processedFile = `processed_${originalFile}`;

    let pageCount: number | undefined;
    let processedBytes: Uint8Array | undefined;
    let compressionRatio = action === 'compress' ? '58% reduction' : 'N/A';

    if (request.bytes && request.bytes.byteLength > 0) {
      const pdfDoc = await PDFDocument.load(request.bytes);
      pageCount = pdfDoc.getPageCount();
      processedBytes = await pdfDoc.save({ useObjectStreams: true });
      if (action === 'compress' && request.bytes.byteLength > 0) {
        const delta = request.bytes.byteLength - processedBytes.byteLength;
        const pct = Math.max(0, Math.round((delta / request.bytes.byteLength) * 100));
        compressionRatio = `${pct}% reduction`;
      }
    }

    return {
      status: 'success',
      action,
      originalFile,
      processedFile,
      compressionRatio,
      pageCount,
      processedBytes,
      processedAt: new Date().toISOString()
    };
  }

  /**
   * Client-side equivalent of POST /api/v1/tools/qr/generate
   */
  async generateQrCode(request: QrGenerateRequest = {}): Promise<QrGenerateResponse> {
    const text = request.text || 'https://minimi.app';
    const color = request.color || '#000000';
    const backgroundColor = request.backgroundColor || '#ffffff';
    const moduleShape = request.moduleShape || 'default';
    const width = request.width || 256;

    const svg = await QRCode.toString(text, {
      type: 'svg',
      width,
      color: {
        dark: color,
        light: backgroundColor
      }
    });

    const qrDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

    return {
      status: 'success',
      text,
      moduleShape,
      color,
      qrDataUrl
    };
  }
}
