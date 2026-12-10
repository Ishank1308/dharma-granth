'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from '@/app/components/SiteLink';
import { wisdomLifeStages, wisdomQuestionAnchor, wisdomReferenceHref } from '@/data/wisdom-life-questions';
import { courtKeywordMethod, courtKeywordQuestions } from '@/data/wisdom-court-keywords';

/** Editorial summaries guide readers to the cited primary texts. */
export function LifeQuestionsLibrary() {
  const baseId = useId();
  const searchInputId = `${baseId}-search`;
  const stageSelectId = `${baseId}-stage`;
  const [query, setQuery] = useState('');
  const [stageId, setStageId] = useState('all');
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const visibleStages = useMemo(
    () =>
      wisdomLifeStages
        .filter((stage) => stageId === 'all' || stage.id === stageId)
        .map((stage) => ({
          ...stage,
          questions: stage.questions.filter((item) => {
            if (!normalizedQuery) return true;
            return [item.questionEn, item.questionHi, item.answerEn, item.answerHi, ...item.references].some(
              (value) => value.toLocaleLowerCase().includes(normalizedQuery),
            );
          }),
        }))
        .filter((stage) => stage.questions.length > 0),
    [normalizedQuery, stageId],
  );

  const visibleCourtQuestions = useMemo(
    () =>
      courtKeywordQuestions.filter((cluster) => {
        if (!normalizedQuery) return true;
        return [
          cluster.category,
          cluster.questionEn,
          cluster.questionHi,
          cluster.explanationEn,
          cluster.explanationHi,
          ...cluster.references,
          ...cluster.codes,
          ...cluster.keywords,
        ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
      }),
    [normalizedQuery],
  );

  const count = visibleStages.reduce((total, stage) => total + stage.questions.length, 0);

  // A deep link (#life-q-…) opens its <details> so the answer is visible on arrival.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id.startsWith('life-q-')) return;
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  }, []);

  return (
    <section aria-labelledby="life-questions-heading" className="space-y-5">
      <div>
        <p className="text-xs font-semibold text-dharma-saffron">
          <span data-bi="en" className="uppercase tracking-wider">A life-long inquiry</span>
          <span data-bi="sep" aria-hidden="true"> · </span>
          <span lang="hi" data-bi="hi" className="font-devanagari">जीवन भर के प्रश्न</span>
        </p>
        <h2 id="life-questions-heading" className="mt-1 font-serif text-2xl sm:text-3xl text-dharma-text">
          <span data-bi="en">Questions through life</span>
          <span data-bi="sep" aria-hidden="true"> · </span>
          <span lang="hi" data-bi="hi" className="font-devanagari">जीवन के हर पड़ाव के प्रश्न</span>
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-dharma-muted">
          These are recurring human questions, not an exhaustive list. Each answer is an editorial summary with primary-text references; read the scripture in context and use the reference to continue your study.
        </p>
        <p lang="hi" className="mt-1 max-w-3xl font-devanagari text-sm leading-relaxed text-dharma-muted">
          ये मानव जीवन में बार-बार उठने वाले प्रश्न हैं, पूरी सूची नहीं। हर उत्तर संपादकीय सार है और उसके साथ मूल ग्रंथ का संदर्भ दिया गया है; प्रसंग सहित पढ़ें और आगे के स्वाध्याय के लिए संदर्भ देखें।
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(14rem,0.7fr)]">
        <div>
          <label htmlFor={searchInputId} className="mb-1 block text-xs font-semibold text-dharma-muted">
            <span data-bi="en">Search questions</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">प्रश्न खोजें</span>
          </label>
          <input
            id={searchInputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try purpose, grief, कर्म…"
            className="focus-ring min-h-[44px] w-full rounded-field border border-dharma-border bg-dharma-card px-3.5 text-sm text-dharma-text placeholder:text-dharma-muted"
          />
        </div>
        <div>
          <label htmlFor={stageSelectId} className="mb-1 block text-xs font-semibold text-dharma-muted">
            <span data-bi="en">Life stage</span>
            <span data-bi="sep" aria-hidden="true"> · </span>
            <span lang="hi" data-bi="hi" className="font-devanagari">जीवन का पड़ाव</span>
          </label>
          <select
            id={stageSelectId}
            value={stageId}
            onChange={(event) => setStageId(event.target.value)}
            className="focus-ring min-h-[44px] w-full rounded-field border border-dharma-border bg-dharma-card px-3.5 text-sm text-dharma-text"
          >
            <option value="all">All stages · सभी पड़ाव</option>
            {wisdomLifeStages.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.titleEn} · {stage.titleHi}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p aria-live="polite" className="text-xs text-dharma-muted">
        <span data-bi="en">{count} life-stage questions</span>
        <span data-bi="sep" aria-hidden="true"> · </span>
        <span lang="hi" data-bi="hi" className="font-devanagari">{count} जीवन-चरण के प्रश्न</span>
      </p>

      {visibleStages.length ? (
        visibleStages.map((stage) => (
          <section
            key={stage.id}
            aria-labelledby={`life-stage-${stage.id}`}
            className="rounded-card border border-dharma-border/80 bg-dharma-card/85 p-4 shadow-soft sm:p-5"
          >
            <h3 id={`life-stage-${stage.id}`} className="font-serif text-lg font-semibold text-dharma-text">
              <span data-bi="en">{stage.titleEn}</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">{stage.titleHi}</span>
            </h3>
            <p className="mt-1 text-sm text-dharma-muted">{stage.introductionEn}</p>
            <p lang="hi" className="mt-1 font-devanagari text-sm text-dharma-muted">{stage.introductionHi}</p>
            <div className="mt-3 divide-y divide-dharma-border/70">
              {stage.questions.map((item) => (
                <details key={item.questionEn} id={wisdomQuestionAnchor(item.questionEn)} className="group scroll-mt-24">
                  <summary className="focus-ring flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-dharma-text marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block">{item.questionEn}</span>
                      <span lang="hi" className="mt-0.5 block font-devanagari text-sm font-medium text-dharma-muted">
                        {item.questionHi}
                      </span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-lg text-dharma-saffron transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="pb-4 pl-1 pr-2">
                    <p className="text-sm leading-relaxed text-dharma-text">{item.answerEn}</p>
                    <p lang="hi" className="mt-2 font-devanagari text-sm leading-relaxed text-dharma-muted">
                      {item.answerHi}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-dharma-saffron">
                      <span data-bi="en">Scripture references</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्र-संदर्भ</span>
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-2">
                      {item.references.map((reference) => (
                        <li key={reference}>
                          <Link
                            href={wisdomReferenceHref(reference)}
                            className="focus-ring inline-flex min-h-[44px] items-center rounded-pill border border-dharma-border bg-dharma-bg px-3.5 py-1.5 text-xs font-medium text-dharma-text transition-colors hover:border-saffron-400 hover:text-dharma-saffron"
                          >
                            {reference}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-caption text-dharma-muted">
                      <span data-bi="en">Editorial summary · Not a scriptural quotation</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">संपादकीय सार · मूल शास्त्र का उद्धरण नहीं</span>
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))
      ) : (
        <p className="rounded-field border border-dharma-border bg-dharma-card p-5 text-sm text-dharma-muted">
          <span data-bi="en">No questions match that search.</span>
          <span data-bi="sep" aria-hidden="true"> · </span>
          <span lang="hi" data-bi="hi" className="font-devanagari">इस खोज से जुड़ा कोई प्रश्न नहीं मिला।</span>
        </p>
      )}

      {stageId === 'all' && (
        <section aria-labelledby="court-keyword-map-heading" className="space-y-4 pt-5">
          <div>
            <p className="text-xs font-semibold text-dharma-saffron">
              <span data-bi="en" className="uppercase tracking-wider">Questions from the official taxonomy</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">आधिकारिक वर्ग-सूची से प्रश्न</span>
            </p>
            <h3 id="court-keyword-map-heading" className="mt-1 font-serif text-xl sm:text-2xl text-dharma-text">
              <span data-bi="en">Questions framed from the Supreme Court keyword taxonomy</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">सर्वोच्च न्यायालय की शब्दावली से बने प्रश्न</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-dharma-muted">
              Each keyword group becomes a human question with a scriptural reflection, explanation and references. The scripture offers an ethical lens; it does not determine legal rights or remedies.
            </p>
            <p lang="hi" className="mt-1 font-devanagari text-sm leading-relaxed text-dharma-muted">
              हर शब्द-समूह से एक जीवन-प्रश्न बनाया गया है, जिसके साथ शास्त्रीय चिंतन, व्याख्या और संदर्भ हैं। शास्त्र नैतिक दृष्टि देता है; वह विधिक अधिकार या उपाय तय नहीं करता।
            </p>
            <p className="mt-2 text-xs leading-relaxed text-dharma-muted">{courtKeywordMethod.en}</p>
            <p lang="hi" className="mt-1 font-devanagari text-xs leading-relaxed text-dharma-muted">{courtKeywordMethod.hi}</p>
            <a
              href="https://www.sci.gov.in/case-category/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-2 inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-dharma-saffron underline underline-offset-2"
            >
              <span data-bi="en">Supreme Court case-category list</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">सर्वोच्च न्यायालय की वाद-वर्ग सूची</span>
              <span aria-hidden="true"> ↗</span>
            </a>
            <p aria-live="polite" className="mt-1 text-xs text-dharma-muted">
              <span data-bi="en">{visibleCourtQuestions.length} keyword-based questions</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">{visibleCourtQuestions.length} शब्दावली से बने प्रश्न</span>
            </p>
          </div>

          {visibleCourtQuestions.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {visibleCourtQuestions.map((cluster) => (
                <details
                  key={cluster.category}
                  className="group rounded-card border border-dharma-border/80 bg-dharma-card/85 p-4 shadow-soft"
                >
                  <summary className="focus-ring flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-dharma-text marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block">{cluster.questionEn}</span>
                      <span lang="hi" className="mt-0.5 block font-devanagari text-sm font-medium text-dharma-muted">
                        {cluster.questionHi}
                      </span>
                      <span className="mt-1 block text-xs font-normal text-dharma-muted">
                        {cluster.category} · Category {cluster.codes.join(', ')}
                      </span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-lg text-dharma-saffron transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-3 space-y-3">
                    <div className="rounded-field border border-dharma-border/60 bg-dharma-bg/75 p-3.5">
                      <p className="text-xs font-bold text-dharma-muted">
                        <span data-bi="en" className="uppercase tracking-wider">Taxonomy keywords</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">वर्ग-सूची के शब्द</span>
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {cluster.keywords.map((keyword) => (
                          <li
                            key={keyword}
                            className="rounded-pill border border-dharma-border bg-dharma-card px-2.5 py-1 text-xs leading-relaxed text-dharma-text"
                          >
                            {keyword}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-field border border-dharma-border/60 bg-dharma-bg/75 p-3.5">
                      <p className="text-xs font-bold text-dharma-saffron">
                        <span data-bi="en" className="uppercase tracking-wider">Scriptural explanation</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्रीय व्याख्या</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed">{cluster.explanationEn}</p>
                      <p lang="hi" className="mt-2 font-devanagari text-sm leading-relaxed text-dharma-muted">
                        {cluster.explanationHi}
                      </p>
                      <p className="mt-3 text-xs font-semibold text-dharma-muted">
                        <span data-bi="en">Scripture references</span>
                        <span data-bi="sep" aria-hidden="true"> · </span>
                        <span lang="hi" data-bi="hi" className="font-devanagari">शास्त्र-संदर्भ</span>
                      </p>
                      <ul className="mt-1.5 flex flex-wrap gap-2">
                        {cluster.references.map((reference) => (
                          <li key={reference}>
                            <Link
                              href={wisdomReferenceHref(reference)}
                              className="focus-ring inline-flex min-h-[44px] items-center rounded-pill border border-dharma-border bg-dharma-card px-3.5 py-1.5 text-xs font-medium text-dharma-text transition-colors hover:border-saffron-400 hover:text-dharma-saffron"
                            >
                              {reference}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-caption text-dharma-muted">
                      <span data-bi="en">Ethical reflection · Not a legal interpretation</span>
                      <span data-bi="sep" aria-hidden="true"> · </span>
                      <span lang="hi" data-bi="hi" className="font-devanagari">नैतिक चिंतन · विधिक व्याख्या नहीं</span>
                    </p>
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <p className="rounded-field border border-dharma-border bg-dharma-card p-5 text-sm text-dharma-muted">
              <span data-bi="en">No keyword-based questions match that search.</span>
              <span data-bi="sep" aria-hidden="true"> · </span>
              <span lang="hi" data-bi="hi" className="font-devanagari">इस खोज से जुड़ा कोई प्रश्न नहीं मिला।</span>
            </p>
          )}
        </section>
      )}
    </section>
  );
}
