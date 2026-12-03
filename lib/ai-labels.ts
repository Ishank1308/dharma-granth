/**
 * The one wording for AI-drafted commentary, used by every badge and note.
 *
 * What the data records: an AI draft is published only after an editor sets
 * it to "approved" in the review queue (data/hi-commentary/_ai-queue.ts →
 * scripts/convert-commentary-to-json.ts), so "not reviewed" would be false.
 * No reviewer name or date is stored and REVIEW_RECORDS is empty, so a bare
 * "reviewed" would overstate it. Change this wording only when that changes.
 */
export const AI_COMMENTARY_LABEL = {
  en: 'Dharma Granth explanation · editor-approved',
  hi: 'धर्म ग्रन्थ व्याख्या · संपादक-स्वीकृत',
  detail: 'Written for Dharma Granth and approved for publishing by an editor. It explains the verse and is not part of the scripture. No named scholarly review is recorded.',
  detailHi: 'धर्म ग्रन्थ के लिए लिखी गई और संपादक द्वारा प्रकाशन हेतु स्वीकृत व्याख्या। यह शास्त्र का अंश नहीं है। किसी विद्वान की नामित समीक्षा दर्ज नहीं है।',
} as const;
