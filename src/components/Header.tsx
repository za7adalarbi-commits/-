import { Printer, Menu, X } from 'lucide-react';
import { useState } from 'react';

export type AppView = 'document' | 'diagrams' | 'roadmap' | 'analyzer';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onExportPdf: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'document', label: 'الوثيقة' },
  { id: 'diagrams', label: 'المخططات' },
  { id: 'roadmap', label: 'خارطة الطريق' },
  { id: 'analyzer', label: 'تحليل الملفات' },
];

export function Header({ activeView, onSelectView, onExportPdf }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectView('document');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-xl font-bold text-ink tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis"
        >
          منظومة العقار المصري
        </button>

        {/* Zone 2: 4 single-line text links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lapis ${
                  active ? 'text-lapis font-semibold' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-lapis"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-lapis hover:bg-lapis-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lapis"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>تصدير PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-ink border border-rule hover:bg-paper-soft cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="md:hidden border-t border-rule bg-paper px-5 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  setMobileOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-right py-3 px-2 text-sm border-b border-rule/50 last:border-b-0 cursor-pointer ${
                  active ? 'text-lapis font-semibold' : 'text-ink-muted'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
