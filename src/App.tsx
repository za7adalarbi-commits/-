import { useEffect, useState } from 'react';
import { Header, type AppView } from './components/Header';
import { BlueprintDocument } from './components/BlueprintDocument';
import { DiagramsJourneysView } from './components/DiagramsJourneysView';
import { RoadmapDecisionsView } from './components/RoadmapDecisionsView';
import { DocumentAnalyzerView } from './components/DocumentAnalyzerView';
import { COVER_DATA } from './data/blueprintCore';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('document');
  const [pendingPrint, setPendingPrint] = useState(false);

  useEffect(() => {
    if (!pendingPrint || activeView !== 'document') return;
    const timer = window.setTimeout(() => {
      setPendingPrint(false);
      window.print();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [pendingPrint, activeView]);

  const handleExportPdf = () => {
    if (activeView !== 'document') {
      setActiveView('document');
      setPendingPrint(true);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink" dir="rtl">
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        onExportPdf={handleExportPdf}
      />

      <div className="flex-1">
        {activeView === 'document' && (
          <BlueprintDocument
            onOpenAnalyzer={() => {
              setActiveView('analyzer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenDiagrams={() => {
              setActiveView('diagrams');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'diagrams' && <DiagramsJourneysView />}
        {activeView === 'roadmap' && <RoadmapDecisionsView />}
        {activeView === 'analyzer' && <DocumentAnalyzerView />}
      </div>

      <footer className="no-print border-t border-rule bg-surface mt-16">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ink-muted">
          <div>
            <p className="font-serif text-base font-bold text-ink">{COVER_DATA.workingTitle}</p>
            <p className="mt-1">
              وثيقة تأسيسية ومفهوم عمل أولي ({COVER_DATA.versionDate}) — مرحلة دراسة السوق قبل قرار التنفيذ أو التراخيص.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setActiveView('document');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-lapis cursor-pointer"
            >
              الوثيقة
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('diagrams');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-lapis cursor-pointer"
            >
              المخططات
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('roadmap');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-lapis cursor-pointer"
            >
              خارطة الطريق
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('analyzer');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-lapis cursor-pointer"
            >
              تحليل الملفات
            </button>
            <button
              type="button"
              onClick={handleExportPdf}
              className="text-lapis font-semibold hover:underline cursor-pointer"
            >
              تصدير PDF
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
