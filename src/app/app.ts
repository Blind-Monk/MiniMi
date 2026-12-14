import { Component, OnDestroy, Optional, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CATALOG_ITEMS, CatalogItem, ItemCategory } from './core/models/catalog.model';
import { FrontendApiService } from './core/services/frontend-api.service';
import { AdsenseUnitComponent } from './shared/ads/adsense-unit.component';
import { ApiServiceTopAdComponent } from './shared/ads/api-service-top-ad.component';
import { BlindmonkPromoComponent } from './shared/ads/blindmonk-promo.component';
import { HiringServicesAdComponent } from './shared/ads/hiring-services-ad.component';

// Import Developer & Security Tools
import { CodeCompilerComponent } from './features/tools/code-compiler/code-compiler.component';
import { JsonFormatterComponent } from './features/tools/json-formatter/json-formatter.component';
import { Base64Component } from './features/tools/base64/base64.component';
import { QrGenComponent } from './features/tools/qr-gen/qr-gen.component';
import { HashGenComponent } from './features/tools/hash-gen/hash-gen.component';
import { PassGenComponent } from './features/tools/pass-gen/pass-gen.component';
import { RegexTesterComponent } from './features/tools/regex-tester/regex-tester.component';
import { PdfToolsComponent } from './features/tools/pdf-tools/pdf-tools.component';
import { InvoiceGeneratorComponent } from './features/tools/invoice-generator/invoice-generator.component';

// Import 100 Expanded Tools
import { ImageCompressorComponent } from './features/tools/image-tools/image-compressor.component';
import { ImageConverterComponent } from './features/tools/image-tools/image-converter.component';
import { ImageResizerComponent } from './features/tools/image-tools/image-resizer.component';
import { ImageCropperComponent } from './features/tools/image-tools/image-cropper.component';
import { ImageBlenderComponent } from './features/tools/image-tools/image-blender.component';
import { SvgConverterComponent } from './features/tools/image-tools/svg-converter.component';
import { FaviconGenComponent } from './features/tools/image-tools/favicon-gen.component';
import { PaletteExtractorComponent } from './features/tools/image-tools/palette-extractor.component';
import { BgRemoverComponent } from './features/tools/image-tools/bg-remover.component';
import { WatermarkAdderComponent } from './features/tools/image-tools/watermark-adder.component';
import { GifMakerComponent } from './features/tools/image-tools/gif-maker.component';
import { ExifViewerComponent } from './features/tools/image-tools/exif-viewer.component';
import { AsciiArtComponent } from './features/tools/image-tools/ascii-art.component';
import { PixelArtComponent } from './features/tools/image-tools/pixel-art.component';
import { ImageBlurComponent } from './features/tools/image-tools/image-blur.component';
import { VideoCompressorComponent } from './features/tools/media-tools/video-compressor.component';
import { VideoConverterComponent } from './features/tools/media-tools/video-converter.component';
import { VideoToGifComponent } from './features/tools/media-tools/video-to-gif.component';
import { VideoTrimmerComponent } from './features/tools/media-tools/video-trimmer.component';
import { AudioCompressorComponent } from './features/tools/media-tools/audio-compressor.component';
import { AudioConverterComponent } from './features/tools/media-tools/audio-converter.component';
import { AudioCutterComponent } from './features/tools/media-tools/audio-cutter.component';
import { PitchSpeedChangerComponent } from './features/tools/media-tools/pitch-speed-changer.component';
import { ToneGeneratorComponent } from './features/tools/media-tools/tone-generator.component';
import { InstrumentTunerComponent } from './features/tools/media-tools/instrument-tuner.component';
import { MetronomeComponent } from './features/tools/media-tools/metronome.component';
import { AudioBoosterComponent } from './features/tools/media-tools/audio-booster.component';
import { VideoFrameExtractorComponent } from './features/tools/media-tools/video-frame-extractor.component';
import { SqlFormatterComponent } from './features/tools/code-tools/sql-formatter.component';
import { HtmlFormatterComponent } from './features/tools/code-tools/html-formatter.component';
import { CssFormatterComponent } from './features/tools/code-tools/css-formatter.component';
import { JsMinifierComponent } from './features/tools/code-tools/js-minifier.component';
import { XmlViewerComponent } from './features/tools/code-tools/xml-viewer.component';
import { YamlJsonComponent } from './features/tools/code-tools/yaml-json.component';
import { JsonCsvComponent } from './features/tools/code-tools/json-csv.component';
import { JsonTypesComponent } from './features/tools/code-tools/json-types.component';
import { MarkdownEditorComponent } from './features/tools/code-tools/markdown-editor.component';
import { LatexEditorComponent } from './features/tools/code-tools/latex-editor.component';
import { CurlConverterComponent } from './features/tools/code-tools/curl-converter.component';
import { GraphqlValidatorComponent } from './features/tools/code-tools/graphql-validator.component';
import { TomlJsonComponent } from './features/tools/code-tools/toml-json.component';
import { PlistJsonComponent } from './features/tools/code-tools/plist-json.component';
import { SqlSchemaVisualizerComponent } from './features/tools/code-tools/sql-schema-visualizer.component';
import { TextDiffComponent } from './features/tools/text-tools/text-diff.component';
import { CaseConverterComponent } from './features/tools/text-tools/case-converter.component';
import { LineSortDedupeComponent } from './features/tools/text-tools/line-sort-dedupe.component';
import { TextInspectorComponent } from './features/tools/text-tools/text-inspector.component';
import { HtmlEntityComponent } from './features/tools/text-tools/html-entity.component';
import { UrlEncoderComponent } from './features/tools/text-tools/url-encoder.component';
import { BackslashEscapeComponent } from './features/tools/text-tools/backslash-escape.component';
import { LoremIpsumComponent } from './features/tools/text-tools/lorem-ipsum.component';
import { FindReplaceRegexComponent } from './features/tools/text-tools/find-replace-regex.component';
import { SlugifyComponent } from './features/tools/text-tools/slugify.component';
import { TextReverseComponent } from './features/tools/text-tools/text-reverse.component';
import { CsvMarkdownTableComponent } from './features/tools/text-tools/csv-markdown-table.component';
import { JwtDebuggerComponent } from './features/tools/security-tools/jwt-debugger.component';
import { Base3258Component } from './features/tools/security-tools/base32-58.component';
import { HexAsciiComponent } from './features/tools/security-tools/hex-ascii.component';
import { BinaryTranslatorComponent } from './features/tools/security-tools/binary-translator.component';
import { MorseCodeComponent } from './features/tools/security-tools/morse-code.component';
import { RsaGenComponent } from './features/tools/security-tools/rsa-gen.component';
import { X509DecoderComponent } from './features/tools/security-tools/x509-decoder.component';
import { HmacGenComponent } from './features/tools/security-tools/hmac-gen.component';
import { UuidGenComponent } from './features/tools/security-tools/uuid-gen.component';
import { BcryptComponent } from './features/tools/security-tools/bcrypt.component';
import { EpochConverterComponent } from './features/tools/math-tools/epoch-converter.component';
import { TimezonePlannerComponent } from './features/tools/math-tools/timezone-planner.component';
import { CronParserComponent } from './features/tools/math-tools/cron-parser.component';
import { TimerStopwatchComponent } from './features/tools/math-tools/timer-stopwatch.component';
import { PercentageCalcComponent } from './features/tools/math-tools/percentage-calc.component';
import { NumberBaseComponent } from './features/tools/math-tools/number-base.component';
import { UnitConverterComponent } from './features/tools/math-tools/unit-converter.component';
import { SubnetCalcComponent } from './features/tools/math-tools/subnet-calc.component';
import { AspectRatioCalcComponent } from './features/tools/math-tools/aspect-ratio-calc.component';
import { ColorConverterComponent } from './features/tools/math-tools/color-converter.component';
import { PdfMergeSplitComponent } from './features/tools/doc-tools/pdf-merge-split.component';
import { PdfRotateComponent } from './features/tools/doc-tools/pdf-rotate.component';
import { PdfImagesComponent } from './features/tools/doc-tools/pdf-images.component';
import { PdfWatermarkComponent } from './features/tools/doc-tools/pdf-watermark.component';
import { PdfRedactComponent } from './features/tools/doc-tools/pdf-redact.component';
import { MarkdownPdfComponent } from './features/tools/doc-tools/markdown-pdf.component';
import { SpreadsheetViewerComponent } from './features/tools/doc-tools/spreadsheet-viewer.component';
import { ResumeParserComponent } from './features/tools/doc-tools/resume-parser.component';
import { ResumeBuilderComponent } from './features/tools/doc-tools/resume-builder.component';
import { CssGradientComponent } from './features/tools/design-tools/css-gradient.component';
import { CssShadowComponent } from './features/tools/design-tools/css-shadow.component';
import { BorderRadiusComponent } from './features/tools/design-tools/border-radius.component';
import { GlassNeumorphismComponent } from './features/tools/design-tools/glass-neumorphism.component';
import { SvgBlobComponent } from './features/tools/design-tools/svg-blob.component';
import { CubicBezierComponent } from './features/tools/design-tools/cubic-bezier.component';
import { WcagContrastComponent } from './features/tools/design-tools/wcag-contrast.component';
import { FlexboxGridComponent } from './features/tools/design-tools/flexbox-grid.component';
import { WhatIsMyIpComponent } from './features/tools/network-tools/what-is-my-ip.component';
import { DnsLookupComponent } from './features/tools/network-tools/dns-lookup.component';
import { UrlParserComponent } from './features/tools/network-tools/url-parser.component';
import { HttpStatusGuideComponent } from './features/tools/network-tools/http-status-guide.component';
import { UserAgentParserComponent } from './features/tools/network-tools/user-agent-parser.component';
import { RobotsSitemapComponent } from './features/tools/network-tools/robots-sitemap.component';
import { OpenGraphInspectorComponent } from './features/tools/network-tools/open-graph-inspector.component';
import { MetaTagsGenComponent } from './features/tools/network-tools/meta-tags-gen.component';
import { CpsReactionTestComponent } from './features/tools/productivity-tools/cps-reaction-test.component';
import { KanbanBoardComponent } from './features/tools/productivity-tools/kanban-board.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AdsenseUnitComponent,
    ApiServiceTopAdComponent,
    BlindmonkPromoComponent,
    HiringServicesAdComponent,
    JsonFormatterComponent,
    Base64Component,
    QrGenComponent,
    HashGenComponent,
    PassGenComponent,
    RegexTesterComponent,
    PdfToolsComponent,
    InvoiceGeneratorComponent,
    ImageCompressorComponent,
    ImageConverterComponent,
    ImageResizerComponent,
    ImageCropperComponent,
    ImageBlenderComponent,
    SvgConverterComponent,
    FaviconGenComponent,
    PaletteExtractorComponent,
    BgRemoverComponent,
    WatermarkAdderComponent,
    GifMakerComponent,
    ExifViewerComponent,
    AsciiArtComponent,
    PixelArtComponent,
    ImageBlurComponent,
    VideoCompressorComponent,
    VideoConverterComponent,
    VideoToGifComponent,
    VideoTrimmerComponent,
    AudioCompressorComponent,
    AudioConverterComponent,
    AudioCutterComponent,
    PitchSpeedChangerComponent,
    ToneGeneratorComponent,
    InstrumentTunerComponent,
    MetronomeComponent,
    AudioBoosterComponent,
    VideoFrameExtractorComponent,
    SqlFormatterComponent,
    HtmlFormatterComponent,
    CssFormatterComponent,
    JsMinifierComponent,
    XmlViewerComponent,
    YamlJsonComponent,
    JsonCsvComponent,
    JsonTypesComponent,
    MarkdownEditorComponent,
    LatexEditorComponent,
    CurlConverterComponent,
    GraphqlValidatorComponent,
    TomlJsonComponent,
    PlistJsonComponent,
    SqlSchemaVisualizerComponent,
    TextDiffComponent,
    CaseConverterComponent,
    LineSortDedupeComponent,
    TextInspectorComponent,
    HtmlEntityComponent,
    UrlEncoderComponent,
    BackslashEscapeComponent,
    LoremIpsumComponent,
    FindReplaceRegexComponent,
    SlugifyComponent,
    TextReverseComponent,
    CsvMarkdownTableComponent,
    JwtDebuggerComponent,
    Base3258Component,
    HexAsciiComponent,
    BinaryTranslatorComponent,
    MorseCodeComponent,
    RsaGenComponent,
    X509DecoderComponent,
    HmacGenComponent,
    UuidGenComponent,
    BcryptComponent,
    EpochConverterComponent,
    TimezonePlannerComponent,
    CronParserComponent,
    TimerStopwatchComponent,
    PercentageCalcComponent,
    NumberBaseComponent,
    UnitConverterComponent,
    SubnetCalcComponent,
    AspectRatioCalcComponent,
    ColorConverterComponent,
    PdfMergeSplitComponent,
    PdfRotateComponent,
    PdfImagesComponent,
    PdfWatermarkComponent,
    PdfRedactComponent,
    MarkdownPdfComponent,
    SpreadsheetViewerComponent,
    ResumeParserComponent,
    ResumeBuilderComponent,
    CssGradientComponent,
    CssShadowComponent,
    BorderRadiusComponent,
    GlassNeumorphismComponent,
    SvgBlobComponent,
    CubicBezierComponent,
    WcagContrastComponent,
    FlexboxGridComponent,
    WhatIsMyIpComponent,
    DnsLookupComponent,
    UrlParserComponent,
    HttpStatusGuideComponent,
    UserAgentParserComponent,
    RobotsSitemapComponent,
    OpenGraphInspectorComponent,
    MetaTagsGenComponent,
    CpsReactionTestComponent,
    KanbanBoardComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  private frontendApi = new FrontendApiService();
  private routerSub?: Subscription;
  private popstateHandler = () => this.syncFromUrl();

  activeCategory = signal<ItemCategory>('tools');
  searchQuery = signal<string>('');
  selectedItem = signal<CatalogItem | null>(null);
  favorites = signal<string[]>(['json-formatter', 'pdf-tools', 'qr-gen']);

  // Premium Access Modal State
  showPremiumModal = signal<boolean>(false);
  licenseKeyInput = signal<string>('');
  premiumStatus = signal<string>('');
  isPremiumActive = signal<boolean>(false);

  constructor(@Optional() private router?: Router) {
    const saved = this.frontendApi.getSavedPremiumState();
    if (saved?.active) {
      this.isPremiumActive.set(true);
      this.licenseKeyInput.set(saved.key);
      this.premiumStatus.set(`✅ Premium Active! Tier: ${saved.tier}.`);
    }

    this.syncFromUrl();

    if (this.router) {
      this.routerSub = this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
          this.syncFromUrl(event.urlAfterRedirects);
        }
      });
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('popstate', this.popstateHandler);
    }
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    if (typeof window !== 'undefined') {
      window.removeEventListener('popstate', this.popstateHandler);
    }
  }

  syncFromUrl(urlPath?: string): void {
    const path =
      urlPath ??
      (typeof window !== 'undefined' ? window.location.pathname : '/');
    const match = path.match(/\/tools\/([^/?#]+)/);
    if (match) {
      const id = decodeURIComponent(match[1]);
      const found = this.allItems.find(item => item.id === id) ?? null;
      this.selectedItem.set(found);
      this.updateSeoMetadata(found);
    } else {
      this.selectedItem.set(null);
      this.updateSeoMetadata(null);
    }
  }

  private updateSeoMetadata(item: CatalogItem | null): void {
    if (typeof document === 'undefined') return;

    const title = item
      ? `${item.name} — Free Online Tool | Minimi`
      : 'Minimi — 100+ Free Online Developer, PDF, Image & Utility Tools';
    const description = item
      ? item.description
      : '100+ free, fast, 100% client-side online tools: PDF Swiss Army Knife, JSON formatter, image compressor, audio/video tools, regex tester, password & hash generators, CSS generators, and more.';
    const url = item
      ? `https://minime.blindmonk.in/tools/${item.id}`
      : 'https://minime.blindmonk.in/';

    document.title = title;
    this.setMetaTag('meta[name="description"]', 'content', description);
    this.setMetaTag('meta[property="og:title"]', 'content', title);
    this.setMetaTag('meta[property="og:description"]', 'content', description);
    this.setMetaTag('meta[property="og:url"]', 'content', url);
    this.setMetaTag('meta[name="twitter:title"]', 'content', title);
    this.setMetaTag('meta[name="twitter:description"]', 'content', description);
    this.setMetaTag('link[rel="canonical"]', 'href', url);
  }

  private setMetaTag(selector: string, attr: string, value: string): void {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, value);
    }
  }

  allItems = CATALOG_ITEMS;

  private synonymMap: Record<string, string[]> = {
    'size': ['compress', 'resize', 'dimension', 'reduce', 'shrink', 'quality'],
    'pdf size': ['pdf-tools', 'img-compress', 'pdf-merge-split'],
    'paint': ['pixel-art', 'img-blur', 'draw', 'sketch', 'canvas'],
    'draw': ['pixel-art', 'svg-blob', 'kanban-board'],
    'hash': ['hash-gen', 'bcrypt-hasher', 'hmac-gen', 'sha256', 'crypto'],
    'secret': ['pass-gen', 'base64', 'jwt-debugger', 'rsa-gen', 'bcrypt-hasher'],
    'encrypt': ['base64', 'jwt-debugger', 'rsa-gen', 'hmac-gen', 'bcrypt-hasher'],
    'photo': ['img-compress', 'img-convert', 'img-resize', 'img-crop', 'exif-viewer', 'bg-remove'],
    'sound': ['audio-compress', 'audio-convert', 'audio-cut', 'pitch-speed', 'tone-gen', 'instrument-tuner', 'metronome', 'volume-booster'],
    'music': ['audio-cut', 'pitch-speed', 'tone-gen', 'instrument-tuner', 'metronome'],
    'tune': ['instrument-tuner', 'metronome', 'pitch-speed'],
    'clock': ['epoch-converter', 'timezone-planner', 'timer-stopwatch', 'cron-parser'],
    'code': ['sql-format', 'html-format', 'css-format', 'js-minifier', 'xml-viewer', 'json-types', 'curl-converter', 'latex-editor'],
    'beautify': ['sql-format', 'html-format', 'css-format', 'js-minifier', 'xml-viewer', 'json-formatter'],
    'minify': ['sql-format', 'html-format', 'css-format', 'js-minifier', 'json-formatter'],
    'web': ['what-is-my-ip', 'dns-lookup', 'url-parser', 'http-status-guide', 'user-agent-parser', 'robots-sitemap-validator', 'open-graph-inspector', 'meta-tags-gen'],
    'ip': ['what-is-my-ip', 'subnet-calc', 'dns-lookup'],
    'math': ['percentage-calc', 'number-base', 'unit-converter', 'subnet-calc', 'aspect-ratio-calc'],
    'css': ['css-gradient', 'css-shadow', 'border-radius', 'glass-neumorphism', 'cubic-bezier', 'wcag-contrast', 'flexbox-grid'],
    'style': ['css-gradient', 'css-shadow', 'border-radius', 'glass-neumorphism', 'flexbox-grid']
  };

  filteredItems = computed(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().toLowerCase().trim();

    return this.allItems.filter(item => {
      if (item.category !== category) return false;
      if (!query) return true;

      const itemText = `${item.id} ${item.name} ${item.subcategory} ${item.description} ${item.tags.join(' ')}`.toLowerCase();

      // 1. Direct substring match
      if (itemText.includes(query)) return true;

      // 2. Tokenized match (all query tokens found in itemText)
      const queryTokens = query.split(/\s+/).filter(Boolean);
      const allTokensMatch = queryTokens.every(token => itemText.includes(token));
      if (allTokensMatch) return true;

      // 3. Synonym / Related term match
      for (const [key, synonyms] of Object.entries(this.synonymMap)) {
        if (query.includes(key) || key.includes(query)) {
          if (synonyms.some(syn => item.id === syn || itemText.includes(syn))) {
            return true;
          }
        }
      }

      return false;
    });
  });

  selectCategory(cat: ItemCategory) {
    this.activeCategory.set(cat);
    this.closeActiveItem();
  }

  openItem(item: CatalogItem, event?: Event) {
    event?.preventDefault();
    this.selectedItem.set(item);
    this.updateSeoMetadata(item);
    if (this.router) {
      this.router.navigate(['/tools', item.id]);
    } else if (typeof window !== 'undefined' && window.history?.pushState) {
      window.history.pushState({ toolId: item.id }, '', `/tools/${encodeURIComponent(item.id)}`);
    }
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
  }

  closeActiveItem(event?: Event) {
    event?.preventDefault();
    this.selectedItem.set(null);
    this.updateSeoMetadata(null);
    if (this.router) {
      this.router.navigate(['/']);
    } else if (typeof window !== 'undefined' && window.history?.pushState) {
      window.history.pushState({}, '', '/');
    }
  }

  toggleFavorite(id: string, event: Event) {
    event.stopPropagation();
    const favs = this.favorites();
    if (favs.includes(id)) {
      this.favorites.set(favs.filter(f => f !== id));
    } else {
      this.favorites.set([...favs, id]);
    }
  }

  isFav(id: string): boolean {
    return this.favorites().includes(id);
  }

  openPremiumModal() {
    this.showPremiumModal.set(true);
  }

  closePremiumModal() {
    this.showPremiumModal.set(false);
  }

  async validateKey() {
    const key = this.licenseKeyInput().trim();
    if (!key) {
      this.premiumStatus.set('Please enter a valid key or request a trial.');
      return;
    }

    const data = this.frontendApi.accessPremium({ licenseKey: key });
    if (data.active) {
      this.isPremiumActive.set(true);
      this.premiumStatus.set(`✅ Premium Active! Tier: ${data.tier}. Quota: ${data.quotaRemaining} ops/min.`);
    } else {
      this.isPremiumActive.set(false);
      this.premiumStatus.set(`❌ ${data.message || 'Invalid key.'}`);
    }
  }

  async requestTrial() {
    const data = this.frontendApi.accessPremium({ requestTrial: true });
    this.licenseKeyInput.set(data.trialKey || 'MINIMI-TRIAL-888');
    this.isPremiumActive.set(true);
    this.premiumStatus.set(`🎉 Trial Activated! Key: ${data.trialKey || 'MINIMI-TRIAL-888'}. Tier: ${data.tier || 'Pro Trial'}.`);
  }
}
