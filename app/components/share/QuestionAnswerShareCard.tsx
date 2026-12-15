'use client';

import React, { forwardRef, useEffect, useState } from 'react';

export type QAShareTone = 'day' | 'ivory' | 'night';
export type QAShareLang = 'bilingual' | 'hi' | 'en';

export interface ShareAnswerVerse {
  labelHi: string;
  labelEn: string;
  sanskrit: string;
  hindi?: string;
  english?: string;
  whyHi?: string;
  whyEn?: string;
  vyakhya?: string;
}

export interface ShareExplanationSection {
  headingHi: string;
  headingEn?: string;
  bodyHi?: string;
  bodyEn?: string;
}

export interface QuestionAnswerShareData {
  slug?: string;
  themeHi?: string;
  themeEn?: string;
  questionHi: string;
  questionEn?: string;
  summaryHi: string;
  summaryEn?: string;
  verses: ShareAnswerVerse[];
  explanationSections?: ShareExplanationSection[];
  practiceHi?: string;
  practiceEn?: string;
  url: string;
}

interface CardProps {
  data: QuestionAnswerShareData;
  tone: QAShareTone;
  langMode: QAShareLang;
  includeVerses: boolean;
  includeFullExplanation: boolean;
  includePractice: boolean;
}

const TONES = {
  day: {
    paper: '#f8e6ba',
    paperInner: '#fbf1d7',
    ink: '#2a1709',
    meaning: '#4a321c',
    soft: '#7a5d42',
    rubric: '#a3341a',
    gold: '#b98a3c',
    hair: 'rgba(163, 52, 26, 0.35)',
    border: 'rgba(185, 138, 60, 0.55)',
    boxBg: 'rgba(185, 138, 60, 0.13)',
    verseBg: 'rgba(255, 251, 240, 0.65)',
  },
  ivory: {
    paper: '#fcfaf5',
    paperInner: '#ffffff',
    ink: '#1f160e',
    meaning: '#3d2d20',
    soft: '#665242',
    rubric: '#9a2c14',
    gold: '#a8792c',
    hair: 'rgba(154, 44, 20, 0.28)',
    border: 'rgba(168, 121, 44, 0.42)',
    boxBg: 'rgba(168, 121, 44, 0.08)',
    verseBg: '#faf6ed',
  },
  night: {
    paper: '#170e29',
    paperInner: '#1f1436',
    ink: '#f8e7bf',
    meaning: '#ead9bd',
    soft: '#bfa583',
    rubric: '#f0a04b',
    gold: '#c9974a',
    hair: 'rgba(240, 160, 75, 0.35)',
    border: 'rgba(201, 151, 74, 0.5)',
    boxBg: 'rgba(201, 151, 74, 0.14)',
    verseBg: 'rgba(255, 255, 255, 0.04)',
  },
} as const;

const DANDA = /([।॥]+[ \t]*(?:[0-9०-९]+(?:[.\-–:][0-9०-९]+)*[ \t]*[।॥]+)?)/g;

function Rubricated({ text, color }: { text: string; color: string }) {
  const parts = text.split(DANDA);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} style={{ color }}>
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

function LotusDivider({ gold, rubric }: { gold: string; rubric: string }) {
  return (
    <svg
      width={180}
      height={14}
      viewBox="0 0 180 14"
      aria-hidden="true"
      style={{ display: 'block', margin: '0 auto' }}
    >
      <line x1={0} y1={7} x2={72} y2={7} stroke={gold} strokeWidth={0.9} />
      <line x1={108} y1={7} x2={180} y2={7} stroke={gold} strokeWidth={0.9} />
      <path d="M90,1.5 C94.2,5 94.2,9 90,12.5 C85.8,9 85.8,5 90,1.5 Z" fill={rubric} />
      <path d="M84,7 C81,4.2 78.5,4.6 77.5,7 C78.5,9.4 81,9.8 84,7 Z" fill={gold} />
      <path d="M96,7 C99,4.2 101.5,4.6 102.5,7 C101.5,9.4 99,9.8 96,7 Z" fill={gold} />
    </svg>
  );
}

async function toDataUrl(url: string): Promise<string> {
  const blob = await (await fetch(url)).blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function useInlineImage(url: string): string | undefined {
  const [data, setData] = useState<string | undefined>();
  useEffect(() => {
    let live = true;
    toDataUrl(url)
      .then((res) => live && setData(res))
      .catch(() => live && setData(url));
    return () => {
      live = false;
    };
  }, [url]);
  return data;
}

/**
 * Auto-growing manuscript folio card that renders a Question, its complete Answer,
 * un-truncated Sanskrit verses, full explanations (व्याख्या / context), and Today's Step
 * at readable size so nothing is clipped or shrunk in exported PNGs.
 */
export const QuestionAnswerShareCard = forwardRef<HTMLDivElement, CardProps>(
  function QuestionAnswerShareCard(
    { data, tone, langMode, includeVerses, includeFullExplanation, includePractice },
    ref,
  ) {
    const t = TONES[tone];
    const logoSrc = useInlineImage('/logo-mark.webp');

    const showHi = langMode === 'bilingual' || langMode === 'hi';
    const showEn = langMode === 'bilingual' || langMode === 'en';
    const hasVersesBlock = (includeVerses || includeFullExplanation) && data.verses.length > 0;
    const extraSections = includeFullExplanation ? (data.explanationSections ?? []) : [];

    return (
      <div
        ref={ref}
        data-qa-share-card="true"
        data-tone={tone}
        style={{
          width: 540,
          height: 'auto',
          boxSizing: 'border-box',
          background: t.paper,
          color: t.ink,
          padding: 16,
          fontFamily: 'var(--font-inter), system-ui, sans-serif',
        }}
      >
        {/* Outer manuscript border */}
        <div
          style={{
            border: `1.5px solid ${t.gold}`,
            padding: 5,
            background: t.paperInner,
          }}
        >
          {/* Inner manuscript border */}
          <div
            style={{
              border: `1px solid ${t.border}`,
              padding: '22px 24px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {/* Kicker / theme */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                fontSize: 11,
                fontWeight: 700,
                color: t.rubric,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 5,
                    height: 5,
                    background: t.gold,
                    transform: 'rotate(45deg)',
                    display: 'inline-block',
                  }}
                />
                {showHi && (
                  <span lang="hi" style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}>
                    प्रश्न एवं उत्तर
                  </span>
                )}
                {showHi && showEn && <span aria-hidden="true">·</span>}
                {showEn && (
                  <span style={{ letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Dharma Q&amp;A
                  </span>
                )}
              </span>

              {(data.themeHi || data.themeEn) && (
                <span style={{ color: t.soft, fontWeight: 600 }}>
                  {showHi && data.themeHi && (
                    <span lang="hi" style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}>
                      {data.themeHi}
                    </span>
                  )}
                  {showHi && showEn && data.themeHi && data.themeEn && ' · '}
                  {showEn && data.themeEn && <span>{data.themeEn}</span>}
                </span>
              )}
            </div>

            {/* Question block */}
            <div>
              {showHi && (
                <p
                  lang="hi"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-noto-devanagari), sans-serif',
                    fontSize: 20,
                    lineHeight: 1.45,
                    fontWeight: 700,
                    color: t.ink,
                  }}
                >
                  {data.questionHi}
                </p>
              )}
              {showEn && data.questionEn && (
                <p
                  lang="en"
                  style={{
                    margin: showHi ? '6px 0 0' : 0,
                    fontFamily: 'var(--font-serif), Georgia, serif',
                    fontSize: showHi ? 14.5 : 19,
                    lineHeight: 1.45,
                    fontWeight: 600,
                    color: showHi ? t.soft : t.ink,
                  }}
                >
                  {data.questionEn}
                </p>
              )}
            </div>

            {/* Summary answer box */}
            <div
              style={{
                borderRadius: 10,
                border: `1px solid ${t.hair}`,
                borderLeft: `3.5px solid ${t.rubric}`,
                background: t.boxBg,
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: t.rubric,
                }}
              >
                {showHi && (
                  <span lang="hi" style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}>
                    उत्तर सार
                  </span>
                )}
                {showHi && showEn && ' · '}
                {showEn && <span style={{ letterSpacing: '0.1em' }}>ANSWER SUMMARY</span>}
              </div>
              {showHi && (
                <p
                  lang="hi"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-noto-devanagari), sans-serif',
                    fontSize: 14,
                    lineHeight: 1.65,
                    fontWeight: 500,
                    color: t.ink,
                  }}
                >
                  {data.summaryHi}
                </p>
              )}
              {showEn && data.summaryEn && (
                <p
                  lang="en"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-serif), Georgia, serif',
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: t.meaning,
                  }}
                >
                  {data.summaryEn}
                </p>
              )}
            </div>

            {/* Verses + Complete Explanation under the Q&A */}
            {hasVersesBlock && (
              <>
                <LotusDivider gold={t.gold} rubric={t.rubric} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: t.rubric,
                    }}
                  >
                    {showHi && (
                      <span
                        lang="hi"
                        style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
                      >
                        शास्त्र प्रमाण एवं पूरी व्याख्या
                      </span>
                    )}
                    {showHi && showEn && ' · '}
                    {showEn && (
                      <span style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Scriptures &amp; Full Explanation
                      </span>
                    )}
                  </div>

                  {data.verses.map((v, idx) => (
                    <div
                      key={`${v.labelEn}-${idx}`}
                      style={{
                        borderRadius: 10,
                        border: `1px solid ${t.border}`,
                        background: t.verseBg,
                        padding: '12px 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: t.rubric,
                        }}
                      >
                        {showHi && (
                          <span
                            lang="hi"
                            style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
                          >
                            {v.labelHi}
                          </span>
                        )}
                        {showHi && showEn && v.labelEn && ' · '}
                        {showEn && v.labelEn && <span>{v.labelEn}</span>}
                      </div>

                      {includeVerses && v.sanskrit && (
                        <p
                          lang="sa"
                          style={{
                            margin: 0,
                            fontFamily: 'var(--font-sanskrit), var(--font-noto-devanagari), serif',
                            fontSize: 15.5,
                            lineHeight: 1.8,
                            whiteSpace: 'pre-line',
                            color: t.ink,
                          }}
                        >
                          <Rubricated text={v.sanskrit} color={t.rubric} />
                        </p>
                      )}

                      {includeVerses && showHi && v.hindi && (
                        <p
                          lang="hi"
                          style={{
                            margin: 0,
                            fontFamily: 'var(--font-noto-devanagari), sans-serif',
                            fontSize: 12.5,
                            lineHeight: 1.65,
                            color: t.meaning,
                          }}
                        >
                          {v.hindi}
                        </p>
                      )}

                      {includeVerses && showEn && v.english && (
                        <p
                          lang="en"
                          style={{
                            margin: 0,
                            fontFamily: 'var(--font-serif), Georgia, serif',
                            fontStyle: 'italic',
                            fontSize: 12.5,
                            lineHeight: 1.55,
                            color: t.soft,
                          }}
                        >
                          {v.english}
                        </p>
                      )}

                      {includeFullExplanation && ((showHi && v.whyHi) || (showEn && v.whyEn)) && (
                        <div
                          style={{
                            borderLeft: `2.5px solid ${t.gold}`,
                            paddingLeft: 10,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                          }}
                        >
                          {showHi && v.whyHi && (
                            <p
                              lang="hi"
                              style={{
                                margin: 0,
                                fontFamily: 'var(--font-noto-devanagari), sans-serif',
                                fontSize: 12.5,
                                lineHeight: 1.6,
                                fontWeight: 600,
                                color: t.ink,
                              }}
                            >
                              {v.whyHi}
                            </p>
                          )}
                          {showEn && v.whyEn && (
                            <p
                              lang="en"
                              style={{
                                margin: 0,
                                fontSize: 12,
                                lineHeight: 1.5,
                                color: t.soft,
                              }}
                            >
                              {v.whyEn}
                            </p>
                          )}
                        </div>
                      )}

                      {includeFullExplanation && v.vyakhya && (
                        <div
                          style={{
                            borderTop: `1px dashed ${t.border}`,
                            paddingTop: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 10.5,
                              fontWeight: 700,
                              color: t.soft,
                            }}
                          >
                            {showHi && (
                              <span
                                lang="hi"
                                style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
                              >
                                पूरी व्याख्या
                              </span>
                            )}
                            {showHi && showEn && ' · '}
                            {showEn && <span>FULL EXPLANATION</span>}
                          </div>
                          <p
                            lang="hi"
                            style={{
                              margin: 0,
                              fontFamily: 'var(--font-noto-devanagari), sans-serif',
                              fontSize: 12.5,
                              lineHeight: 1.68,
                              whiteSpace: 'pre-line',
                              color: t.meaning,
                            }}
                          >
                            {v.vyakhya}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Additional Explanation Sections (Story, Clarification, Research, Library Context) */}
            {extraSections.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {extraSections.map((sec, idx) => (
                  <div
                    key={`${sec.headingHi}-${idx}`}
                    style={{
                      borderRadius: 10,
                      border: `1px solid ${t.border}`,
                      background: t.verseBg,
                      padding: '10px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: t.rubric,
                      }}
                    >
                      {showHi && (
                        <span
                          lang="hi"
                          style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
                        >
                          {sec.headingHi}
                        </span>
                      )}
                      {showHi && showEn && sec.headingEn && ' · '}
                      {showEn && sec.headingEn && <span>{sec.headingEn}</span>}
                    </div>
                    {showHi && sec.bodyHi && (
                      <p
                        lang="hi"
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-noto-devanagari), sans-serif',
                          fontSize: 12.5,
                          lineHeight: 1.65,
                          whiteSpace: 'pre-line',
                          color: t.meaning,
                        }}
                      >
                        {sec.bodyHi}
                      </p>
                    )}
                    {showEn && sec.bodyEn && (
                      <p
                        lang="en"
                        style={{
                          margin: 0,
                          fontSize: 12,
                          lineHeight: 1.55,
                          whiteSpace: 'pre-line',
                          color: t.soft,
                        }}
                      >
                        {sec.bodyEn}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Today's Step */}
            {includePractice && (data.practiceHi || data.practiceEn) && (
              <div
                style={{
                  borderRadius: 10,
                  border: `1px solid ${t.hair}`,
                  background: t.boxBg,
                  padding: '10px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 700, color: t.rubric }}>
                  {showHi && (
                    <span
                      lang="hi"
                      style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}
                    >
                      आज का अभ्यास
                    </span>
                  )}
                  {showHi && showEn && ' · '}
                  {showEn && <span>ONE STEP FOR TODAY</span>}
                </div>
                {showHi && data.practiceHi && (
                  <p
                    lang="hi"
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-noto-devanagari), sans-serif',
                      fontSize: 13,
                      lineHeight: 1.6,
                      color: t.ink,
                    }}
                  >
                    {data.practiceHi}
                  </p>
                )}
                {showEn && data.practiceEn && (
                  <p
                    lang="en"
                    style={{
                      margin: 0,
                      fontSize: 12,
                      lineHeight: 1.5,
                      color: t.meaning,
                    }}
                  >
                    {data.practiceEn}
                  </p>
                )}
              </div>
            )}

            {/* Editorial disclosure + brand footer */}
            <div
              style={{
                borderTop: `1px solid ${t.border}`,
                paddingTop: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 9.5,
                  lineHeight: 1.45,
                  color: t.soft,
                }}
              >
                {showHi && (
                  <span lang="hi" style={{ fontFamily: 'var(--font-noto-devanagari), sans-serif' }}>
                    श्लोक पुस्तकालय से हैं · सार व अभ्यास सम्पादकीय टिप्पणियाँ हैं
                  </span>
                )}
                {showHi && showEn && ' · '}
                {showEn && <span>Verses from library · Notes are editorial</span>}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontSize: 10,
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    background: '#fdf6ea',
                    flex: 'none',
                  }}
                >
                  {logoSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logoSrc}
                      alt=""
                      width={16}
                      height={16}
                      style={{ display: 'block', width: 16, height: 16, objectFit: 'cover' }}
                    />
                  )}
                </span>
                <span style={{ fontWeight: 600, color: t.ink }}>Dharma Granth</span>
                <span aria-hidden="true" style={{ color: t.soft }}>
                  ·
                </span>
                <span style={{ fontWeight: 500, color: t.soft }}>dharmagranth.dev</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
