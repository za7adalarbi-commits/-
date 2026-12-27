import { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileSpreadsheet,
  FileText,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { formatFileSize, validateDocumentFile } from '../utils/blueprintLogic';

type AnalysisMode = 'summary' | 'extract' | 'risks' | 'qa';

const MODES: { id: AnalysisMode; label: string; description: string }[] = [
  {
    id: 'summary',
    label: 'ملخص تنفيذي',
    description: 'استخلاص الفكرة الرئيسية، أبرز النقاط، الأرقام، والتوصيات الواردة في الملف.',
  },
  {
    id: 'extract',
    label: 'استخراج البيانات المنظمة',
    description: 'تنظيم الأرقام، التواريخ، الجهات، البنود المالية والقانونية في جداول واضحة.',
  },
  {
    id: 'risks',
    label: 'تحليل المخاطر والفجوات',
    description: 'مراجعة المستند من منظور مستشار PropTech لاستكشاف الثغرات والفرضيات غير المثبتة.',
  },
  {
    id: 'qa',
    label: 'سؤال مخصص حول الملف',
    description: 'اطرح سؤالاً محدداً وتُبنى الإجابة حصراً على محتوى الوثيقة المرفوعة.',
  },
];

interface LoadedFile {
  name: string;
  mimeType: string;
  formatLabel: string;
  size: number;
  base64Data: string;
}

export function DocumentAnalyzerView() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loadedFile, setLoadedFile] = useState<LoadedFile | null>(null);
  const [mode, setMode] = useState<AnalysisMode>('summary');
  const [question, setQuestion] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setAnalysis(null);

    const validation = validateDocumentFile(file.name, file.type, file.size);
    if (!validation.valid || !validation.resolvedMime || !validation.formatLabel) {
      setLoadedFile(null);
      setError(validation.error ?? 'تعذر التحقق من صلاحية الملف.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        setError('تعذر قراءة بيانات الملف.');
        return;
      }
      setLoadedFile({
        name: file.name,
        mimeType: validation.resolvedMime!,
        formatLabel: validation.formatLabel!,
        size: file.size,
        base64Data: result,
      });
    };
    reader.onerror = () => {
      setError('حدث خطأ أثناء قراءة الملف من جهازك.');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!loadedFile) {
      setError('يرجى رفع ملف أولاً بصيغة PDF أو Word أو Excel أو PowerPoint.');
      return;
    }
    if (mode === 'qa' && !question.trim()) {
      setError('يرجى كتابة السؤال المطلوب الإجابة عنه من الملف المرفق.');
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch('/api/analyze-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: loadedFile.name,
          mimeType: loadedFile.mimeType,
          base64Data: loadedFile.base64Data,
          mode,
          question: mode === 'qa' ? question.trim() : '',
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { analysis?: string; error?: string }
        | null;

      if (!response.ok || !payload?.analysis) {
        setError(payload?.error || 'تعذر إتمام تحليل الملف. يرجى المحاولة مرة أخرى.');
        return;
      }

      setAnalysis(payload.analysis);
    } catch {
      setError('تعذر الاتصال بالخادم لإتمام تحليل الملف. يرجى التحقق من الاتصال والمحاولة مجدداً.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!analysis) return;
    try {
      await navigator.clipboard.writeText(analysis);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const resetFile = () => {
    setLoadedFile(null);
    setAnalysis(null);
    setError(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-[1160px] mx-auto px-5 md:px-10 py-12 space-y-10">
      <header className="pb-6 border-b border-rule">
        <p className="text-xs text-bronze font-semibold mb-2">
          أداة مساندة لدراسة السوق · تحليل المستندات
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink">
          محلل الوثائق والملفات العقارية
        </h1>
        <p className="mt-3 text-sm md:text-base text-ink-muted max-w-3xl leading-relaxed">
          ارفع ملفات دراسة الجدوى، العقود، العروض التقديمية، أو التقارير السوقية بصيغ PDF (.pdf) أو Word (.docx) أو Excel (.xlsx) أو PowerPoint (.pptx) لتلخيصها واستخراج بياناتها المنظمة والإجابة عن أسئلة مبنية حصراً على محتواها.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Upload & controls column */}
        <section className="lg:col-span-5 space-y-6">
          <div>
            <label className="block text-xs font-semibold text-ink mb-2">
              1. رفع المستند (الحد الأقصى 15 ميجابايت)
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFileSelected(e.dataTransfer.files?.[0]);
              }}
              className={`border border-dashed p-5 text-center transition-colors ${
                isDragging ? 'border-lapis bg-lapis/5' : 'border-rule bg-surface'
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx,.xlsx,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                onChange={(e) => handleFileSelected(e.target.files?.[0])}
                className="sr-only"
                id="document-upload-input"
              />

              {!loadedFile ? (
                <div className="space-y-2.5">
                  <Upload className="w-6 h-6 text-lapis mx-auto" aria-hidden="true" />
                  <p className="text-sm text-ink font-medium">
                    اسحب الملف إلى هنا أو اختره من جهازك
                  </p>
                  <p className="text-xs text-ink-subtle">
                    PDF · DOCX · XLSX · PPTX
                  </p>
                  <label
                    htmlFor="document-upload-input"
                    className="inline-block px-4 py-1.5 text-xs font-semibold text-lapis border border-lapis hover:bg-lapis hover:text-white transition-colors cursor-pointer"
                  >
                    اختيار ملف
                  </label>
                </div>
              ) : (
                <div className="text-right space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <FileSpreadsheet className="w-5 h-5 text-lapis shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate" title={loadedFile.name}>
                          {loadedFile.name}
                        </p>
                        <p className="text-xs text-ink-subtle mt-0.5 tabular-nums">
                          {loadedFile.formatLabel} · {formatFileSize(loadedFile.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={resetFile}
                      aria-label={`إزالة الملف ${loadedFile.name}`}
                      className="text-ink-subtle hover:text-crimson p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <label
                    htmlFor="document-upload-input"
                    className="inline-block text-xs text-lapis font-medium hover:underline cursor-pointer"
                  >
                    استبدال بملف آخر
                  </label>
                </div>
              )}
            </div>
          </div>

          <fieldset className="space-y-1.5">
            <legend className="text-xs font-semibold text-ink mb-1.5">
              2. اختر نوع التحليل
            </legend>
            {MODES.map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode(item.id);
                    setError(null);
                  }}
                  aria-pressed={active}
                  className={`w-full text-right p-2.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-surface border-lapis'
                      : 'bg-paper border-rule hover:bg-surface'
                  }`}
                >
                  <p className={`text-sm font-semibold ${active ? 'text-lapis' : 'text-ink'}`}>
                    {item.label}
                  </p>
                  <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">{item.description}</p>
                </button>
              );
            })}
          </fieldset>

          {mode === 'qa' && (
            <div>
              <label htmlFor="custom-doc-question" className="block text-xs font-semibold text-ink mb-2">
                اكتب سؤالك حول محتوى الملف
              </label>
              <textarea
                id="custom-doc-question"
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="مثال: ما أبرز الالتزامات المالية ومهل السداد المذكورة في العقد؟"
                className="w-full bg-surface border border-rule p-3 text-sm text-ink placeholder:text-ink-subtle focus-visible:outline-2 focus-visible:outline-lapis"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="border border-crimson/40 bg-crimson/5 p-3.5 text-xs text-crimson flex items-start gap-2 leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading || !loadedFile}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-lapis hover:bg-lapis-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>جارٍ تحليل الملف...</span>
              </>
            ) : (
              <span>بدء تحليل المستند</span>
            )}
          </button>

          <p className="text-[11px] text-ink-subtle leading-relaxed">
            ملاحظة خصوصية: يُعالج الملف عبر الخادم بغرض التحليل الفوري دون تخزين دائم على الخادم. تجنب رفع وثائق سرية أو هويات شخصية قبل استيفاء سياسات حماية البيانات المعتمدة لديك.
          </p>
        </section>

        {/* Results pane */}
        <section className="lg:col-span-7 bg-surface border border-rule min-h-[460px] flex flex-col">
          <div className="px-6 py-4 border-b border-rule flex items-center justify-between gap-4">
            <h2 className="font-serif text-xl font-bold text-ink">نتيجة التحليل</h2>
            {analysis && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'تم النسخ' : 'نسخ النتيجة'}</span>
              </button>
            )}
          </div>

          <div className="p-6 flex-1">
            {!loading && !analysis && (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center text-ink-subtle px-4">
                <FileText className="w-10 h-10 mb-3 opacity-50" aria-hidden="true" />
                <p className="text-sm font-medium text-ink">بانتظار رفع مستند وبدء التحليل</p>
                <p className="text-xs mt-1.5 max-w-sm leading-relaxed">
                  يمكنك أيضاً تصدير هذه الوثيقة التأسيسية كملف PDF من الزر العلوي ثم إعادة رفعها أو رفع دراسة جدوى ومقارنتها.
                </p>
              </div>
            )}

            {loading && (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center text-ink-muted">
                <Loader2 className="w-8 h-8 animate-spin text-lapis mb-3" aria-hidden="true" />
                <p className="text-sm font-medium text-ink">تتم قراءة المستند واستخلاص النتائج...</p>
                <p className="text-xs mt-1 text-ink-subtle">قد يستغرق ذلك بضع ثوانٍ حسب حجم الملف.</p>
              </div>
            )}

            {!loading && analysis && (
              <div
                data-testid="document-analysis-result"
                className="text-sm text-ink leading-[1.9] whitespace-pre-wrap break-words"
              >
                {analysis}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
