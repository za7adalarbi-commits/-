import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDecisionProgress,
  epistemicLabel,
  filterChapters,
  filterCompetitors,
  formatFileSize,
  horizonLabel,
  MAX_DOCUMENT_SIZE_BYTES,
  resolveDocumentMime,
  validateDocumentFile,
} from './blueprintLogic';
import type { BlueprintChapterMeta, CompetitorEntry, OpenDecision } from '../data/types';

test('validateDocumentFile accepts pdf, docx, xlsx, pptx and rejects unsupported formats', () => {
  const pdf = validateDocumentFile('blueprint.pdf', 'application/pdf', 2048);
  assert.equal(pdf.valid, true);
  assert.equal(pdf.formatLabel, 'PDF');

  // Empty reported MIME falls back to extension mapping
  const docx = validateDocumentFile('study.DOCX', '', 4096);
  assert.equal(docx.valid, true);
  assert.equal(
    docx.resolvedMime,
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  );

  const xlsx = validateDocumentFile('feasibility.xlsx', 'application/octet-stream', 1024);
  assert.equal(xlsx.valid, true);
  assert.equal(xlsx.formatLabel, 'Excel (XLSX)');

  const pptx = validateDocumentFile('deck.pptx', '', 8192);
  assert.equal(pptx.valid, true);
  assert.equal(pptx.formatLabel, 'PowerPoint (PPTX)');

  const badExt = validateDocumentFile('malware.exe', 'application/x-msdownload', 1024);
  assert.equal(badExt.valid, false);
  assert.ok(badExt.error?.includes('غير مدعومة'));
});

test('validateDocumentFile enforces non-empty and size caps', () => {
  assert.equal(validateDocumentFile('empty.pdf', 'application/pdf', 0).valid, false);
  assert.equal(
    validateDocumentFile('huge.pdf', 'application/pdf', MAX_DOCUMENT_SIZE_BYTES + 1).valid,
    false
  );
  assert.equal(resolveDocumentMime('noext', ''), null);
});

test('formatFileSize formats bytes, KB, and MB cleanly in Arabic', () => {
  assert.equal(formatFileSize(512), '512 بايت');
  assert.equal(formatFileSize(2048), '2.0 ك.ب');
  assert.equal(formatFileSize(2 * 1024 * 1024), '2.00 م.ب');
});

test('filterChapters filters by horizon and search query across Arabic and English fields', () => {
  const sample: BlueprintChapterMeta[] = [
    {
      id: 'ch-1',
      number: '01',
      titleAr: 'الملخص التنفيذي',
      titleEn: 'Executive Summary',
      horizon: 'foundation',
      summary: 'نظرة شاملة على المشروع',
    },
    {
      id: 'ch-2',
      number: '12',
      titleAr: 'تصور التكامل الحكومي',
      titleEn: 'Government Integration',
      horizon: 'longterm',
      summary: 'الربط مع الجهات الرسمية',
    },
  ];

  assert.equal(filterChapters(sample, 'all', '').length, 2);
  assert.equal(filterChapters(sample, 'longterm', '').length, 1);
  assert.equal(filterChapters(sample, 'all', 'Government')[0]?.id, 'ch-2');
  assert.equal(filterChapters(sample, 'all', 'تنفيذي')[0]?.id, 'ch-1');
  assert.equal(filterChapters(sample, 'mvp', '').length, 0);
});

test('filterCompetitors filters by category correctly', () => {
  const sample: CompetitorEntry[] = [
    {
      id: 'a',
      name: 'Nawy',
      category: 'hybrid',
      categoryLabel: 'وساطة هجينة',
      audience: '',
      services: '',
      revenueModel: '',
      strengths: '',
      weaknesses: '',
      missingGap: '',
      opportunity: '',
    },
    {
      id: 'b',
      name: 'EngazCRM',
      category: 'crm',
      categoryLabel: 'أنظمة CRM',
      audience: '',
      services: '',
      revenueModel: '',
      strengths: '',
      weaknesses: '',
      missingGap: '',
      opportunity: '',
    },
  ];

  assert.equal(filterCompetitors(sample, 'all').length, 2);
  assert.equal(filterCompetitors(sample, 'crm').length, 1);
  assert.equal(filterCompetitors(sample, 'crm')[0]?.name, 'EngazCRM');
});

test('computeDecisionProgress tracks resolved and urgent pending decisions', () => {
  const decisions: OpenDecision[] = [
    { id: 'd1', domain: 'قانوني', question: 'q1', whyItMatters: '', options: [], priority: 'عاجل' },
    { id: 'd2', domain: 'تجاري', question: 'q2', whyItMatters: '', options: [], priority: 'عاجل' },
    { id: 'd3', domain: 'منتج', question: 'q3', whyItMatters: '', options: [], priority: 'مؤجل' },
  ];

  const progress = computeDecisionProgress(decisions, ['d1']);
  assert.deepEqual(progress, { total: 3, resolved: 1, pending: 2, urgentPending: 1 });
  assert.equal(horizonLabel('mvp'), 'إطلاق أولي');
  assert.equal(epistemicLabel('fact'), 'حقيقة موثقة');
});
