import { useState } from 'react';
import { USER_JOURNEYS } from '../data/blueprintBusiness';
import type { PhaseHorizon } from '../data/types';
import { filterJourneys, horizonLabel } from '../utils/blueprintLogic';
import {
  DigitalPropertyFileDiagram,
  EcosystemRelationshipDiagram,
  RevenueSeparationDiagram,
} from './Diagrams';

export function DiagramsJourneysView() {
  const [horizonFilter, setHorizonFilter] = useState<PhaseHorizon | 'all'>('all');
  const [selectedId, setSelectedId] = useState<number>(1);

  const visibleJourneys = filterJourneys(USER_JOURNEYS, horizonFilter);
  const activeJourney =
    visibleJourneys.find((j) => j.id === selectedId) ?? visibleJourneys[0] ?? USER_JOURNEYS[0];

  return (
    <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-12 space-y-14">
      <header className="pb-6 border-b border-rule">
        <p className="text-xs text-bronze font-semibold mb-2">
          المخططات التوضيحية · رحلات الاستخدام التفاعلية
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink">
          مخططات المنظومة ورحلات المستخدمين (13 رحلة)
        </h1>
        <p className="mt-3 text-sm md:text-base text-ink-muted max-w-3xl leading-relaxed">
          استعرض المخططات المعمارية التنظيمية للعلاقات والملف العقاري الرقمي وفصل الإيرادات، ثم استكشف خطوات وبيانات ومخاطر كل رحلة تشغيلية بالتفصيل.
        </p>
      </header>

      {/* Interactive 13 User Journeys Explorer */}
      <section aria-labelledby="journeys-explorer-title" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 id="journeys-explorer-title" className="font-serif text-2xl font-bold text-ink">
            مستكشف رحلات المستخدمين
          </h2>

          <div
            role="tablist"
            aria-label="تصفية الرحلات حسب المرحلة"
            className="inline-flex items-center gap-1 p-1 bg-paper-soft border border-rule"
          >
            {[
              { id: 'all', label: 'الكل (13)' },
              { id: 'mvp', label: 'إطلاق أولي' },
              { id: 'growth', label: 'توسع متوسط' },
              { id: 'longterm', label: 'رؤية بعيدة' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={horizonFilter === tab.id}
                onClick={() => {
                  const next = tab.id as PhaseHorizon | 'all';
                  setHorizonFilter(next);
                  const nextList = filterJourneys(USER_JOURNEYS, next);
                  if (nextList.length > 0 && !nextList.some((j) => j.id === selectedId)) {
                    setSelectedId(nextList[0].id);
                  }
                }}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  horizonFilter === tab.id
                    ? 'bg-surface text-lapis font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 lg:max-h-[640px] lg:overflow-y-auto bg-surface border border-rule divide-y divide-rule/70">
            {visibleJourneys.map((journey) => {
              const active = journey.id === activeJourney.id;
              return (
                <button
                  key={journey.id}
                  type="button"
                  onClick={() => setSelectedId(journey.id)}
                  className={`w-full text-right p-4 flex items-baseline gap-3 transition-colors cursor-pointer ${
                    active ? 'bg-lapis text-white' : 'hover:bg-paper-soft text-ink'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      active ? 'text-white/80' : 'text-bronze'
                    }`}
                  >
                    {String(journey.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug">{journey.titleAr}</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        active ? 'text-white/75' : 'text-ink-subtle'
                      }`}
                    >
                      {journey.actor} · {horizonLabel(journey.horizon)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-surface border border-rule p-6 md:p-8 space-y-6">
            <div className="pb-4 border-b border-rule flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs text-bronze font-semibold mb-1 tabular-nums">
                  الرحلة {String(activeJourney.id).padStart(2, '0')} · {horizonLabel(activeJourney.horizon)}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-ink">
                  {activeJourney.titleAr}
                </h3>
              </div>
              <span className="text-xs text-ink-muted">الطرف الرئيسي: {activeJourney.actor}</span>
            </div>

            {/* Horizontal / stacked step flow */}
            <div>
              <h4 className="text-xs font-semibold text-ink-subtle mb-4">تسلسل الخطوات التشغيلية</h4>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeJourney.steps.map((step, i) => (
                  <li key={step} className="bg-paper border border-rule p-4 flex gap-3 items-start">
                    <span className="font-mono text-xs font-semibold text-lapis tabular-nums shrink-0 pt-0.5">
                      {i + 1}.
                    </span>
                    <span className="text-sm text-ink leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-rule">
              <div>
                <h4 className="text-xs font-semibold text-ink mb-2">الأطراف المشاركة</h4>
                <ul className="space-y-1 text-sm text-ink-muted">
                  {activeJourney.secondaryParties.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-ink mb-2">البيانات المطلوبة</h4>
                <ul className="space-y-1 text-sm text-ink-muted">
                  {activeJourney.requiredData.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-rule">
              <div className="bg-paper-soft border border-rule p-4">
                <h4 className="text-xs font-semibold text-lapis mb-1.5">الإيراد المحتمل</h4>
                <p className="text-sm text-ink leading-relaxed">{activeJourney.potentialRevenue}</p>
              </div>
              <div className="bg-paper border border-rule p-4">
                <h4 className="text-xs font-semibold text-bronze mb-1.5">تنبيه قانوني / تشغيلي</h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {activeJourney.legalOrOperationalNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural SVG Diagrams */}
      <section className="space-y-10 pt-8 border-t border-rule">
        <h2 className="font-serif text-2xl font-bold text-ink">
          المخططات المعمارية والتنظيمية للوثيقة
        </h2>
        <EcosystemRelationshipDiagram />
        <DigitalPropertyFileDiagram />
        <RevenueSeparationDiagram />
      </section>
    </div>
  );
}
