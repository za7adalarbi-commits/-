import { useMemo, useState } from 'react';
import { BookOpen, FileText, Layers, Search } from 'lucide-react';
import {
  CHAPTERS,
  COVER_DATA,
  EXECUTIVE_SUMMARY_POINTS,
  PLATFORM_MODULES,
  PROBLEM_DIMENSIONS,
  STAKEHOLDERS,
} from '../data/blueprintCore';
import {
  BUSINESS_MODEL_CANVAS,
  DIGITAL_PROPERTY_FILE_COMPONENTS,
  REVENUE_STREAMS,
  USER_JOURNEYS,
} from '../data/blueprintBusiness';
import {
  COMPETITORS,
  FEASIBILITY_FRAMEWORK,
  GOVERNMENT_ENTITIES,
  MARKET_FACTS,
  MARKET_SEGMENTS_ANALYSIS,
  OPEN_DECISIONS,
  RISKS,
  ROADMAP_STAGES,
  SOURCES,
} from '../data/blueprintMarket';
import type { CompetitorEntry, PhaseHorizon } from '../data/types';
import {
  epistemicLabel,
  filterChapters,
  filterCompetitors,
  horizonLabel,
} from '../utils/blueprintLogic';
import {
  DigitalPropertyFileDiagram,
  EcosystemRelationshipDiagram,
  RevenueSeparationDiagram,
} from './Diagrams';
import { BlueprintCover } from './BlueprintCover';

interface BlueprintDocumentProps {
  onOpenAnalyzer: () => void;
  onOpenDiagrams: () => void;
}

const COMPETITOR_FILTERS: { id: CompetitorEntry['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'جميع الفئات' },
  { id: 'portals', label: 'منصات الإعلانات' },
  { id: 'hybrid', label: 'وساطة هجينة' },
  { id: 'developer-saas', label: 'حلول المطورين' },
  { id: 'crm', label: 'أنظمة CRM' },
  { id: 'management-fractional', label: 'ملكية جزئية' },
  { id: 'marketing-agencies', label: 'التسويق والإعلام' },
  { id: 'gov-digital', label: 'حلول حكومية' },
];

export function BlueprintDocument({ onOpenAnalyzer, onOpenDiagrams }: BlueprintDocumentProps) {
  const [tocSearch, setTocSearch] = useState('');
  const [moduleHorizon, setModuleHorizon] = useState<PhaseHorizon | 'all'>('all');
  const [competitorFilter, setCompetitorFilter] = useState<CompetitorEntry['category'] | 'all'>('all');
  const [archiveImgError, setArchiveImgError] = useState(false);
  const [courtyardImgError, setCourtyardImgError] = useState(false);

  const visibleToc = useMemo(
    () => filterChapters(CHAPTERS, 'all', tocSearch),
    [tocSearch]
  );

  const filteredModules = useMemo(
    () =>
      moduleHorizon === 'all'
        ? PLATFORM_MODULES
        : PLATFORM_MODULES.filter((m) => m.horizon === moduleHorizon),
    [moduleHorizon]
  );

  const filteredCompetitors = useMemo(
    () => filterCompetitors(COMPETITORS, competitorFilter),
    [competitorFilter]
  );

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-paper">
      <BlueprintCover
        onStartReading={() => scrollToChapter('ch-executive')}
        onOpenAnalyzer={onOpenAnalyzer}
      />

      {/* Printed Table of Contents (appears on page 2 of PDF) */}
      <section className="print-only print-page-break max-w-[1380px] mx-auto px-5 md:px-10 py-10">
        <p className="text-xs text-bronze font-semibold mb-2">فهرس المحتويات</p>
        <h2 className="font-serif text-3xl font-bold text-ink pb-4 border-b border-rule mb-6">
          هيكل الوثيقة التأسيسية (19 قسماً رئيسياً)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
          {CHAPTERS.map((ch) => (
            <div
              key={ch.id}
              className="flex items-baseline justify-between gap-4 border-b border-rule/60 pb-2 text-sm"
            >
              <div>
                <span className="font-mono text-xs text-lapis ml-2 tabular-nums">{ch.number}.</span>
                <span className="font-semibold text-ink">{ch.titleAr}</span>
              </div>
              <span className="text-xs text-ink-subtle shrink-0">{horizonLabel(ch.horizon)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Main asymmetric reading layout: Sticky RTL TOC + long-form chapters */}
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Sticky Table of Contents sidebar */}
        <aside className="no-print lg:col-span-3 lg:sticky lg:top-24 border-b lg:border-b-0 lg:border-l border-rule pb-8 lg:pb-0 lg:pl-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-serif text-lg font-bold text-ink">فهرس الوثيقة</h2>
            <span className="text-xs text-ink-subtle tabular-nums">{CHAPTERS.length} فصلاً</span>
          </div>

          <label className="relative block mb-4">
            <span className="sr-only">بحث في فصول الوثيقة</span>
            <Search
              className="w-3.5 h-3.5 text-ink-subtle absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={tocSearch}
              onChange={(e) => setTocSearch(e.target.value)}
              placeholder="ابحث في الفصول..."
              className="w-full bg-surface border border-rule pr-9 pl-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus-visible:outline-2 focus-visible:outline-lapis"
            />
          </label>

          <nav aria-label="فهرس الفصول" className="max-h-[58vh] overflow-y-auto space-y-1 pl-1">
            {visibleToc.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(ch.id)}
                className="w-full text-right flex items-baseline gap-2.5 py-1.5 px-2 text-xs hover:bg-paper-soft transition-colors cursor-pointer group"
              >
                <span className="font-mono text-[11px] text-bronze tabular-nums shrink-0">
                  {ch.number}
                </span>
                <span className="text-ink-muted group-hover:text-lapis leading-snug">
                  {ch.titleAr}
                </span>
              </button>
            ))}
            {visibleToc.length === 0 && (
              <p className="text-xs text-ink-subtle py-4 text-center">
                لا توجد فصول مطابقة لعبارة البحث.
              </p>
            )}
          </nav>

          <div className="mt-6 pt-5 border-t border-rule space-y-2 text-xs text-ink-muted">
            <p className="font-semibold text-ink">مفاتيح القراءة المنهجية</p>
            <p>· حقيقة موثقة: معلومة مستندة لمصدر أو قانون مؤرخ.</p>
            <p>· افتراض: يحتاج تحققاً ميدانياً أو قانونياً قبل التنفيذ.</p>
            <p>· اقتراح: تصور مبدئي قابل للتعديل في ضوء الدراسة.</p>
          </div>
        </aside>

        {/* Main 18 remaining chapters prose column */}
        <main className="lg:col-span-9 space-y-16 md:space-y-20 min-w-0">
          {/* Chapter 02: Executive Summary */}
          <article id="ch-executive" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">02</span>
                <span aria-hidden="true">·</span>
                <span>Executive Summary</span>
                <span aria-hidden="true">·</span>
                <span>{horizonLabel('foundation')}</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                الملخص التنفيذي
              </h2>
            </header>

            <p className="prose-measure text-base md:text-lg leading-[1.9] text-ink mb-8">
              تقدم هذه الوثيقة الإطار التأسيسي الشامل (Concept &amp; Business Blueprint) لفكرة بناء منصة عقارية مركزية تستهدف جمهورية مصر العربية. صيغ الملف ليكون مرجعاً محايداً وقابلاً للنقاش أمام المستثمرين والشركاء وخبراء السوق والقانونيين، مع التزام منهجي صارم بأن المشروع لا يزال في مرحلة تجميع الفكرة ودراسة السوق، ولم يُحسم بعد قرار التنفيذ أو الاختيار التقني أو التراخيص.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EXECUTIVE_SUMMARY_POINTS.map((item) => (
                <div key={item.label} className="bg-surface border border-rule p-6 print-avoid-break">
                  <p className="text-xs font-semibold text-lapis mb-2">{item.label}</p>
                  <p className="text-sm leading-[1.85] text-ink-muted">{item.text}</p>
                </div>
              ))}
            </div>

            <blockquote className="mt-10 py-6 border-y border-rule text-center max-w-2xl mx-auto">
              <p className="font-serif text-xl md:text-2xl text-ink leading-relaxed">
                «التحدي الحقيقي ليس بناء موقع إعلانات عقارية آخر في مصر، بل تصميم منظومة ثقة وتشغيل قابلة للإطلاق المتدرج دون الارتهان لتكاملات حكومية لم تتوفر بعد.»
              </p>
            </blockquote>
          </article>

          {/* Chapter 03: Concept & Vision */}
          <article id="ch-vision" className="scroll-mt-24 border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">03</span>
                <span aria-hidden="true">·</span>
                <span>Concept &amp; Vision</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                وصف الفكرة والرؤية
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7 space-y-5 text-base leading-[1.9] text-ink-muted prose-measure">
                <p>
                  لا تستهدف الفكرة إنشاء موقع تقليدي للإعلانات العقارية المبوبة (Classifieds Portal)، بل تطرح رؤية طويلة الأجل لمنظومة رقمية مركزية تربط جميع الأطراف الأساسية في القطاع العقاري المصري داخل بيئة تشغيل واحدة منظمة: <strong className="text-ink">العملاء والملاك، شركات البروكر والوساطة وملاك المحافظ، المطورين العقاريين، شركات الدعاية والإعلام والتسويق، والحكومة والجهات الرسمية</strong>.
                </p>
                <p>
                  تقوم الفلسفة التأسيسية على الفصل بين <strong className="text-ink">الأفق القريب</strong> (إطلاق نواة تجارية عالية الموثوقية تبدأ بعرض المشروعات بسعر ابتدائي وتنظيم تدفق الطلبات للمتعاقدين المؤهلين) و<strong className="text-ink">الأفق الاستراتيجي البعيد</strong> (إنشاء ملف عقاري رقمي مستمر وتكامل رسمي مع الجهات المختصة ومجال الاستثمار العقاري عند استيفاء المتطلبات القانونية والاتفاقيات الرسمية).
                </p>
                <p>
                  كما تعيد الوثيقة تعريف دور «البروكر» في السوق المصري: فهو ليس مجرد سمسار يمرر مكالمات، بل كيان تشغيلي قد يمتلك محافظ عقارية، أو يدير أصولاً ومشروعات، أو يشتري أراضي وعقارات لحسابه أو لحساب مستثمرين، ويحتاج لأدوات إدارة ومبيعات وتعاون مؤسسي (B2B).
                </p>
              </div>
              <figure className="md:col-span-5 bg-surface border border-rule p-3 print-avoid-break">
                <div className="aspect-[4/3] bg-paper-soft overflow-hidden relative">
                  {!archiveImgError ? (
                    <img
                      src={COVER_DATA.archiveImage}
                      alt="نموذج معماري مصغر ومخططات تخطيط عمراني على طاولة حجرية"
                      referrerPolicy="no-referrer"
                      onError={() => setArchiveImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-paper-soft">
                      <Layers className="w-10 h-10 text-lapis/60" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 text-xs text-ink-subtle leading-relaxed">
                  التحول من إعلانات مبعثرة إلى بنية عمرانية وتجارية منظمة تفصل بين التسويق والسجلات السيادية.
                </figcaption>
              </figure>
            </div>
          </article>

          {/* Chapter 04: Problem Statement */}
          <article id="ch-problem" className="scroll-mt-24 border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">04</span>
                <span aria-hidden="true">·</span>
                <span>Problem Statement</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                المشكلة التي تحلها المنصة
              </h2>
            </header>

            <div className="overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-ink text-xs font-semibold">
                    <th className="py-3.5 px-4">بُعد المشكلة</th>
                    <th className="py-3.5 px-4">التشخيص في السوق المصري</th>
                    <th className="py-3.5 px-4">الأثر التجاري والمجتمعي</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">طبيعة المعطى</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {PROBLEM_DIMENSIONS.map((row) => (
                    <tr key={row.title} className="align-top">
                      <td className="py-4 px-4 font-semibold text-ink md:w-52">{row.title}</td>
                      <td className="py-4 px-4 text-ink-muted leading-relaxed">{row.detail}</td>
                      <td className="py-4 px-4 text-ink-muted leading-relaxed md:w-64">{row.impact}</td>
                      <td className="py-4 px-4 text-xs whitespace-nowrap text-bronze">
                        {epistemicLabel(row.epistemic)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 05: Stakeholders */}
          <article id="ch-stakeholders" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">05</span>
                <span aria-hidden="true">·</span>
                <span>Stakeholders &amp; Core Functions</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                الأطراف المستفيدة ووظائفها
              </h2>
            </header>

            <div className="space-y-8">
              {STAKEHOLDERS.map((role, idx) => (
                <section
                  key={role.id}
                  className="print-avoid-break bg-surface border border-rule p-6 md:p-7"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-4 border-b border-rule mb-5">
                    <div>
                      <span className="font-mono text-xs text-bronze ml-2 tabular-nums">
                        05.{idx + 1}
                      </span>
                      <h3 className="inline font-serif text-2xl font-bold text-ink">
                        {role.titleAr}
                      </h3>
                    </div>
                    <span className="text-xs text-ink-subtle">{role.titleEn}</span>
                  </div>

                  <p className="text-sm font-medium text-ink mb-2">{role.positioning}</p>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">{role.coreNote}</p>

                  <ul className="space-y-2.5 text-sm">
                    {role.capabilities.map((cap) => (
                      <li
                        key={cap.text}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-rule/40 pb-2 last:border-b-0 last:pb-0"
                      >
                        <span className="text-ink-muted leading-relaxed">· {cap.text}</span>
                        <span className="text-[11px] text-ink-subtle whitespace-nowrap shrink-0">
                          {horizonLabel(cap.horizon)} · {epistemicLabel(cap.status)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {role.tiers && (
                    <div className="mt-6 pt-5 border-t border-rule grid grid-cols-1 md:grid-cols-2 gap-5">
                      {role.tiers.map((tier) => (
                        <div key={tier.name} className="bg-paper border border-rule p-4">
                          <h4 className="text-sm font-semibold text-lapis mb-3">{tier.name}</h4>
                          <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                            {tier.includes.map((inc) => (
                              <li key={inc}>· {inc}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>

          {/* Chapter 06: Platform Modular Architecture (14 sections) */}
          <article id="ch-modules" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                  <span className="font-mono text-bronze tabular-nums">06</span>
                  <span aria-hidden="true">·</span>
                  <span>Modular Architecture</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                  الهيكل التنظيمي للأقسام (14 قسماً)
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="تصفية الأقسام حسب أفق التنفيذ"
                className="no-print inline-flex items-center gap-1 p-1 bg-paper-soft border border-rule"
              >
                {[
                  { id: 'all', label: 'الكل (14)' },
                  { id: 'mvp', label: 'إطلاق أولي' },
                  { id: 'growth', label: 'توسع متوسط' },
                  { id: 'longterm', label: 'رؤية بعيدة' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={moduleHorizon === tab.id}
                    onClick={() => setModuleHorizon(tab.id as PhaseHorizon | 'all')}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      moduleHorizon === tab.id
                        ? 'bg-surface text-lapis font-semibold'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </header>

            <p className="text-sm text-ink-muted leading-relaxed mb-6 prose-measure">
              يُعرض هذا الهيكل لتنظيم التفكير التجاري والفصل بين المسؤوليات فقط، ولا يُعد مواصفة برمجية أو متطلبات تطوير نهائية. تُدرج جميع الأقسام في النسخة المطبوعة كاملةً بصرف النظر عن عامل التصفية التفاعلي.
            </p>

            {/* Screen view respects filter; print view shows all */}
            <div className="no-print overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-4">الرمز</th>
                    <th className="py-3 px-4">القسم</th>
                    <th className="py-3 px-4">الوظيفة والغرض</th>
                    <th className="py-3 px-4">الحد الفاصل والشرط المسبق</th>
                    <th className="py-3 px-4 whitespace-nowrap">الأفق المقترح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {filteredModules.map((mod) => (
                    <tr key={mod.id} className="align-top">
                      <td className="py-3.5 px-4 font-mono text-xs text-bronze tabular-nums whitespace-nowrap">
                        {mod.code}
                      </td>
                      <td className="py-3.5 px-4 md:w-52">
                        <p className="font-semibold text-ink">{mod.titleAr}</p>
                        <p className="text-[11px] text-ink-subtle mt-0.5">{mod.titleEn}</p>
                      </td>
                      <td className="py-3.5 px-4 text-ink-muted leading-relaxed">{mod.purpose}</td>
                      <td className="py-3.5 px-4 text-xs text-ink-muted leading-relaxed">
                        <p className="text-ink mb-1">الحد: {mod.keyBoundary}</p>
                        <p>الشرط: {mod.precondition}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-lapis font-medium whitespace-nowrap">
                        {horizonLabel(mod.horizon)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="print-only bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-2.5 px-3">الرمز</th>
                    <th className="py-2.5 px-3">القسم</th>
                    <th className="py-2.5 px-3">الوظيفة والغرض</th>
                    <th className="py-2.5 px-3">الحد الفاصل والشرط المسبق</th>
                    <th className="py-2.5 px-3">الأفق</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {PLATFORM_MODULES.map((mod) => (
                    <tr key={mod.id} className="align-top">
                      <td className="py-2.5 px-3 font-mono text-xs text-bronze tabular-nums">{mod.code}</td>
                      <td className="py-2.5 px-3 font-semibold text-ink">{mod.titleAr}</td>
                      <td className="py-2.5 px-3 text-ink-muted">{mod.purpose}</td>
                      <td className="py-2.5 px-3 text-xs text-ink-muted">{mod.keyBoundary} / {mod.precondition}</td>
                      <td className="py-2.5 px-3 text-xs text-lapis whitespace-nowrap">{horizonLabel(mod.horizon)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 07: Ecosystem Relationship Map */}
          <article id="ch-relationships" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                  <span className="font-mono text-bronze tabular-nums">07</span>
                  <span aria-hidden="true">·</span>
                  <span>Ecosystem Relationship Map</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                  خريطة العلاقات بين الأطراف
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenDiagrams}
                className="no-print text-xs font-semibold text-lapis hover:underline cursor-pointer whitespace-nowrap"
              >
                فتح عارض المخططات والرحلات التفاعلي ←
              </button>
            </header>

            <EcosystemRelationshipDiagram />
          </article>

          {/* Chapter 08: Business Model Canvas */}
          <article id="ch-business-model" className="scroll-mt-24 border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">08</span>
                <span aria-hidden="true">·</span>
                <span>Business Model Framework</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                نموذج العمل التجاري
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BUSINESS_MODEL_CANVAS.map((block) => (
                <div key={block.title} className="print-avoid-break bg-surface border border-rule p-5 md:p-6">
                  <h3 className="text-sm font-bold text-lapis mb-3 pb-2 border-b border-rule/70">
                    {block.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-ink-muted leading-relaxed">
                    {block.items.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          {/* Chapter 09: Revenue Streams */}
          <article id="ch-revenue" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">09</span>
                <span aria-hidden="true">·</span>
                <span>Revenue Streams Analysis</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                تحليل مصادر الإيرادات (8 مسارات)
              </h2>
            </header>

            <div className="mb-8">
              <RevenueSeparationDiagram />
            </div>

            <div className="overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-3">المصدر</th>
                    <th className="py-3 px-3">من يدفع؟</th>
                    <th className="py-3 px-3">مقابل ماذا ومتى يُحصّل؟</th>
                    <th className="py-3 px-3">النمط</th>
                    <th className="py-3 px-3">التكاليف والمخاطر والترخيص</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {REVENUE_STREAMS.map((rev) => (
                    <tr key={rev.id} className="align-top">
                      <td className="py-3.5 px-3 md:w-44">
                        <span className="font-mono text-[11px] text-bronze block tabular-nums">{rev.number}</span>
                        <span className="font-semibold text-ink">{rev.titleAr}</span>
                        <span className="block text-[11px] text-ink-subtle mt-1">{horizonLabel(rev.horizon)}</span>
                      </td>
                      <td className="py-3.5 px-3 text-ink-muted md:w-40 leading-relaxed">{rev.payer}</td>
                      <td className="py-3.5 px-3 text-ink-muted leading-relaxed">
                        <p>{rev.valueDelivered}</p>
                        <p className="text-xs text-ink mt-1.5">التحصيل: {rev.collectionTiming}</p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-lapis font-medium whitespace-nowrap">
                        {rev.modelTypeLabel}
                      </td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">
                        <p className="mb-1.5">المخاطر: {rev.costsAndRisks}</p>
                        <p className="text-bronze">القانوني: {rev.licensingAndLegal}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 10: 13 User Journeys Summary Table */}
          <article id="ch-journeys" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                  <span className="font-mono text-bronze tabular-nums">10</span>
                  <span aria-hidden="true">·</span>
                  <span>Core User Journeys</span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                  رحلات المستخدمين الأساسية (13 رحلة)
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenDiagrams}
                className="no-print text-xs font-semibold text-lapis hover:underline cursor-pointer whitespace-nowrap"
              >
                استعراض كل رحلة كمخطط تفصيلي ←
              </button>
            </header>

            <div className="space-y-4">
              {USER_JOURNEYS.map((j) => (
                <div key={j.id} className="print-avoid-break bg-surface border border-rule p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-rule/60 mb-3">
                    <div>
                      <span className="font-mono text-xs text-bronze ml-2 tabular-nums">
                        {String(j.id).padStart(2, '0')}
                      </span>
                      <h3 className="inline font-semibold text-ink text-base">{j.titleAr}</h3>
                    </div>
                    <span className="text-xs text-ink-subtle">
                      {j.actor} · {horizonLabel(j.horizon)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
                    <div>
                      <p className="font-semibold text-ink mb-1">الخطوات الأساسية</p>
                      <ol className="space-y-1 text-ink-muted list-decimal list-inside">
                        {j.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <p className="font-semibold text-ink mb-1">البيانات والأطراف</p>
                      <p className="text-ink-muted mb-2">
                        الأطراف المشاركة: {j.secondaryParties.join(' · ')}
                      </p>
                      <p className="text-ink-muted">البيانات: {j.requiredData.join(' · ')}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-ink mb-1">الإيراد المحتمل والتنبيه</p>
                      <p className="text-lapis mb-2">{j.potentialRevenue}</p>
                      <p className="text-bronze">{j.legalOrOperationalNote}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Chapter 11: Unified Digital Property File */}
          <article id="ch-digital-file" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">11</span>
                <span aria-hidden="true">·</span>
                <span>Unified Digital Property File</span>
                <span aria-hidden="true">·</span>
                <span>{horizonLabel('longterm')}</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                الملف العقاري الرقمي الموحد
              </h2>
            </header>

            <div className="mb-8">
              <DigitalPropertyFileDiagram />
            </div>

            <div className="space-y-4">
              {DIGITAL_PROPERTY_FILE_COMPONENTS.map((comp) => (
                <div key={comp.group} className="print-avoid-break bg-surface border border-rule p-5">
                  <h3 className="font-semibold text-ink mb-2">{comp.group}</h3>
                  <ul className="text-sm text-ink-muted space-y-1 mb-3 leading-relaxed">
                    {comp.fields.map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-bronze pt-2 border-t border-rule/60">
                    الحد القانوني: {comp.legalBoundary}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Chapter 12: Government Integration */}
          <article id="ch-government" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">12</span>
                <span aria-hidden="true">·</span>
                <span>Government Integration Concept</span>
                <span aria-hidden="true">·</span>
                <span>{horizonLabel('longterm')}</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                تصور التكامل الحكومي والجهات المختصة
              </h2>
            </header>

            <p className="prose-measure text-sm md:text-base text-ink-muted leading-[1.85] mb-6">
              لا تفترض هذه الوثيقة وجود أي واجهة برمجية (API) حكومية متاحة حالياً للقطاع الخاص أو أي تفويض رسمي مسبق. يوضح الجدول التالي اختصاصات الجهات المحتملة في مصر، مع التمييز الصريح بين المعلومات المتاحة للعامة اليوم وبين التكاملات التي تتطلب اتفاقيات أو موافقات رسمية مستقبلية.
            </p>

            <div className="overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-3">الجهة</th>
                    <th className="py-3 px-3">الاختصاص المرتبط بالقطاع</th>
                    <th className="py-3 px-3">المتاح فعلياً حالياً</th>
                    <th className="py-3 px-3">ما يتطلب اتفاقية/موافقة</th>
                    <th className="py-3 px-3 whitespace-nowrap">الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {GOVERNMENT_ENTITIES.map((ent) => (
                    <tr key={ent.id} className="align-top">
                      <td className="py-3.5 px-3 md:w-52">
                        <p className="font-semibold text-ink">{ent.nameAr}</p>
                        <p className="text-[11px] text-ink-subtle mt-0.5">{ent.nameEn}</p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">{ent.jurisdiction}</td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">{ent.availablePublicly}</td>
                      <td className="py-3.5 px-3 text-xs text-ink leading-relaxed">{ent.needsAgreement}</td>
                      <td className="py-3.5 px-3 text-xs text-bronze font-medium whitespace-nowrap">
                        {ent.statusLabel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 13: Egyptian Market Analysis */}
          <article id="ch-market" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">13</span>
                <span aria-hidden="true">·</span>
                <span>Egyptian Market Analysis</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                تحليل السوق العقاري المصري
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 items-start">
              <div className="md:col-span-7 space-y-4">
                {MARKET_FACTS.map((fact) => (
                  <div key={fact.topic} className="print-avoid-break bg-surface border border-rule p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-ink text-sm">{fact.topic}</h3>
                      <span className="text-[11px] text-bronze">
                        {epistemicLabel(fact.epistemic)} · {fact.date}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted leading-[1.8]">{fact.statement}</p>
                    <p className="text-[11px] text-ink-subtle mt-2">المصدر: {fact.source}</p>
                  </div>
                ))}
              </div>
              <figure className="md:col-span-5 bg-surface border border-rule p-3 print-avoid-break">
                <div className="aspect-[4/3] bg-paper-soft overflow-hidden">
                  {!courtyardImgError ? (
                    <img
                      src={COVER_DATA.courtyardImage}
                      alt="فناء سكني معاصر في مصر بأقواس حجرية وضوء طبيعي"
                      referrerPolicy="no-referrer"
                      onError={() => setCourtyardImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-paper-soft">
                      <BookOpen className="w-10 h-10 text-lapis/60" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 text-xs text-ink-subtle leading-relaxed">
                  يشهد السوق العقاري المصري تركزاً متزايداً في المدن الجديدة شرق وغرب القاهرة والساحل الشمالي مع حاجة ماسة لشفافية البيانات وإدارة إعادة البيع.
                </figcaption>
              </figure>
            </div>

            <h3 className="font-serif text-2xl font-bold text-ink mb-4">
              تحليل شرائح السوق ومكامن الفرص
            </h3>
            <div className="overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-4">الشريحة / المحور</th>
                    <th className="py-3 px-4">الواقع الحالي</th>
                    <th className="py-3 px-4">أبرز الاختناقات والفرص</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {MARKET_SEGMENTS_ANALYSIS.map((seg) => (
                    <tr key={seg.segment} className="align-top">
                      <td className="py-3.5 px-4 font-semibold text-ink md:w-52">{seg.segment}</td>
                      <td className="py-3.5 px-4 text-ink-muted leading-relaxed">{seg.reality}</td>
                      <td className="py-3.5 px-4 text-ink-muted leading-relaxed">{seg.painPoint}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 14: Competitor Analysis */}
          <article id="ch-competitors" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-6">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">14</span>
                <span aria-hidden="true">·</span>
                <span>Competitive Landscape &amp; Gaps</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                تحليل المنافسين والفجوات السوقية
              </h2>
            </header>

            <div className="no-print flex flex-wrap gap-1.5 mb-6" role="tablist" aria-label="تصفية فئات المنافسين">
              {COMPETITOR_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={competitorFilter === tab.id}
                  onClick={() => setCompetitorFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    competitorFilter === tab.id
                      ? 'bg-lapis text-white border-lapis'
                      : 'bg-surface text-ink-muted border-rule hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="no-print overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-3">المنصة / الفئة</th>
                    <th className="py-3 px-3">الجمهور والخدمات</th>
                    <th className="py-3 px-3">الإيرادات</th>
                    <th className="py-3 px-3">القوة / الضعف</th>
                    <th className="py-3 px-3">ما لا تقدمه والفرصة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {filteredCompetitors.map((c) => (
                    <tr key={c.id} className="align-top">
                      <td className="py-3.5 px-3 md:w-44">
                        <p className="font-semibold text-ink">{c.name}</p>
                        <p className="text-[11px] text-bronze mt-0.5">{c.categoryLabel}</p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">
                        <p className="mb-1"><strong className="text-ink">الجمهور:</strong> {c.audience}</p>
                        <p>{c.services}</p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed md:w-36">{c.revenueModel}</td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">
                        <p className="mb-1"><strong className="text-forest">قوة:</strong> {c.strengths}</p>
                        <p><strong className="text-crimson">ضعف:</strong> {c.weaknesses}</p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">
                        <p className="mb-1"><strong className="text-ink">الفجوة:</strong> {c.missingGap}</p>
                        <p className="text-lapis"><strong>الفرصة:</strong> {c.opportunity}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="print-only bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-xs">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft font-semibold text-ink">
                    <th className="py-2.5 px-2">المنصة</th>
                    <th className="py-2.5 px-2">الفئة والجمهور</th>
                    <th className="py-2.5 px-2">القوة / الضعف</th>
                    <th className="py-2.5 px-2">الفجوة والفرصة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {COMPETITORS.map((c) => (
                    <tr key={c.id} className="align-top">
                      <td className="py-2.5 px-2 font-semibold text-ink">{c.name}</td>
                      <td className="py-2.5 px-2 text-ink-muted">{c.categoryLabel} — {c.services}</td>
                      <td className="py-2.5 px-2 text-ink-muted">+ {c.strengths} / - {c.weaknesses}</td>
                      <td className="py-2.5 px-2 text-ink-muted">{c.missingGap} → {c.opportunity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 15: Risk Assessment */}
          <article id="ch-risks" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">15</span>
                <span aria-hidden="true">·</span>
                <span>Risk Assessment &amp; Mitigation</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                دراسة المخاطر والتحديات (12 محوراً)
              </h2>
            </header>

            <div className="overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-3">الخطر</th>
                    <th className="py-3 px-3 whitespace-nowrap">الاحتمال / الأثر</th>
                    <th className="py-3 px-3">التفصيل والتأثير المحتمل</th>
                    <th className="py-3 px-3">خطة التخفيف المقترحة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {RISKS.map((r) => (
                    <tr key={r.id} className="align-top">
                      <td className="py-3.5 px-3 md:w-48">
                        <span className="font-mono text-[11px] text-bronze tabular-nums block">{r.number} · {r.category}</span>
                        <span className="font-semibold text-ink">{r.title}</span>
                      </td>
                      <td className="py-3.5 px-3 text-xs whitespace-nowrap">
                        <span className="block text-ink-muted">الاحتمال: <strong className="text-ink">{r.likelihood}</strong></span>
                        <span className="block mt-1 text-crimson font-semibold">الأثر: {r.impact}</span>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">{r.description}</td>
                      <td className="py-3.5 px-3 text-xs text-ink leading-relaxed">
                        <p>{r.mitigation}</p>
                        <p className="text-ink-subtle mt-1">المسؤول: {r.owner}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 16: Feasibility Framework */}
          <article id="ch-feasibility" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">16</span>
                <span aria-hidden="true">·</span>
                <span>Feasibility Study Framework</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                إطار دراسة الجدوى الأولية (دون أرقام مخترعة)
              </h2>
            </header>

            <p className="prose-measure text-sm md:text-base text-ink-muted leading-[1.85] mb-6">
              التزاماً بالمنهجية الاستشارية المهنية، لا تحتوي هذه الوثيقة على توقعات مالية مفبركة أو أرقام إيرادات افتراضية غير مسندة. يحدد الجدول أدناه مكونات الحساب، والمؤشرات، والبيانات الميدانية الواجب جمعها لبناء النموذج المالي الفعلي.
            </p>

            <div className="space-y-4">
              {FEASIBILITY_FRAMEWORK.map((item) => (
                <div key={item.dimension} className="print-avoid-break bg-surface border border-rule p-5">
                  <h3 className="font-semibold text-lapis text-base mb-3">{item.dimension}</h3>
                  <ul className="space-y-1.5 text-sm text-ink-muted leading-relaxed mb-3">
                    {item.components.map((c) => (
                      <li key={c}>· {c}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-bronze pt-2 border-t border-rule/60">
                    البيانات الميدانية المطلوب جمعها: {item.fieldDataNeeded}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Chapter 17: Gated Roadmap */}
          <article id="ch-roadmap" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">17</span>
                <span aria-hidden="true">·</span>
                <span>Gated Roadmap</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                خارطة الطريق المرتبطة ببوابات القرار (9 مراحل)
              </h2>
            </header>

            <div className="space-y-4">
              {ROADMAP_STAGES.map((stage) => (
                <div key={stage.id} className="print-avoid-break bg-surface border border-rule p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-rule/60 mb-3">
                    <div>
                      <span className="font-mono text-xs text-bronze ml-2 tabular-nums">
                        المرحلة {String(stage.order).padStart(2, '0')}
                      </span>
                      <h3 className="inline font-serif text-xl font-bold text-ink">{stage.titleAr}</h3>
                    </div>
                    <span className="text-xs text-lapis font-medium">{horizonLabel(stage.horizon)}</span>
                  </div>
                  <p className="text-sm text-ink-muted mb-3">{stage.objective}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                    <div>
                      <p className="font-semibold text-ink mb-1">المخرجات الأساسية</p>
                      <ul className="space-y-1 text-ink-muted">
                        {stage.deliverables.map((d) => (
                          <li key={d}>· {d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-paper border border-rule p-3">
                      <p className="text-lapis font-semibold mb-1">بوابة القرار: {stage.decisionGate}</p>
                      <p className="text-crimson">شرط الإيقاف/التعديل: {stage.noGoCondition}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Chapter 18: Open Strategic Decisions */}
          <article id="ch-decisions" className="scroll-mt-24 print-page-break border-b border-rule pb-14">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">18</span>
                <span aria-hidden="true">·</span>
                <span>Open Strategic Decisions</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                قائمة الأسئلة والقرارات غير المحسومة
              </h2>
            </header>

            <div className="overflow-x-auto bg-surface border border-rule">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-soft text-xs font-semibold text-ink">
                    <th className="py-3 px-3">الأولوية / المجال</th>
                    <th className="py-3 px-3">السؤال التأسيسي</th>
                    <th className="py-3 px-3">لماذا هو حاسم؟</th>
                    <th className="py-3 px-3">الخيارات المطروحة للنقاش</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/70">
                  {OPEN_DECISIONS.map((dec) => (
                    <tr key={dec.id} className="align-top">
                      <td className="py-3.5 px-3 whitespace-nowrap text-xs">
                        <span className="font-semibold text-crimson block">{dec.priority}</span>
                        <span className="text-ink-subtle">{dec.domain}</span>
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-ink leading-relaxed">{dec.question}</td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">{dec.whyItMatters}</td>
                      <td className="py-3.5 px-3 text-xs text-ink-muted leading-relaxed">
                        {dec.options.map((opt) => (
                          <p key={opt} className="mb-1 last:mb-0">· {opt}</p>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Chapter 19: Sources & References */}
          <article id="ch-sources" className="scroll-mt-24 print-page-break">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-2">
                <span className="font-mono text-bronze tabular-nums">19</span>
                <span aria-hidden="true">·</span>
                <span>Sources &amp; References</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink">
                المصادر والمراجع
              </h2>
            </header>

            <div className="space-y-3">
              {SOURCES.map((src) => (
                <div
                  key={src.id}
                  className="print-avoid-break bg-surface border border-rule p-4 flex flex-col md:flex-row md:items-baseline justify-between gap-2"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-1">
                      <span className="font-mono text-bronze tabular-nums">[{src.id}]</span>
                      <span>{src.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{src.date}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-ink">{src.title}</h3>
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                      {src.publisher} — {src.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="no-print mt-12 p-6 bg-paper-soft border border-rule flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="font-serif text-xl font-bold text-ink">هل لديك ملفات دراسة جدوى أو عقود أو عروض منافسين؟</p>
                <p className="text-sm text-ink-muted mt-1">
                  يمكنك رفع ملفات PDF أو Word أو Excel أو PowerPoint لاستخلاص النقاط الرئيسية ومطابقتها مع هذه الوثيقة.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenAnalyzer}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-lapis hover:bg-lapis-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>فتح محلل الملفات</span>
              </button>
            </div>
          </article>
        </main>
      </div>
    </div>
  );
}
