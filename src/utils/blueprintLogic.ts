import type {
  BlueprintChapterMeta,
  CompetitorEntry,
  OpenDecision,
  PhaseHorizon,
  UserJourney,
} from '../data/types';

export const ALLOWED_DOCUMENT_MIME_TYPES: Record<string, { label: string; ext: string }> = {
  'application/pdf': { label: 'PDF', ext: '.pdf' },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': {
    label: 'Word (DOCX)',
    ext: '.docx',
  },
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
    label: 'Excel (XLSX)',
    ext: '.xlsx',
  },
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': {
    label: 'PowerPoint (PPTX)',
    ext: '.pptx',
  },
};

export const EXTENSION_TO_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

export const MAX_DOCUMENT_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export interface FileValidationResult {
  valid: boolean;
  resolvedMime?: string;
  formatLabel?: string;
  error?: string;
}

export function resolveDocumentMime(fileName: string, reportedMime: string): string | null {
  const normalizedReported = reportedMime?.trim().toLowerCase() ?? '';
  if (normalizedReported && ALLOWED_DOCUMENT_MIME_TYPES[normalizedReported]) {
    return normalizedReported;
  }
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex === -1) {
    return null;
  }
  const ext = fileName.slice(dotIndex).toLowerCase();
  return EXTENSION_TO_MIME[ext] ?? null;
}

export function validateDocumentFile(
  fileName: string,
  reportedMime: string,
  sizeBytes: number
): FileValidationResult {
  if (!fileName || fileName.trim().length === 0) {
    return { valid: false, error: 'اسم الملف غير صالح.' };
  }
  if (sizeBytes <= 0) {
    return { valid: false, error: 'الملف المرفق فارغ. يرجى اختيار ملف يحتوي على بيانات.' };
  }
  if (sizeBytes > MAX_DOCUMENT_SIZE_BYTES) {
    return {
      valid: false,
      error: 'حجم الملف يتجاوز الحد المسموح به (15 ميجابايت). يرجى ضغط الملف أو تقسيمه.',
    };
  }
  const resolved = resolveDocumentMime(fileName, reportedMime);
  if (!resolved) {
    return {
      valid: false,
      error: 'صيغة الملف غير مدعومة. الصيغ المدعومة هي: PDF (.pdf)، Word (.docx)، Excel (.xlsx)، PowerPoint (.pptx).',
    };
  }
  return {
    valid: true,
    resolvedMime: resolved,
    formatLabel: ALLOWED_DOCUMENT_MIME_TYPES[resolved].label,
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} بايت`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} ك.ب`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} م.ب`;
}

export function filterChapters(
  chapters: BlueprintChapterMeta[],
  horizon: PhaseHorizon | 'all',
  searchQuery: string
): BlueprintChapterMeta[] {
  const q = searchQuery.trim().toLowerCase();
  return chapters.filter((chapter) => {
    const matchesHorizon = horizon === 'all' || chapter.horizon === horizon;
    if (!matchesHorizon) return false;
    if (!q) return true;
    return (
      chapter.titleAr.toLowerCase().includes(q) ||
      chapter.titleEn.toLowerCase().includes(q) ||
      chapter.summary.toLowerCase().includes(q) ||
      chapter.number.includes(q)
    );
  });
}

export function filterCompetitors(
  entries: CompetitorEntry[],
  category: CompetitorEntry['category'] | 'all'
): CompetitorEntry[] {
  if (category === 'all') return entries;
  return entries.filter((item) => item.category === category);
}

export function filterJourneys(
  journeys: UserJourney[],
  horizon: PhaseHorizon | 'all'
): UserJourney[] {
  if (horizon === 'all') return journeys;
  return journeys.filter((item) => item.horizon === horizon);
}

export function computeDecisionProgress(
  decisions: OpenDecision[],
  resolvedIds: string[]
): { total: number; resolved: number; pending: number; urgentPending: number } {
  const resolvedSet = new Set(resolvedIds);
  const resolved = decisions.filter((d) => resolvedSet.has(d.id)).length;
  const urgentPending = decisions.filter(
    (d) => d.priority === 'عاجل' && !resolvedSet.has(d.id)
  ).length;
  return {
    total: decisions.length,
    resolved,
    pending: decisions.length - resolved,
    urgentPending,
  };
}

export function horizonLabel(horizon: PhaseHorizon): string {
  switch (horizon) {
    case 'foundation':
      return 'تأسيس ودراسة';
    case 'mvp':
      return 'إطلاق أولي';
    case 'growth':
      return 'توسع متوسط';
    case 'longterm':
      return 'رؤية طويلة الأجل';
  }
}

export function epistemicLabel(status: 'fact' | 'assumption' | 'proposal'): string {
  switch (status) {
    case 'fact':
      return 'حقيقة موثقة';
    case 'assumption':
      return 'افتراض يحتاج تحققاً';
    case 'proposal':
      return 'اقتراح تأسيسي';
  }
}
