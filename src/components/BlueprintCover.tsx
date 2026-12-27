import { useState } from 'react';
import { ArrowDown, Building2 } from 'lucide-react';
import { COVER_DATA } from '../data/blueprintCore';

interface BlueprintCoverProps {
  onStartReading?: () => void;
  onOpenAnalyzer?: () => void;
}

export function BlueprintCover({ onStartReading, onOpenAnalyzer }: BlueprintCoverProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="ch-cover"
      className="print-cover relative bg-surface border-b border-rule overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-10 md:py-14">
        {/* Archival kicker metadata — unboxed text with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted pb-6 border-b border-rule">
          <span className="font-semibold text-lapis">وثيقة تأسيسية استراتيجية</span>
          <span aria-hidden="true">·</span>
          <span>Concept &amp; Business Blueprint</span>
          <span aria-hidden="true">·</span>
          <span>{COVER_DATA.targetMarket}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{COVER_DATA.versionDate}</span>
        </div>

        {/* 2-Column balanced editorial cover split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 md:pt-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-medium text-bronze mb-4">
                اسم عمل مؤقت · مرحلة ما قبل قرار التنفيذ
              </p>
              <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] leading-[1.18] font-bold text-ink max-w-xl">
                {COVER_DATA.workingTitle}
              </h1>
              <p className="mt-4 text-sm text-ink-muted tracking-wide font-normal" dir="ltr" style={{ textAlign: 'right' }}>
                {COVER_DATA.englishSubtitle}
              </p>
              <p className="mt-6 text-base md:text-lg text-ink leading-[1.85] max-w-xl">
                ملف تأسيسي شامل ومحايد يدرس فكرة إنشاء منظومة رقمية مركزية تجمع العملاء والملاك، شركات البروكر وملاك المحافظ، المطورين، شركات التسويق والإعلام، والجهات الرسمية في السوق العقاري المصري — دون اختزالها في موقع إعلانات أو استباق قرارات التنفيذ التقني والقانوني.
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-4 pt-2">
              {onStartReading && (
                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-lapis hover:bg-lapis-hover transition-colors cursor-pointer"
                >
                  <span>بدء قراءة الوثيقة</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              {onOpenAnalyzer && (
                <button
                  type="button"
                  onClick={onOpenAnalyzer}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink border border-rule bg-paper hover:bg-paper-soft transition-colors cursor-pointer"
                >
                  <span>تحليل ملفات خارجية</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] bg-paper-soft border border-rule overflow-hidden">
            {!imageError ? (
              <>
                <img
                  src={COVER_DATA.coverImage}
                  alt="منظر معماري حديث للقاهرة عند الغروب يجمع الواجهات الحجرية الهادئة وأفق النيل"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-white">
                  <p className="text-xs text-white/85">
                    الشكل الافتتاحي · منظور معماري معاصر للسوق العمراني المصري
                  </p>
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-lapis/10 via-paper-soft to-bronze/10">
                <Building2 className="w-12 h-12 text-lapis mb-4" aria-hidden="true" />
                <p className="font-serif text-xl font-bold text-ink">{COVER_DATA.workingTitle}</p>
                <p className="text-sm text-ink-muted mt-2">{COVER_DATA.documentType}</p>
              </div>
            )}
          </div>
        </div>

        {/* Full-width archival metadata strip below hero split */}
        <dl className="mt-10 pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <dt className="text-xs text-ink-subtle mb-1">حالة المشروع</dt>
            <dd className="font-semibold text-ink">تجميع فكرة ودراسة سوق</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle mb-1">نطاق المحتوى</dt>
            <dd className="font-semibold text-ink tabular-nums">19 فصلاً · 13 رحلة مستخدم · 14 قسماً</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle mb-1">طبيعة الوثيقة</dt>
            <dd className="font-semibold text-ink">مرجع نقاش للمستثمرين والشركاء</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle mb-1">ضبط المنهجية</dt>
            <dd className="font-semibold text-ink">لا يضم PRD تقنياً أو أرقاماً مخترعة</dd>
          </div>
        </dl>

        {/* Scope disclaimer note */}
        <div className="mt-8 pt-5 border-t border-rule/70 text-xs text-ink-muted leading-relaxed flex flex-col md:flex-row md:items-center justify-between gap-2">
          <span>{COVER_DATA.preparedBy}</span>
          <span>تُميز الوثيقة بوضوح بين الحقائق الموثقة والافتراضات والاقتراحات التأسيسية.</span>
        </div>
      </div>
    </section>
  );
}
