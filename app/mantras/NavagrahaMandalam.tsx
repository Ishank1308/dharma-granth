'use client';

import { useState, type CSSProperties } from 'react';
import Link from '@/app/components/SiteLink';
import { Copy, Check, ExternalLink, Compass } from 'lucide-react';

interface GrahaDetail {
  number: number;
  name: string;
  nameHi: string;
  iast: string;
  role: string;
  roleHi: string;
  element: string;
  elementHi: string;
  gemstone: string;
  gemstoneHi: string;
  metal: string;
  metalHi: string;
  varaName?: string;
  varaNameHi?: string;
  varaSlug?: string;
  beejaMantra: string;
  gayatriMantra: string;
  shlokaExcerpt: string;
  shlokaMeaningHi: string;
  hue: string;
}

const NAVAGRAHA_DATA: GrahaDetail[] = [
  {
    number: 1,
    name: 'Surya',
    nameHi: 'सूर्यदेव (आदित्य)',
    iast: 'Sūrya',
    role: 'Atmakaraka (Cosmic Soul & Vitality)',
    roleHi: 'आत्मकारक (चेतना, आरोग्य व तेजस्विता)',
    element: 'Tejas (Fire / Light)',
    elementHi: 'तेजस् (प्रकाश व ऊर्जा)',
    gemstone: 'Ruby (माणिक्य)',
    gemstoneHi: 'माणिक्य',
    metal: 'Copper (ताम्र)',
    metalHi: 'तांबा',
    varaName: 'Ravivara',
    varaNameHi: 'रविवार',
    varaSlug: 'ravivara',
    beejaMantra: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः ॥',
    gayatriMantra: 'ॐ आदित्याय विद्महे मार्तण्डाय धीमहि तन्नः सूर्यः प्रचोदयात् ॥',
    shlokaExcerpt: 'जपाकुसुमसंकाशं काश्यपेयं महाद्युतिम् । तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम् ॥ 1 ॥',
    shlokaMeaningHi: 'गुड़हल के फूल जैसे लाल कान्ति वाले, महर्षि कश्यप के पुत्र, अन्धकार के शत्रु और पाप-नाशक सूर्यदेव को प्रणाम।',
    hue: 'var(--hue-saffron)',
  },
  {
    number: 2,
    name: 'Chandra',
    nameHi: 'चन्द्रमा (सोम)',
    iast: 'Candra',
    role: 'Manahkaraka (Mind, Emotions & Intuition)',
    roleHi: 'मनःकारक (चित्त, शान्ति व अमृतत्व)',
    element: 'Jala (Water)',
    elementHi: 'जल (शीतलता व संवेदनशीलता)',
    gemstone: 'Pearl (मुक्ता / मोती)',
    gemstoneHi: 'मोती',
    metal: 'Silver (रजत / चाँदी)',
    metalHi: 'चाँदी',
    varaName: 'Somavara',
    varaNameHi: 'सोमवार',
    varaSlug: 'somavara',
    beejaMantra: 'ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः ॥',
    gayatriMantra: 'ॐ क्षीरपुत्राय विद्महे अमृततत्त्वाय धीमहि तन्नो चन्द्रः प्रचोदयात् ॥',
    shlokaExcerpt: 'दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम् । नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम् ॥ 2 ॥',
    shlokaMeaningHi: 'दही, शंख और हिम के समान धवल, क्षीरसागर से उत्पन्न और शिव जी के मुकुट-भूषण सोमदेव को नमन।',
    hue: 'var(--hue-indigo)',
  },
  {
    number: 3,
    name: 'Mangala',
    nameHi: 'मङ्गल (भौम / अङ्गारक)',
    iast: 'Maṅgala',
    role: 'Bhratrukaraka (Courage, Energy & Valor)',
    roleHi: 'धैर्य एवं पराक्रम (उत्साह व संकल्प)',
    element: 'Agni (Primal Fire)',
    elementHi: 'अग्नि (प्रचण्ड शक्ति व शौर्य)',
    gemstone: 'Red Coral (मूंगा)',
    gemstoneHi: 'मूंगा (प्रवाल)',
    metal: 'Copper / Brass (ताम्र / पीतल)',
    metalHi: 'ताम्र व पीतल',
    varaName: 'Mangalavara',
    varaNameHi: 'मंगलवार',
    varaSlug: 'mangalavara',
    beejaMantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः ॥',
    gayatriMantra: 'ॐ अङ्गारकाय विद्महे शक्तिहस्ताय धीमहि तन्नो भौमः प्रचोदयात् ॥',
    shlokaExcerpt: 'धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम् । कुमारं शक्तिहस्तं च मङ्गलं प्रणमाम्यहम् ॥ 3 ॥',
    shlokaMeaningHi: 'पृथ्वी-गर्भ से उत्पन्न, बिजली जैसी प्रभा वाले और शक्ति-अस्त्र धारी कुमार मङ्गल को प्रणाम।',
    hue: 'var(--hue-vermilion)',
  },
  {
    number: 4,
    name: 'Budha',
    nameHi: 'बुधदेव (सौम्य)',
    iast: 'Budha',
    role: 'Budhikaraka (Intellect, Speech & Commerce)',
    roleHi: 'बुद्धिकारक (वाणी, तर्क व विद्या)',
    element: 'Prithvi (Earth)',
    elementHi: 'पृथ्वी (स्थिरता व विश्लेषण)',
    gemstone: 'Emerald (पन्ना)',
    gemstoneHi: 'पन्ना',
    metal: 'Bronze / Alloy (कांस्य)',
    metalHi: 'कांस्य',
    varaName: 'Budhavara',
    varaNameHi: 'बुधवार',
    varaSlug: 'budhavara',
    beejaMantra: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः ॥',
    gayatriMantra: 'ॐ सौम्यरूपाय विद्महे वाणेशाय धीमहि तन्नो सौम्यः प्रचोदयात् ॥',
    shlokaExcerpt: 'प्रियङ्गुकलिकाश्यामं रूपेणाप्रतिमं बुधम् । सौम्यं सौम्यगुणोपेतं तं बुधं प्रणमाम्यहम् ॥ 4 ॥',
    shlokaMeaningHi: 'प्रियंगु की कली जैसे श्यामल-हरित, अनुपम सौन्दर्य वाले और सौम्य गुणों से सम्पन्न बुध को नमन।',
    hue: 'var(--hue-tulsi)',
  },
  {
    number: 5,
    name: 'Brihaspati',
    nameHi: 'बृहस्पति (गुरु)',
    iast: 'Bṛhaspati',
    role: 'Jnanakaraka (Wisdom, Dharma & Grace)',
    roleHi: 'ज्ञानकारक (धर्म, विवेक व गुरु-कृपा)',
    element: 'Akasha (Ether / Space)',
    elementHi: 'आकाश (विशालता व अध्यात्म)',
    gemstone: 'Yellow Sapphire (पुखराज)',
    gemstoneHi: 'पुखराज',
    metal: 'Gold (स्वर्ण / कनक)',
    metalHi: 'स्वर्ण (सोना)',
    varaName: 'Guruvara',
    varaNameHi: 'गुरुवार',
    varaSlug: 'guruvara',
    beejaMantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः ॥',
    gayatriMantra: 'ॐ सुराचार्याय विद्महे देवपूज्याय धीमहि तन्नो गुरुः प्रचोदयात् ॥',
    shlokaExcerpt: 'देवानां च ऋषीणां च गुरुं काञ्चनसंनिभम् । बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम् ॥ 5 ॥',
    shlokaMeaningHi: 'देवताओं और ऋषियों के गुरु, स्वर्ण-कान्ति वाले और साक्षात् बुद्धि-स्वरूप बृहस्पति को प्रणाम।',
    hue: 'var(--hue-gold)',
  },
  {
    number: 6,
    name: 'Shukra',
    nameHi: 'शुक्राचार्य (भार्गव)',
    iast: 'Śukra',
    role: 'Kalaraka (Aesthetics, Refinement & Sciences)',
    roleHi: 'कला व सौन्दर्य (नीति, विद्या व ऐश्वर्य)',
    element: 'Jala (Water)',
    elementHi: 'जल (माधुर्य व सृजन)',
    gemstone: 'Diamond / White Zircon (हीरा / श्वेत पुखराज)',
    gemstoneHi: 'हीरा',
    metal: 'Silver / White Gold (चाँदी / श्वेत स्वर्ण)',
    metalHi: 'चाँदी',
    varaName: 'Shukravara',
    varaNameHi: 'शुक्रवार',
    varaSlug: 'shukravara',
    beejaMantra: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः ॥',
    gayatriMantra: 'ॐ भृगुपुत्राय विद्महे दिव्यदेहाय धीमहि तन्नः शुक्रः प्रचोदयात् ॥',
    shlokaExcerpt: 'हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम् । सर्वशास्त्रप्रवक्तारं भार्गवं प्रणमाम्यहम् ॥ 6 ॥',
    shlokaMeaningHi: 'बर्फ और कुन्द के समान श्वेत, समस्त शास्त्रों के अद्वितीय वक्ता भृगु-पुत्र शुक्राचार्य को प्रणाम।',
    hue: 'var(--hue-lotus)',
  },
  {
    number: 7,
    name: 'Shani',
    nameHi: 'शनैश्चर (शनिदेव)',
    iast: 'Śanaiścara',
    role: 'Karmaphala-data (Justice, Discipline & Endurance)',
    roleHi: 'कर्मफलदाता (न्याय, तप व वैराग्य)',
    element: 'Vayu (Air)',
    elementHi: 'वायु (गतिशीलता व गाम्भीर्य)',
    gemstone: 'Blue Sapphire (नीलम)',
    gemstoneHi: 'नीलम',
    metal: 'Iron / Lead (लौह / सीसा)',
    metalHi: 'लोहा',
    varaName: 'Shanivara',
    varaNameHi: 'शनिवार',
    varaSlug: 'shanivara',
    beejaMantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः ॥',
    gayatriMantra: 'ॐ काकध्वजाय विद्महे खड्गहस्ताय धीमहि तन्नो मन्दः प्रचोदयात् ॥',
    shlokaExcerpt: 'नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम् । छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम् ॥ 7 ॥',
    shlokaMeaningHi: 'नीले काजल जैसी कान्ति वाले, सूर्य-पुत्र और यमराज के अग्रज शनिदेव को मेरा नमन।',
    hue: 'var(--hue-indigo)',
  },
  {
    number: 8,
    name: 'Rahu',
    nameHi: 'राहु (छायाग्रह / उत्तर चन्द्रपात)',
    iast: 'Rāhu',
    role: 'Ascending Node (Material Ambition & Unconventional Insight)',
    roleHi: 'छायाग्रह (अन्वेषण, सूक्ष्म दृष्टि व माया)',
    element: 'Chhaya / Vayu (Shadow Force)',
    elementHi: 'छाया (आकाशीय ग्रहण बिन्दु)',
    gemstone: 'Hessonite Garnet (गोमेद)',
    gemstoneHi: 'गोमेद',
    metal: 'Lead / Mixed Alloy (रांगा / मिश्र धातु)',
    metalHi: 'सीसा व रांगा',
    beejaMantra: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः ॥',
    gayatriMantra: 'ॐ नागध्वजाय विद्महे पद्महस्ताय धीमहि तन्नो राहुः प्रचोदयात् ॥',
    shlokaExcerpt: 'अर्धकायं महावीर्यं चन्द्रादित्यविमर्दनम् । सिंहिकागर्भसम्भूतं तं राहुं प्रणमाम्यहम् ॥ 8 ॥',
    shlokaMeaningHi: 'आधे शरीर वाले, महापराक्रमी, सूर्य-चन्द्र को ग्रसने वाले सिंहिका-पुत्र राहु को मेरा प्रणाम।',
    hue: 'var(--hue-peacock)',
  },
  {
    number: 9,
    name: 'Ketu',
    nameHi: 'केतु (मोक्षकारक / दक्षिण चन्द्रपात)',
    iast: 'Ketu',
    role: 'Mokshakaraka (Liberation, Detachment & Spiritual Intuition)',
    roleHi: 'मोक्षकारक (आत्म-साक्षात्कार व वैराग्य)',
    element: 'Agni / Sukshma (Subtle Fiery Energy)',
    elementHi: 'अग्नि (सूक्ष्म तेज व कुण्डलिनी शक्ति)',
    gemstone: 'Cat’s Eye (लहसुनिया / वैदूर्य)',
    gemstoneHi: 'लहसुनिया',
    metal: 'Iron-alloy / Mercury (पारद व मिश्रित धातु)',
    metalHi: 'पारद व मिश्र धातु',
    beejaMantra: 'ॐ स्रां स्रीं स्रौं सः केतवे नमः ॥',
    gayatriMantra: 'ॐ अश्मध्वजाय विद्महे शूलहस्ताय धीमहि तन्नः केतुः प्रचोदयात् ॥',
    shlokaExcerpt: 'पलाशपुष्पसंकाशं तारकाग्रहमस्तकम् । रौद्रं रौद्रात्मकं घोरं तं केतुं प्रणमाम्यहम् ॥ 9 ॥',
    shlokaMeaningHi: 'पलाश-पुष्प जैसे लाल, नक्षत्रों में शिरोमणि और रौद्र शक्ति से सम्पन्न केतु को प्रणाम।',
    hue: 'var(--hue-gold)',
  },
];

export function NavagrahaMandalam({ inlineOnly = false }: { inlineOnly?: boolean } = {}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section aria-labelledby="navagraha-mandalam-heading" className={inlineOnly ? 'my-6 space-y-5' : 'my-12 space-y-6'}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-separator pb-4">
        <div>
          <div className="glass-pill inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-footnote font-semibold text-tint mb-2">
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span data-bi="en">Nine Celestial Regents</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari">नवग्रह मण्डल विवरण</span>
          </div>
          <h3 id="navagraha-mandalam-heading" className="text-title-2 font-semibold text-label-primary">
            <span lang="hi" data-bi="hi" className="font-devanagari">नवग्रह बीजमन्त्र, गायत्री एवं आकाशीय समन्वय</span>
            <span data-bi="en-only">Navagraha Beeja, Gayatri &amp; Celestial Correspondences</span>
          </h3>
          <p lang="hi" className="mt-1 font-devanagari text-footnote sm:text-subhead text-label-secondary">
            महर्षि वेदव्यास विरचित नवग्रह स्तोत्र के प्रत्येक ग्रह का बीजमन्त्र, गायत्री, तत्त्व, रत्न एवं वैदिक वार सम्बद्धता।
          </p>
        </div>

        {!inlineOnly && (
          <Link
            href="/panchang/varas/"
            className="focus-ring apple-pill apple-pill-tinted chrome-press chevron-nudge shrink-0 px-3.5 py-2 text-footnote font-semibold"
          >
            <span data-bi="en">7 Varas Directory</span>
            <span data-bi="sep" aria-hidden="true">·</span>
            <span lang="hi" data-bi="hi" className="font-devanagari">7 वैदिक वार दर्शिका</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>

      <div className="reveal-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {NAVAGRAHA_DATA.map((graha) => {
          const beejaKey = `beeja-${graha.number}`;
          const gayatriKey = `gayatri-${graha.number}`;

          return (
            <article
              key={graha.number}
              style={{ '--chip': graha.hue } as CSSProperties}
              className="apple-card p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="apple-tint-chip text-footnote font-bold tabular-nums" aria-hidden="true">
                      {graha.number}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-title-3 font-semibold text-label-primary leading-tight">
                        <span data-bi="en">{graha.name}</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari font-normal text-label-secondary">{graha.nameHi}</span>
                      </h4>
                      <p className="text-footnote font-serif italic text-label-secondary">{graha.iast}</p>
                    </div>
                  </div>

                  <span lang="hi" className="glass-pill inline-flex items-center rounded-pill border px-2.5 py-0.5 font-devanagari text-footnote font-semibold text-label-primary">
                    {graha.elementHi}
                  </span>
                </div>

                {/* Role */}
                <p className="mb-4 border-l-2 border-tint/45 pl-3">
                  <strong lang="hi" className="block font-devanagari text-subhead font-medium text-label-primary">
                    {graha.roleHi}
                  </strong>
                  <span className="block text-footnote italic text-label-secondary mt-0.5">{graha.role}</span>
                </p>

                {/* Shloka excerpt */}
                <div className="rounded-field border border-separator bg-fill-quaternary p-3.5 mb-4">
                  <p lang="sa" className="shloka-text font-sanskrit text-subhead sm:text-callout font-normal text-label-primary leading-[var(--leading-devanagari)]">
                    {graha.shlokaExcerpt}
                  </p>
                  <p lang="hi" className="font-devanagari text-footnote text-label-secondary mt-1.5 leading-relaxed">
                    {graha.shlokaMeaningHi}
                  </p>
                </div>

                {/* Mantras */}
                <div className="space-y-2.5">
                  {/* Beeja Mantra */}
                  <div className="rounded-field border border-tint/25 bg-tint-fill p-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-footnote font-semibold text-tint">
                        <span data-bi="en">Beeja Mantra</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">बीज मन्त्र</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(graha.beejaMantra, beejaKey)}
                        className="focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3 text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint"
                        aria-label={`Copy ${graha.name} Beeja Mantra`}
                      >
                        {copiedKey === beejaKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-dharma-success shrink-0" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p lang="sa" className="font-sanskrit text-subhead font-normal text-label-primary leading-[var(--leading-devanagari)]">
                      {graha.beejaMantra}
                    </p>
                  </div>

                  {/* Gayatri Mantra */}
                  <div className="rounded-field border border-separator bg-fill-quaternary p-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span lang="hi" className="font-devanagari text-footnote font-semibold text-label-secondary">
                        वैदिक गायत्री मन्त्र
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(graha.gayatriMantra, gayatriKey)}
                        className="focus-ring glass-pill chrome-press inline-flex min-h-[44px] items-center gap-1.5 rounded-pill border px-3 text-footnote font-medium text-label-primary hover:border-tint/45 hover:text-tint"
                        aria-label={`Copy ${graha.name} Gayatri Mantra`}
                      >
                        {copiedKey === gayatriKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-dharma-success shrink-0" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p lang="sa" className="font-sanskrit text-subhead font-normal text-label-primary leading-[var(--leading-devanagari)]">
                      {graha.gayatriMantra}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer info: Gemstone & Weekday */}
              <div className="mt-4 pt-3 border-t border-separator flex flex-wrap items-center justify-between gap-2 text-footnote">
                <span className="text-label-secondary">
                  <span lang="hi" className="font-devanagari">रत्न:</span>{' '}
                  <strong lang="hi" className="font-devanagari text-label-primary font-medium">{graha.gemstoneHi}</strong>
                </span>

                {graha.varaSlug ? (
                  inlineOnly ? (
                    <span className="text-label-secondary">
                      <span lang="hi" className="font-devanagari">वार:</span>{' '}
                      <strong lang="hi" className="font-devanagari text-label-primary font-medium">{graha.varaNameHi}</strong>
                    </span>
                  ) : (
                    <Link
                      href={`/panchang/varas/${graha.varaSlug}/`}
                      className="focus-ring chrome-press chevron-nudge inline-flex min-h-[44px] items-center gap-1 font-semibold text-tint hover:underline text-footnote"
                    >
                      <span lang="hi" className="font-devanagari">{graha.varaNameHi} विवरण</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )
                ) : (
                  <span className="text-footnote text-label-secondary italic">
                    <span data-bi="en">Lunar Node</span>
                    <span data-bi="sep" aria-hidden="true"> · </span>
                    <span lang="hi" data-bi="hi" className="font-devanagari">छायाग्रह</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
