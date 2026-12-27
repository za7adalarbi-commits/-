export function EcosystemRelationshipDiagram() {
  return (
    <figure className="print-avoid-break bg-surface border border-rule p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-rule">
        <h3 className="font-serif text-xl font-bold text-ink">
          الشكل 1 · خريطة العلاقات وتدفقات القيمة بين الأطراف الخمسة
        </h3>
        <span className="text-xs text-ink-subtle">رسم تنظيمي مفاهيمي</span>
      </div>

      <div dir="ltr" className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 980 510"
          role="img"
          aria-label="خريطة العلاقات بين الأطراف الخمسة في المنظومة العقارية المركزية"
          className="w-full min-w-[680px] h-auto font-sans"
          style={{ direction: 'ltr' }}
        >
          <defs>
            <marker
              id="arrowNavy"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B365D" />
            </marker>
            <marker
              id="arrowBronze"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#8A5A2B" />
            </marker>
          </defs>

          <rect x="0" y="0" width="980" height="510" fill="#FFFFFF" />

          {/* Connectors with generous gutters so labels never touch boxes */}
          {/* Top <-> Center */}
          <line x1="490" y1="120" x2="490" y2="188" stroke="#1B365D" strokeWidth="1.6" markerEnd="url(#arrowNavy)" markerStart="url(#arrowNavy)" />
          <rect x="392" y="141" width="196" height="24" fill="#FFFFFF" />
          <text x="490" y="157" textAnchor="middle" fill="#1B365D" fontSize="11.5" fontWeight="600">
            بحث · اهتمام · طلب شراء/بيع
          </text>

          {/* Right (Developer) <-> Center */}
          <line x1="734" y1="252" x2="626" y2="252" stroke="#1B365D" strokeWidth="1.6" markerEnd="url(#arrowNavy)" markerStart="url(#arrowNavy)" />
          <rect x="633" y="218" width="94" height="22" fill="#FFFFFF" />
          <text x="680" y="234" textAnchor="middle" fill="#1B365D" fontSize="10.5" fontWeight="600">
            مخزون · حد أدنى
          </text>

          {/* Left (Broker) <-> Center */}
          <line x1="246" y1="252" x2="354" y2="252" stroke="#1B365D" strokeWidth="1.6" markerEnd="url(#arrowNavy)" markerStart="url(#arrowNavy)" />
          <rect x="253" y="218" width="94" height="22" fill="#FFFFFF" />
          <text x="300" y="234" textAnchor="middle" fill="#1B365D" fontSize="10.5" fontWeight="600">
            طلبات · B2B
          </text>

          {/* Center <-> Bottom Right (Marketing) */}
          <line x1="560" y1="322" x2="635" y2="390" stroke="#8A5A2B" strokeWidth="1.6" markerEnd="url(#arrowBronze)" markerStart="url(#arrowBronze)" />
          <rect x="542" y="346" width="136" height="22" fill="#FFFFFF" />
          <text x="610" y="361" textAnchor="middle" fill="#8A5A2B" fontSize="10.5" fontWeight="600">
            طلبات تصوير وعروض RFP
          </text>

          {/* Center <-> Bottom Left (Government dashed) */}
          <line
            x1="420"
            y1="322"
            x2="345"
            y2="390"
            stroke="#78716C"
            strokeWidth="1.6"
            strokeDasharray="6 5"
            markerEnd="url(#arrowNavy)"
          />
          <rect x="292" y="346" width="150" height="22" fill="#FFFFFF" />
          <text x="367" y="361" textAnchor="middle" fill="#57534E" fontSize="10.5" fontWeight="600">
            مشروط باتفاقية مستقبلية
          </text>

          {/* Center Core: Platform */}
          <rect x="356" y="190" width="268" height="130" fill="#1B365D" />
          <rect x="368" y="202" width="244" height="106" fill="none" stroke="#F8F6F1" strokeOpacity="0.28" strokeWidth="1" />
          <text x="490" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="700" fontFamily="Amiri, serif">
            المنظومة العقارية المركزية
          </text>
          <text x="490" y="260" textAnchor="middle" fill="#E7E2D8" fontSize="11.5">
            حوكمة البيانات · توزيع الطلبات المؤهلة
          </text>
          <text x="490" y="280" textAnchor="middle" fill="#E7E2D8" fontSize="11.5">
            ملف عقاري داخلي · فصل الرسوم الرسمية
          </text>
          <text x="490" y="299" textAnchor="middle" fill="#E5C8A0" fontSize="10">
            (إطلاق تدريجي عبر بوابات قرار)
          </text>

          {/* Top: Customer & Owner */}
          <rect x="345" y="24" width="290" height="94" fill="#F8F6F1" stroke="#1B365D" strokeWidth="1.3" />
          <text x="490" y="54" textAnchor="middle" fill="#1C1917" fontSize="15" fontWeight="700">
            العملاء والملاك
          </text>
          <text x="490" y="76" textAnchor="middle" fill="#57534E" fontSize="11">
            سعر ابتدائي فقط · حماية البيانات الشخصية
          </text>
          <text x="490" y="96" textAnchor="middle" fill="#57534E" fontSize="11">
            طلب شراء مستقل · عرض بيع · دليل الرسوم
          </text>

          {/* Right: Developer */}
          <rect x="736" y="198" width="224" height="108" fill="#F8F6F1" stroke="#1B365D" strokeWidth="1.3" />
          <text x="848" y="228" textAnchor="middle" fill="#1C1917" fontSize="14.5" fontWeight="700">
            المطورون العقاريون
          </text>
          <text x="848" y="250" textAnchor="middle" fill="#57534E" fontSize="10.5">
            المشروعات والمراحل والوحدات
          </text>
          <text x="848" y="269" textAnchor="middle" fill="#57534E" fontSize="10.5">
            الحد الأدنى للأسعار · اتفاقيات البروكرز
          </text>
          <text x="848" y="288" textAnchor="middle" fill="#57534E" fontSize="10.5">
            تعاون B2B · طلبات تصوير 3D
          </text>

          {/* Left: Brokerage & Portfolio Managers */}
          <rect x="20" y="198" width="224" height="108" fill="#F8F6F1" stroke="#1B365D" strokeWidth="1.3" />
          <text x="132" y="228" textAnchor="middle" fill="#1C1917" fontSize="14.5" fontWeight="700">
            البروكرز وملاك المحافظ
          </text>
          <text x="132" y="250" textAnchor="middle" fill="#57534E" fontSize="10.5">
            وسيط · مالك أصول · مدير مشروعات
          </text>
          <text x="132" y="269" textAnchor="middle" fill="#57534E" fontSize="10.5">
            مجاني: عرض فقط · مدفوع: طلبات وCRM
          </text>
          <text x="132" y="288" textAnchor="middle" fill="#57534E" fontSize="10.5">
            شراء أراضٍ ومشروعات · إدارة عمولات
          </text>

          {/* Bottom Right: Marketing Agencies */}
          <rect x="526" y="392" width="290" height="92" fill="#F8F6F1" stroke="#8A5A2B" strokeWidth="1.3" />
          <text x="671" y="421" textAnchor="middle" fill="#1C1917" fontSize="14.5" fontWeight="700">
            شركات التسويق والإعلام
          </text>
          <text x="671" y="443" textAnchor="middle" fill="#57534E" fontSize="11">
            تصوير · جوي (بتصريح) · 3D · فيديو
          </text>
          <text x="671" y="462" textAnchor="middle" fill="#57534E" fontSize="11">
            جولات افتراضية · هوية بصرية · حملات
          </text>

          {/* Bottom Left: Government (Dashed future box) */}
          <rect x="164" y="392" width="290" height="92" fill="#F1EDE4" stroke="#78716C" strokeWidth="1.3" strokeDasharray="6 4" />
          <text x="309" y="421" textAnchor="middle" fill="#1C1917" fontSize="14.5" fontWeight="700">
            الحكومة والجهات الرسمية
          </text>
          <text x="309" y="443" textAnchor="middle" fill="#57534E" fontSize="11">
            رؤية طويلة الأجل — لا يوجد API مثبت حالياً
          </text>
          <text x="309" y="462" textAnchor="middle" fill="#57534E" fontSize="11">
            تحقق هوية وعقود · قرارات تقييد · رقم قومي
          </text>
        </svg>
      </div>

      {/* Crisp HTML Legend outside SVG */}
      <div className="mt-4 pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-6 h-[2px] bg-lapis" aria-hidden="true" />
            <span>تدفق تجاري وتشغيلي</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-6 h-[2px] bg-bronze" aria-hidden="true" />
            <span>سوق خدمات مساندة (RFP)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-6 border-t-2 border-dashed border-ink-subtle" aria-hidden="true" />
            <span>تكامل مستقبلي مشروط باتفاقية رسمية</span>
          </span>
        </div>
        <span className="text-ink-subtle">خطوط الربط المتقطعة لا تمثل تكاملاً قائماً اليوم.</span>
      </div>
    </figure>
  );
}

export function DigitalPropertyFileDiagram() {
  return (
    <figure className="print-avoid-break bg-surface border border-rule p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-rule">
        <h3 className="font-serif text-xl font-bold text-ink">
          الشكل 2 · بنية الملف العقاري الرقمي والفصل القانوني عن السجل الرسمي
        </h3>
        <span className="text-xs text-ink-subtle">استمرارية التاريخ الرقمي</span>
      </div>

      <div dir="ltr" className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 980 280"
          role="img"
          aria-label="مخطط بنية الملف العقاري الرقمي الموحد والفصل بين السجل الداخلي والسجل القانوني الرسمي"
          className="w-full min-w-[680px] h-auto font-sans svg-rtl-text"
          style={{ direction: 'ltr' }}
        >
          <rect x="0" y="0" width="980" height="280" fill="#FFFFFF" />

          {/* Left side: Official Legal Registry */}
          <rect x="16" y="18" width="276" height="236" fill="#F1EDE4" stroke="#78716C" strokeWidth="1.3" strokeDasharray="6 4" />
          <text x="154" y="50" textAnchor="middle" fill="#1C1917" fontSize="14" fontWeight="700">
            السجل القانوني الرسمي (السيادي)
          </text>
          <text x="154" y="72" textAnchor="middle" fill="#57534E" fontSize="11">
            الجهة الوحيدة المثبتة للحق القانوني
          </text>
          <line x1="42" y1="88" x2="266" y2="88" stroke="#DBD4C6" strokeWidth="1" />
          <text x="154" y="114" textAnchor="middle" fill="#1C1917" fontSize="11">الشهر العقاري والتوثيق (قانون 9/2022)</text>
          <text x="154" y="140" textAnchor="middle" fill="#1C1917" fontSize="11">الرقم القومي للعقار (قانون 88/2025)</text>
          <text x="154" y="166" textAnchor="middle" fill="#1C1917" fontSize="11">خريطة الأساس والبيانات المساحية</text>
          <text x="154" y="192" textAnchor="middle" fill="#1C1917" fontSize="11">قرارات التخصيص والتراخيص والإيقاف</text>
          <text x="154" y="230" textAnchor="middle" fill="#8A5A2B" fontSize="10.5" fontWeight="600">
            لا تحل المنصة محل هذه الجهات أبداً
          </text>

          {/* Boundary divider */}
          <line x1="342" y1="18" x2="342" y2="254" stroke="#8A5A2B" strokeWidth="1.4" strokeDasharray="4 4" />
          <rect x="301" y="112" width="82" height="46" fill="#FFFFFF" stroke="#8A5A2B" strokeWidth="1" />
          <text x="342" y="132" textAnchor="middle" fill="#8A5A2B" fontSize="10" fontWeight="700">ربط مستقبلي</text>
          <text x="342" y="147" textAnchor="middle" fill="#8A5A2B" fontSize="9.5">باتفاقية فقط</text>

          {/* Right side: Internal Platform Property File */}
          <rect x="392" y="18" width="572" height="236" fill="#F8F6F1" stroke="#1B365D" strokeWidth="1.3" />
          <text x="678" y="50" textAnchor="middle" fill="#1B365D" fontSize="15" fontWeight="700">
            السجل الرقمي الداخلي للعقار داخل المنصة
          </text>
          <text x="678" y="72" textAnchor="middle" fill="#57534E" fontSize="11">
            أداة تنظيمية وتاريخية — معرّف داخلي مستمر حتى عند انتقال الملكية
          </text>

          {/* Stage 1 (Rightmost inside RTL reading flow) */}
          <rect x="780" y="92" width="162" height="106" fill="#FFFFFF" stroke="#DBD4C6" strokeWidth="1" />
          <text x="861" y="116" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700">1. المالك / المطور أ</text>
          <text x="861" y="138" textAnchor="middle" fill="#57534E" fontSize="10">إنشاء المعرف الداخلي</text>
          <text x="861" y="156" textAnchor="middle" fill="#57534E" fontSize="10">مواصفات · صور · رخص</text>
          <text x="861" y="174" textAnchor="middle" fill="#57534E" fontSize="10">مستندات مرفوعة (خاصة)</text>

          {/* Arrow 1 -> 2 */}
          <line x1="776" y1="145" x2="754" y2="145" stroke="#1B365D" strokeWidth="1.5" />
          <polygon points="754,145 762,141 762,149" fill="#1B365D" />

          {/* Stage 2 */}
          <rect x="588" y="92" width="162" height="106" fill="#FFFFFF" stroke="#DBD4C6" strokeWidth="1" />
          <text x="669" y="116" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700">2. انتقال الملكية</text>
          <text x="669" y="138" textAnchor="middle" fill="#57534E" fontSize="10">حفظ التاريخ الفني للعقار</text>
          <text x="669" y="156" textAnchor="middle" fill="#57534E" fontSize="10">عزل بيانات المالك السابق</text>
          <text x="669" y="174" textAnchor="middle" fill="#57534E" fontSize="10">تحديث التوكيلات والتفويض</text>

          {/* Arrow 2 -> 3 */}
          <line x1="584" y1="145" x2="562" y2="145" stroke="#1B365D" strokeWidth="1.5" />
          <polygon points="562,145 570,141 570,149" fill="#1B365D" />

          {/* Stage 3 */}
          <rect x="414" y="92" width="144" height="106" fill="#FFFFFF" stroke="#1B365D" strokeWidth="1.2" />
          <text x="486" y="116" textAnchor="middle" fill="#1B365D" fontSize="12" fontWeight="700">3. المالك ب</text>
          <text x="486" y="138" textAnchor="middle" fill="#57534E" fontSize="10">نفس المعرف المستمر</text>
          <text x="486" y="156" textAnchor="middle" fill="#57534E" fontSize="10">سجل تغييرات مؤرخ</text>
          <text x="486" y="174" textAnchor="middle" fill="#57534E" fontSize="10">حالة تحقق محدّثة</text>

          {/* Audit Bar */}
          <rect x="414" y="210" width="528" height="30" fill="#1B365D" />
          <text x="678" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
            سجل تدقيق زمني مستمر + امتثال قانون حماية البيانات 151/2020 (تشفير وصلاحيات وصول)
          </text>
        </svg>
      </div>

      <figcaption className="mt-4 pt-3 border-t border-rule text-xs text-ink-muted leading-relaxed">
        تنبيه قانوني: لا يُمنح العقار وسم «موثق رسمياً» داخل المنصة إلا بعد تحقق موثق من الجهة الحكومية المختصة عند توفر الربط.
      </figcaption>
    </figure>
  );
}

export function RevenueSeparationDiagram() {
  return (
    <figure className="print-avoid-break bg-surface border border-rule p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-rule">
        <h3 className="font-serif text-xl font-bold text-ink">
          الشكل 3 · الفصل المحاسبي والقانوني بين إيرادات المنصة والرسوم الحكومية
        </h3>
        <span className="text-xs text-ink-subtle">حوكمة مالية</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-rule bg-paper p-5">
          <div className="text-xs font-semibold text-lapis mb-2">المحور الأول · إيرادات المنصة التشغيلية</div>
          <h4 className="font-serif text-xl font-bold text-ink mb-3">دخل تجاري خاص وخاضع للضريبة والفاتورة الإلكترونية</h4>
          <ul className="space-y-2 text-sm text-ink-muted leading-relaxed">
            <li>· اشتراكات شركات البروكرز وملاك المحافظ (إيراد متكرر)</li>
            <li>· اشتراكات المطورين والخدمات المؤسسية المتقدمة</li>
            <li>· باقات الظهور والإعلانات المميزة الموضحة كمحتوى ممول</li>
            <li>· رسوم نشر عروض الملاك (وفق نتائج اختبار الحساسية السعرية)</li>
            <li>· عمولات الوساطة/الإحالة بعد مراجعة قانون 21 لسنة 2022</li>
            <li>· هوامش تنسيق خدمات التصوير والتصميم والإنتاج</li>
          </ul>
        </div>

        <div className="border border-dashed border-ink-subtle bg-paper-soft p-5">
          <div className="text-xs font-semibold text-bronze mb-2">المحور الثاني · الرسوم والضرائب الحكومية (معزول كلياً)</div>
          <h4 className="font-serif text-xl font-bold text-ink mb-3">ليست إيراداً للمنصة ولا تُحتسب ضمن هوامشها</h4>
          <ul className="space-y-2 text-sm text-ink-muted leading-relaxed">
            <li>· رسوم مصلحة الشهر العقاري والتوثيق (قانون 9 لسنة 2022)</li>
            <li>· ضريبة التصرفات العقارية (المفصولة قانونياً عن التسجيل)</li>
            <li>· رسوم الرفع المساحي والخرائط الرسمية والتصالح والتراخيص</li>
            <li>· رسوم إصدار البطاقات التعريفية واللوحات مستقبلاً</li>
            <li>· أي تحصيل رسمي مستقبلي لا يتم إلا عبر قنوات مرخصة وتفويض حكومي صريح</li>
          </ul>
        </div>
      </div>
    </figure>
  );
}
