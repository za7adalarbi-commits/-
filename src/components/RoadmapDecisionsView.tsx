import { useEffect, useState } from 'react';
import { Check, Circle } from 'lucide-react';
import { OPEN_DECISIONS, ROADMAP_STAGES } from '../data/blueprintMarket';
import { computeDecisionProgress, horizonLabel } from '../utils/blueprintLogic';

const STORAGE_KEY = 'egypt-proptech-resolved-decisions-v1';

export function RoadmapDecisionsView() {
  const [resolvedIds, setResolvedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string');
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [priorityFilter, setPriorityFilter] = useState<'all' | 'عاجل' | 'متوسط' | 'مؤجل'>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resolvedIds));
    } catch {
      // Ignore storage errors
    }
  }, [resolvedIds]);

  const toggleDecision = (id: string) => {
    setResolvedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progress = computeDecisionProgress(OPEN_DECISIONS, resolvedIds);
  const visibleDecisions =
    priorityFilter === 'all'
      ? OPEN_DECISIONS
      : OPEN_DECISIONS.filter((d) => d.priority === priorityFilter);

  return (
    <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-12 space-y-16">
      <header className="pb-6 border-b border-rule">
        <p className="text-xs text-bronze font-semibold mb-2">
          بوابات القرار · خطة التحقق الميداني
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink">
          خارطة الطريق وسجل القرارات المفتوحة
        </h1>
        <p className="mt-3 text-sm md:text-base text-ink-muted max-w-3xl leading-relaxed">
          لا تفترض هذه الخارطة أن جميع المراحل التسع ستُنفذ حتماً؛ كل انتقال يمر عبر «بوابة قرار» واضحة. يمكنك استخدام سجل القرارات أدناه لتتبع ما تم حسمه خلال جلسات النقاش مع الشركاء والمستثمرين (يُحفظ محلياً في متصفحك).
        </p>
      </header>

      {/* Progress summary strip */}
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-surface border border-rule p-6">
        <div>
          <dt className="text-xs text-ink-subtle mb-1">إجمالي مراحل التطور</dt>
          <dd className="font-serif text-3xl font-bold text-ink tabular-nums">
            {ROADMAP_STAGES.length}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-subtle mb-1">القرارات التأسيسية</dt>
          <dd className="font-serif text-3xl font-bold text-ink tabular-nums">
            {progress.total}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-subtle mb-1">قرارات تم حسمها</dt>
          <dd
            data-testid="resolved-decisions-count"
            className="font-serif text-3xl font-bold text-lapis tabular-nums"
          >
            {progress.resolved}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-subtle mb-1">قرارات عاجلة متبقية</dt>
          <dd className="font-serif text-3xl font-bold text-crimson tabular-nums">
            {progress.urgentPending}
          </dd>
        </div>
      </dl>

      {/* Interactive Gated Roadmap Timeline */}
      <section aria-labelledby="roadmap-list-heading" className="space-y-6">
        <h2 id="roadmap-list-heading" className="font-serif text-2xl font-bold text-ink">
          المراحل التسع المشروطة بنتائج الدراسة
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROADMAP_STAGES.map((stage) => (
            <div key={stage.id} className="bg-surface border border-rule p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span className="font-mono text-bronze font-semibold tabular-nums">
                    المرحلة {String(stage.order).padStart(2, '0')}
                  </span>
                  <span className="text-lapis font-medium">{horizonLabel(stage.horizon)}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-ink mb-2">{stage.titleAr}</h3>
                <p className="text-xs text-ink-muted leading-relaxed mb-4">{stage.objective}</p>
                <ul className="space-y-1 text-xs text-ink-muted leading-relaxed">
                  {stage.deliverables.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-rule/70 space-y-2 text-xs leading-relaxed">
                <p className="text-lapis">
                  <strong className="font-semibold">شرط العبور:</strong> {stage.decisionGate}
                </p>
                <p className="text-crimson">
                  <strong className="font-semibold">بديل الإيقاف/التعديل:</strong> {stage.noGoCondition}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Open Decisions Tracker */}
      <section aria-labelledby="decisions-tracker-heading" className="space-y-6 pt-8 border-t border-rule">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 id="decisions-tracker-heading" className="font-serif text-2xl font-bold text-ink">
            سجل القرارات غير المحسومة (لجلسات المؤسسين)
          </h2>

          <div
            role="tablist"
            aria-label="تصفية القرارات حسب الأولوية"
            className="inline-flex items-center gap-1 p-1 bg-paper-soft border border-rule"
          >
            {[
              { id: 'all', label: 'الكل' },
              { id: 'عاجل', label: 'عاجل' },
              { id: 'متوسط', label: 'متوسط' },
              { id: 'مؤجل', label: 'مؤجل' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={priorityFilter === tab.id}
                onClick={() => setPriorityFilter(tab.id as 'all' | 'عاجل' | 'متوسط' | 'مؤجل')}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  priorityFilter === tab.id
                    ? 'bg-surface text-lapis font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-rule divide-y divide-rule/70">
          {visibleDecisions.map((dec) => {
            const isResolved = resolvedIds.includes(dec.id);
            return (
              <div
                key={dec.id}
                className={`p-5 flex flex-col md:flex-row gap-4 justify-between items-start transition-colors ${
                  isResolved ? 'bg-paper/70' : ''
                }`}
              >
                <div className="flex gap-3 items-start max-w-3xl">
                  <button
                    type="button"
                    onClick={() => toggleDecision(dec.id)}
                    aria-label={isResolved ? `إعادة فتح القرار: ${dec.question}` : `تحديد كمحسوم: ${dec.question}`}
                    aria-pressed={isResolved}
                    className={`mt-0.5 w-6 h-6 shrink-0 flex items-center justify-center border cursor-pointer transition-colors ${
                      isResolved
                        ? 'bg-lapis border-lapis text-white'
                        : 'border-rule bg-surface text-ink-subtle hover:border-lapis'
                    }`}
                  >
                    {isResolved ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Circle className="w-3 h-3 opacity-30" aria-hidden="true" />
                    )}
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle mb-1">
                      <span className="font-semibold text-crimson">{dec.priority}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dec.domain}</span>
                      {isResolved && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-lapis font-semibold">محسوم للنقاش</span>
                        </>
                      )}
                    </div>
                    <h3
                      className={`text-base font-semibold leading-snug ${
                        isResolved ? 'line-through text-ink-subtle' : 'text-ink'
                      }`}
                    >
                      {dec.question}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                      الأهمية: {dec.whyItMatters}
                    </p>
                  </div>
                </div>

                <div className="md:w-72 shrink-0 text-xs text-ink-muted bg-paper border border-rule p-3 space-y-1">
                  <p className="font-semibold text-ink mb-1">خيارات النقاش</p>
                  {dec.options.map((opt) => (
                    <p key={opt}>· {opt}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
