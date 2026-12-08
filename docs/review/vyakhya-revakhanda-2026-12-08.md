# Revakhanda (site id `vayupuran`) व्याख्या: hand-over review note

Drafting thread: "Write Revakhanda explanations". Publisher: "Complete explanations for all scriptures".

## Status
- Missing on master (6527fed, rechecked 2aab9f2): all 7,776 verses (232 chapters, integer keys, Sanskrit only; no printed Hindi or English on the site).
- Handed over so far: see `parts.json` (keys per part). `all.json` is cumulative, keyed `chapter:verse` in `rk_miss.json` order, fields explanation, confidence, reviewNote, model.
- Part 1: 1:1 to 8:29, 361 keys (356 high, 5 low).

## How checked
Each file of 15 verses drafted by a writer agent from the Sanskrit (brief: batches/BRIEF.md), then a separate verifier agent (batches/VERIFY.md) checked every entry against the Sanskrit and chapter context, fixed faults, and set high (low only for corrupt Sanskrit). The thread re-ran batches/chkv.sh on every file (keys, 170-290 words, no nukta, no first person, no repeats, `check-hindi-register.mjs` = 0) and confirmed no key already exists on master.

## Data notes
- The book's colophons place it in the Skanda Purana (आवन्त्यखण्ड, रेवाखण्ड); the site title is "Revakhanda (Vayu recension)". Entries call it only रेवाखण्ड / नर्मदा-माहात्म्य.
- Verse 1 of most chapters starts with the previous chapter's colophon and the edition marker `र्क्व् अध्याय N`; entries say the previous chapter ends there (reviewNote "Colophon of chapter N-1 merged in").
- Many keys are half verses; entries say the sentence continues.
- Doubtful readings named in the text: 1:28 (अष्टलक्ष vs चतुर्लक्ष in 1:30), 1:43, 3:16 (मदप्रज्ञा = मन्दप्रज्ञा), 3:40 (सृष्टया), 5:17 (पुरम्), 5:24, 5:25 (line repeated), 6:3 (चन्द्रायुध = इन्द्रायुध), 6:5, 8:5 (पाक्षरूपं).

## Caveats (constants from batches/rk_hdr.txt)
HINSA, PHAL, VARNA, STRI, NARAK, ATMA (tirtha death, fire/water entry, fasting to death), NINDA, BALI.
- Part 1: PHAL on many phala-shruti verses (1:15, 1:54, 2:50-52, 2:55, 3:18, 4:22-29, 4:32, 4:35, 4:37, 4:53-54, 6:17, 6:22, 6:24, 6:30, 6:39-40, 6:44-45, 7:27); ATMA+PHAL 4:31; VARNA 4:38, 5:14 (mleccha).

## Low confidence (corrupt Sanskrit)
Part 1: 3:38 (रामज्येष्ठाय), 6:28 (the seventeen are unnamed), 6:32 (two readings of कलुषत्वं नयति), 8:17 (broken grammar), 8:18 (numbers only).

## Sensitive entries to read first
Part 1: 5:30 (Shiva-Uma intimacy, one non-graphic sentence), 1:2 and 7:19-20 (iconographic body description, brief), 4:31 (death in the river), 2:52 and 4:26 (grave sins absolved), 2:33-36 (extreme ascetic practices, said plainly to be no advice), 5:14 (mleccha), 1:16 (one-eyed/blind metaphor).

## Outside quotations
3:2 Purusha Sukta (RV 10.90.1); 2:55 'गङ्गे च यमुने चैव…' bathing prayer; 8:11 Gita 8.17. Verifiers confirmed them.

## Printed-Hindi mismatches
None possible: the site has no printed Hindi for this book.
