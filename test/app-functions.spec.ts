import '@angular/compiler';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect, beforeEach } from 'vitest';
import { App } from '../src/app/app';
import { CATALOG_ITEMS } from '../src/app/core/models/catalog.model';

describe('App & Catalog Functions', () => {
  let app: App;

  beforeEach(() => {
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
    app = new App();
  });

  it('contains only tools and zero games in CATALOG_ITEMS', () => {
    const nonTools = CATALOG_ITEMS.filter(item => (item.category as string) !== 'tools');
    expect(nonTools).toHaveLength(0);
    expect(CATALOG_ITEMS.length).toBeGreaterThanOrEqual(100);
  });

  it('has unique IDs and valid metadata for every catalog tool', () => {
    const ids = new Set<string>();
    for (const item of CATALOG_ITEMS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.tags.length).toBeGreaterThan(0);
    }
  });

  it('wires every catalog tool ID in app.html @switch', () => {
    const html = readFileSync(resolve(process.cwd(), 'src/app/app.html'), 'utf-8');
    for (const item of CATALOG_ITEMS) {
      expect(html).toContain(`@case ('${item.id}')`);
    }
  });

  it('defaults to tools category with no active item', () => {
    expect(app.activeCategory()).toBe('tools');
    expect(app.selectedItem()).toBeNull();
    expect(app.filteredItems().length).toBe(CATALOG_ITEMS.length);
  });

  it('filters items by substring, multi-token, and synonyms', () => {
    app.searchQuery.set('Base64');
    expect(app.filteredItems().some(i => i.id === 'base64')).toBe(true);

    app.searchQuery.set('json tree');
    expect(app.filteredItems().some(i => i.id === 'json-formatter')).toBe(true);

    app.searchQuery.set('pdf size');
    expect(app.filteredItems().length).toBeGreaterThan(0);

    app.searchQuery.set('zzzz_nonexistent_tool_xyz');
    expect(app.filteredItems()).toHaveLength(0);
  });

  it('opens and closes a tool item and resets on selectCategory', () => {
    const target = CATALOG_ITEMS[0];
    app.openItem(target);
    expect(app.selectedItem()).toEqual(target);

    app.closeActiveItem();
    expect(app.selectedItem()).toBeNull();

    app.openItem(target);
    app.selectCategory('tools');
    expect(app.selectedItem()).toBeNull();
  });

  it('syncs selectedItem with URL and browser back (popstate) between tools and menu', () => {
    const first = CATALOG_ITEMS[0];
    const second = CATALOG_ITEMS[1];

    app.openItem(first);
    expect(window.location.pathname).toBe(`/tools/${first.id}`);
    expect(document.title).toContain(first.name);

    app.openItem(second);
    expect(window.location.pathname).toBe(`/tools/${second.id}`);

    // Simulate browser Back to first tool
    window.history.replaceState({}, '', `/tools/${first.id}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    expect(app.selectedItem()?.id).toBe(first.id);

    // Simulate browser Back to menu page
    window.history.replaceState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    expect(app.selectedItem()).toBeNull();
    expect(document.title).toBe('Minimi — 100+ Free Online Developer, PDF, Image & Utility Tools');
  });

  it('toggles favorites without propagating click event', () => {
    let stopped = false;
    const evt = {
      stopPropagation: () => {
        stopped = true;
      }
    } as unknown as Event;

    const initialFav = app.isFav('base64');
    app.toggleFavorite('base64', evt);
    expect(stopped).toBe(true);
    expect(app.isFav('base64')).toBe(!initialFav);

    app.toggleFavorite('base64', evt);
    expect(app.isFav('base64')).toBe(initialFav);
  });

  it('manages premium modal, key validation, and trial activation purely client-side', async () => {
    app.openPremiumModal();
    expect(app.showPremiumModal()).toBe(true);

    app.licenseKeyInput.set('');
    await app.validateKey();
    expect(app.isPremiumActive()).toBe(false);
    expect(app.premiumStatus()).toContain('Please enter a valid key');

    app.licenseKeyInput.set('BAD-KEY');
    await app.validateKey();
    expect(app.isPremiumActive()).toBe(false);
    expect(app.premiumStatus()).toContain('❌');

    app.licenseKeyInput.set('MINIMI-PREMIUM-PRO-2026');
    await app.validateKey();
    expect(app.isPremiumActive()).toBe(true);
    expect(app.premiumStatus()).toContain('✅');

    app.isPremiumActive.set(false);
    await app.requestTrial();
    expect(app.isPremiumActive()).toBe(true);
    expect(app.licenseKeyInput()).toBe('MINIMI-TRIAL-888');
    expect(app.premiumStatus()).toContain('🎉');

    app.closePremiumModal();
    expect(app.showPremiumModal()).toBe(false);
  });
});
