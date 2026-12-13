import '@angular/compiler';
import { describe, it, expect } from 'vitest';
import { JsonFormatterComponent } from '../src/app/features/tools/json-formatter/json-formatter.component';
import { Base64Component } from '../src/app/features/tools/base64/base64.component';
import { PassGenComponent } from '../src/app/features/tools/pass-gen/pass-gen.component';
import { HashGenComponent } from '../src/app/features/tools/hash-gen/hash-gen.component';
import { RegexTesterComponent } from '../src/app/features/tools/regex-tester/regex-tester.component';
import { CaseConverterComponent } from '../src/app/features/tools/text-tools/case-converter.component';
import { UrlEncoderComponent } from '../src/app/features/tools/text-tools/url-encoder.component';
import { NumberBaseComponent } from '../src/app/features/tools/math-tools/number-base.component';
import { UuidGenComponent } from '../src/app/features/tools/security-tools/uuid-gen.component';
import { PdfToolsComponent } from '../src/app/features/tools/pdf-tools/pdf-tools.component';

describe('Frontend Tool Functions Suite', () => {
  describe('JsonFormatterComponent', () => {
    it('formats, minifies, handles errors, and clears JSON', () => {
      const comp = new JsonFormatterComponent();
      comp.rawInput = '{"a":1,"b":[2,3]}';
      comp.formatJSON();
      expect(comp.errorMsg).toBe('');
      expect(comp.formattedOutput).toContain('\n  "a": 1');

      comp.minifyJSON();
      expect(comp.formattedOutput).toBe('{"a":1,"b":[2,3]}');

      comp.rawInput = '{invalid json';
      comp.formatJSON();
      expect(comp.errorMsg.length).toBeGreaterThan(0);

      comp.clearAll();
      expect(comp.rawInput).toBe('');
      expect(comp.formattedOutput).toBe('');
      expect(comp.errorMsg).toBe('');
    });
  });

  describe('Base64Component', () => {
    it('encodes plain text to Base64 and decodes back', () => {
      const comp = new Base64Component();
      comp.plainText = 'Minimi Tools 2026';
      comp.encode();
      expect(comp.base64Text).toBe('TWluaW1pIFRvb2xzIDIwMjY=');

      comp.plainText = '';
      comp.decode();
      expect(comp.plainText).toBe('Minimi Tools 2026');
    });
  });

  describe('PassGenComponent', () => {
    it('generates passwords of requested length and calculates entropy', () => {
      const comp = new PassGenComponent();
      comp.length = 24;
      comp.generate();
      expect(comp.password.length).toBe(24);
      expect(comp.entropyBits).toBeGreaterThan(0);
      expect(comp.poolSize).toBeGreaterThan(0);
    });
  });

  describe('HashGenComponent', () => {
    it('computes SHA-256 and SHA-512 hashes via Web Crypto', async () => {
      const comp = new HashGenComponent();
      comp.inputText = 'minimi';
      await comp.computeHashes();
      expect(comp.sha256).toHaveLength(64);
      expect(comp.sha512).toHaveLength(128);
    });
  });

  describe('RegexTesterComponent', () => {
    it('evaluates regex matches and applies presets', () => {
      const comp = new RegexTesterComponent();
      expect(comp.error).toBeNull();
      expect(comp.matches.length).toBeGreaterThan(0);

      const ipv4Preset = comp.presets.find(p => p.name === 'IPv4 Address')!;
      comp.applyPreset(ipv4Preset);
      expect(comp.matches.length).toBe(2);
    });
  });

  describe('CaseConverterComponent', () => {
    it('converts strings to camel, Pascal, snake, kebab, upper, and lower cases', () => {
      const comp = new CaseConverterComponent();
      comp.onTextChange('hello world test');
      const map = Object.fromEntries(comp.cases().map(c => [c.label, c.val]));
      expect(map['camelCase']).toBe('helloWorldTest');
      expect(map['PascalCase']).toBe('HelloWorldTest');
      expect(map['snake_case']).toBe('hello_world_test');
      expect(map['kebab-case']).toBe('hello-world-test');
      expect(map['UPPERCASE']).toBe('HELLO WORLD TEST');
      expect(map['lowercase']).toBe('hello world test');
    });
  });

  describe('UrlEncoderComponent', () => {
    it('encodes and decodes URL components', () => {
      const comp = new UrlEncoderComponent();
      comp.inputText.set('hello world & more=1');
      comp.encodeUrl();
      expect(comp.outputText()).toBe('hello%20world%20%26%20more%3D1');

      comp.inputText.set(comp.outputText());
      comp.decodeUrl();
      expect(comp.outputText()).toBe('hello world & more=1');
    });
  });

  describe('NumberBaseComponent', () => {
    it('converts between decimal, hex, binary, and octal', () => {
      const comp = new NumberBaseComponent();
      comp.onDecChange('42');
      expect(comp.hexValue()).toBe('2A');
      expect(comp.binValue()).toBe('101010');
      expect(comp.octValue()).toBe('52');

      comp.onHexChange('FF');
      expect(comp.decValue()).toBe('255');
    });
  });

  describe('UuidGenComponent', () => {
    it('generates UUID v4, ULID, and NanoID lists', () => {
      const comp = new UuidGenComponent();
      comp.onCountChange(5);
      comp.onTypeChange('uuid');
      expect(comp.generatedList()).toHaveLength(5);
      expect(comp.generatedList()[0]).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      );

      comp.onTypeChange('nanoid');
      expect(comp.generatedList()).toHaveLength(5);
      expect(comp.generatedList()[0]).toHaveLength(21);

      comp.onTypeChange('ulid');
      expect(comp.generatedList()).toHaveLength(5);
      expect(comp.generatedList()[0].length).toBeGreaterThanOrEqual(10);
    });
  });

  describe('PdfToolsComponent', () => {
    it('formats byte sizes and initializes tools list', () => {
      const comp = new PdfToolsComponent();
      expect(comp.formatSize(512)).toBe('512 B');
      expect(comp.formatSize(1024)).toBe('1.0 KB');
      expect(comp.filteredTools().length).toBeGreaterThan(0);
    });
  });
});
