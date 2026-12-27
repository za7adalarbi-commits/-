import express from 'express';
import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ALLOWED_MIME_TYPES: Record<string, string> = {
  'application/pdf': 'PDF',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'Word (DOCX)',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'Excel (XLSX)',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PowerPoint (PPTX)',
};

const EXT_TO_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function resolveMime(fileName: string, reportedMime: string): string | null {
  const normalized = (reportedMime || '').trim().toLowerCase();
  if (ALLOWED_MIME_TYPES[normalized]) {
    return normalized;
  }
  const dot = fileName.lastIndexOf('.');
  if (dot === -1) return null;
  const ext = fileName.slice(dot).toLowerCase();
  return EXT_TO_MIME[ext] ?? null;
}

function buildAnalysisPrompt(mode: string, customQuestion: string): string {
  const q = customQuestion.trim();
  if (mode === 'qa' && q) {
    return `أجب عن السؤال التالي بدقة واعتماد حصري على محتوى الملف المرفق. إذا لم تتوافر الإجابة داخل الملف، صرّح بذلك بوضوح دون تخمين أو اختراع معلومات:\n\nالسؤال: ${q}`;
  }
  if (mode === 'extract') {
    return 'استخرج البيانات المنظمة من الملف المرفق (أرقام، تواريخ، جهات، التزامات، بنود مالية أو قانونية، جداول أو مؤشرات) ورتبها في أقسام واضحة وجداول Markdown قابلة للقراءة. لا تخترع أي قيمة غير واردة في الملف، وميّز بوضوح بين المذكور نصياً والاستنتاج.';
  }
  if (mode === 'risks') {
    return 'حلل الملف المرفق من منظور مستشار تأسيسي للسوق العقاري المصري (PropTech). استخرج: (1) أبرز المخاطر القانونية والتشغيلية والتجارية المذكورة أو المستنتجة من الثغرات، (2) الفرضيات غير المثبتة التي تحتاج تحققاً ميدانياً، (3) توصيات عملية مرتبة حسب الأولوية. التزم التام بمحتوى الملف واذكر بوضوح ما هو غائب عنه.';
  }
  return 'قدّم ملخصاً تنفيذياً شاملاً ومنظماً باللغة العربية للملف المرفق يشمل: (1) الفكرة أو الغرض الرئيسي للمستند، (2) أهم النقاط والنتائج الجوهرية، (3) الأرقام أو الحقائق والتواريخ المهمة إن وجدت، (4) التوصيات أو الخطوات التالية الواردة في الملف. التزم بما هو موجود داخل المستند فقط ولا تضف معلومات من خارج الملف.';
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '28mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/analyze-document', async (req, res) => {
    try {
      const { fileName, mimeType, base64Data, mode = 'summary', question = '' } = req.body ?? {};

      if (typeof fileName !== 'string' || !fileName.trim()) {
        return res.status(400).json({ error: 'اسم الملف مطلوب.' });
      }
      if (typeof base64Data !== 'string' || !base64Data.trim()) {
        return res.status(400).json({ error: 'محتوى الملف مفقود أو فارغ.' });
      }

      const resolvedMime = resolveMime(fileName, typeof mimeType === 'string' ? mimeType : '');
      if (!resolvedMime) {
        return res.status(400).json({
          error:
            'صيغة الملف غير مدعومة. الصيغ المدعومة هي: PDF (.pdf)، Word (.docx)، Excel (.xlsx)، PowerPoint (.pptx).',
        });
      }

      const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
      const byteLength = Buffer.byteLength(cleanBase64, 'base64');
      if (byteLength <= 0) {
        return res.status(400).json({ error: 'الملف المرفق فارغ.' });
      }
      if (byteLength > MAX_BYTES) {
        return res.status(400).json({
          error: 'حجم الملف يتجاوز الحد المسموح به (15 ميجابايت). يرجى تقليل حجم الملف.',
        });
      }

      const modeString = typeof mode === 'string' ? mode : 'summary';
      const questionString = typeof question === 'string' ? question : '';
      if (modeString === 'qa' && !questionString.trim()) {
        return res.status(400).json({ error: 'يرجى كتابة السؤال المطلوب الإجابة عنه من الملف.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'خدمة تحليل المستندات غير مهيأة حالياً لعدم توفر مفتاح الخدمة في إعدادات الخادم (Settings > Secrets).',
        });
      }

      const prompt = buildAnalysisPrompt(modeString, questionString);

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'أنت محلل وثائق استشاري متخصص في دراسات السوق العقاري المصري، ونماذج الأعمال (PropTech)، والمستندات القانونية والتنظيمية والمالية. أجب بلغة عربية مهنية واضحة ومنظمة مع إدراج المصطلحات الإنجليزية عند الحاجة. التزم حصراً بمحتوى الملف المرفق، ولا تخترع أرقاماً أو بنوداً أو اتفاقيات غير واردة فيه.',
        input: [
          {
            type: 'document',
            mime_type: resolvedMime,
            data: cleanBase64,
          },
          {
            type: 'text',
            text: prompt,
          },
        ],
        store: false,
      });

      const outputText = interaction.output_text?.trim();
      if (!outputText) {
        return res.status(502).json({
          error: 'لم يُرجع نموذج التحليل نصاً للملف المرفق. يرجى تجربة ملف أوضح أو إعادة المحاولة.',
        });
      }

      return res.json({
        analysis: outputText,
        fileName,
        formatLabel: ALLOWED_MIME_TYPES[resolvedMime],
        mode: modeString,
      });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status)
          : 500;
      const rawMessage = err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء التحليل.';

      if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({
          error: 'تم تجاوز حد الاستخدام المتاح حالياً. يرجى المحاولة بعد قليل أو التحقق من باقة المفتاح في Settings > Secrets.',
        });
      }
      if (status === 403 || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
        return res.status(403).json({
          error: 'مفتاح الخدمة غير صالح أو لا يمتلك صلاحية الوصول. يرجى مراجعته في Settings > Secrets.',
        });
      }

      console.error('Document analysis error:', rawMessage);
      return res.status(500).json({
        error: `تعذر تحليل الملف المرفق: ${rawMessage}`,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
