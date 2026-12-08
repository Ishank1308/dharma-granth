# Revakhanda (site id `vayupuran`) व्याख्या: hand-over review note

Drafting thread: "Write Revakhanda explanations". Publisher: "Complete explanations for all scriptures".

## Status
- Missing on master (6527fed, rechecked 2aab9f2): all 7,776 verses (232 chapters, integer keys, Sanskrit only; no printed Hindi or English on the site).
- Handed over so far: see `parts.json` (keys per part). `all.json` is cumulative, keyed `chapter:verse` in `rk_miss.json` order, fields explanation, confidence, reviewNote, model.
- Part 1: 1:1 to 8:29, 361 keys (356 high, 5 low).
- Part 2: 8:30 to 14:47, 360 keys (355 high, 5 low). Cumulative 721 (711 high, 10 low), rechecked against master e336dd3.

## How checked
Each file of 15 verses drafted by a writer agent from the Sanskrit (brief: batches/BRIEF.md), then a separate verifier agent (batches/VERIFY.md) checked every entry against the Sanskrit and chapter context, fixed faults, and set high (low only for corrupt Sanskrit). The thread re-ran batches/chkv.sh on every file (keys, 170-290 words, no nukta, no first person, no repeats, `check-hindi-register.mjs` = 0) and confirmed no key already exists on master.

## Data notes
- The book's colophons place it in the Skanda Purana (आवन्त्यखण्ड, रेवाखण्ड); the site title is "Revakhanda (Vayu recension)". Entries call it only रेवाखण्ड / नर्मदा-माहात्म्य.
- Verse 1 of most chapters starts with the previous chapter's colophon and the edition marker `र्क्व् अध्याय N`; entries say the previous chapter ends there (reviewNote "Colophon of chapter N-1 merged in").
- Many keys are half verses; entries say the sentence continues.
- Doubtful readings named in the text: 1:28 (अष्टलक्ष vs चतुर्लक्ष in 1:30), 1:43, 3:16 (मदप्रज्ञा = मन्दप्रज्ञा), 3:40 (सृष्टया), 5:17 (पुरम्), 5:24, 5:25 (line repeated), 6:3 (चन्द्रायुध = इन्द्रायुध), 6:5, 8:5 (पाक्षरूपं).

## Caveats (constants from batches/rk_hdr.txt)
HINSA, PHAL, VARNA, STRI, NARAK, ATMA (tirtha death, fire/water entry, fasting to death), NINDA, BALI.
- Part 2: PHAL on most phala verses; HINSA 9:37, 14:45-46; NINDA 9:43, 10:50, 10:69, 11:37; NARAK 10:52, 11:30, 11:32, 11:38, 12:7, 12:11; ATMA 10:64-65, 13:24-27, 13:33-35; VARNA 11:20, 11:28-30, 11:66, 12:12; BALI 13:10-13; STRI 14:29.
- Part 1: PHAL on many phala-shruti verses (1:15, 1:54, 2:50-52, 2:55, 3:18, 4:22-29, 4:32, 4:35, 4:37, 4:53-54, 6:17, 6:22, 6:24, 6:30, 6:39-40, 6:44-45, 7:27); ATMA+PHAL 4:31; VARNA 4:38, 5:14 (mleccha).

## Low confidence (corrupt Sanskrit)
Part 2: 10:13 (subject unclear), 10:35 (26,000 human years; relation to 100 divine years unstated), 11:36 (कलेन), 11:90 (third line corrupt), 12:10 (subject unstated).
Part 1: 3:38 (रामज्येष्ठाय), 6:28 (the seventeen are unnamed), 6:32 (two readings of कलुषत्वं नयति), 8:17 (broken grammar), 8:18 (numbers only).

## Sensitive entries to read first
Part 2: 10:69 (disability words as insults, read as figures of speech), 11:28-30 and 11:66 (varna food and birth rules), 13:24-35 (sages enter the river at pralaya, ATMA), 13:10-13 (fish eaten in famine), 14:20-23 (bhaga-linga etymologies, non-graphic), 14:45-46 (graphic dissolution), 11:23 (not a substitute for medical care), 9:32 (Shiva, not Vishnu, as source of Madhu-Kaitabha in this book).
Part 1: 5:30 (Shiva-Uma intimacy, one non-graphic sentence), 1:2 and 7:19-20 (iconographic body description, brief), 4:31 (death in the river), 2:52 and 4:26 (grave sins absolved), 2:33-36 (extreme ascetic practices, said plainly to be no advice), 5:14 (mleccha), 1:16 (one-eyed/blind metaphor).

## Outside quotations
Part 2: Gita 2.63 (8:39), 9.8 (9:5), 17.28 (11:10), 17.2 (11:12), 3.14 (11:79); Raghuvamsha 1.1 (9:8); first mantras of the Vedas and 'शं नो देवीरभिष्टय आपो' (11:67-68); Shatarudriya salutations (11:70). Part 1: 3:2 Purusha Sukta (RV 10.90.1); 2:55 'गङ्गे च यमुने चैव…' bathing prayer; 8:11 Gita 8.17. Verifiers confirmed them.

## Printed-Hindi mismatches
None possible: the site has no printed Hindi for this book.

## Part 3: 14:48 to 22:4, 360 keys (349 high, 11 low); checked against master b4b00ef
- Low (corrupt or ambiguous Sanskrit): 15:22, 15:37, 15:38, 16:9, 18:8, 19:4, 20:56, 20:78, 21:37, 21:63, 21:67
- Colophon entries: 15:1, 16:1, 17:1, 18:1, 19:1, 20:1, 21:1, 22:1
- HINSA: 15:9, 15:10, 15:11, 17:4
- PHAL: 16:23, 16:24, 19:60, 19:61, 20:69, 20:82, 21:3, 21:6, 21:9, 21:21, 21:25, 21:30, 21:31, 21:33, 21:34, 21:35, 21:36, 21:37, 21:38, 21:39, 21:40, 21:41, 21:42, 21:43, 21:44, 21:45, 21:46, 21:47, 21:48, 21:49, 21:50, 21:51, 21:54, 21:60, 21:61, 21:62, 21:63, 21:64, 21:65
- VARNA: 20:49, 20:50, 20:59
- STRI: 20:46, 21:50, 21:51
- NARAK: 19:39, 20:63, 20:64, 20:65, 20:67, 20:68
- ATMA: 21:38, 21:39, 21:40, 21:46, 21:47, 21:49, 21:50, 21:51
- NINDA: 19:38, 19:39
- BALI: 20:57
- Sensitive entries and readings to check first: see the Part 3 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.

## Part 4: 22:5 to 28:125, 360 keys (356 high, 4 low); checked against master 9c725df
- Low (corrupt or ambiguous Sanskrit): 28:55, 28:65, 28:93, 28:97
- Colophon entries: 23:1, 24:1, 25:1, 26:1, 27:1, 28:1
- HINSA: 22:19, 22:20, 22:21, 22:24, 22:25, 22:26, 22:27, 22:28, 24:2, 26:3, 26:4, 26:12, 26:13, 26:31, 26:33, 26:34, 26:35, 26:36, 26:37, 26:40, 26:41, 26:118, 28:23, 28:24, 28:25, 28:34, 28:35, 28:36, 28:37, 28:38, 28:39, 28:40, 28:41, 28:42, 28:43, 28:44, 28:45, 28:46, 28:47, 28:48, 28:49, 28:50, 28:51, 28:52, 28:53, 28:54, 28:55, 28:56, 28:57, 28:58, 28:59, 28:60, 28:61, 28:62, 28:63, 28:64, 28:65, 28:66, 28:67, 28:70, 28:71, 28:72, 28:73, 28:77, 28:78, 28:79
- PHAL: 22:35, 23:1, 23:2, 23:3, 23:4, 23:6, 23:7, 23:8, 23:9, 23:10, 23:12, 23:13, 23:14, 24:1, 24:3, 25:2, 25:3, 26:91, 26:94, 26:95, 26:96, 26:99, 26:101, 26:103, 26:104, 26:105, 26:106, 26:107, 26:108, 26:109, 26:110, 26:111, 26:112, 26:114, 26:115, 26:116, 26:117, 26:118, 26:119, 26:120, 26:121, 26:122, 26:123, 26:124, 26:125, 26:126, 26:127, 26:130, 26:132, 26:133, 26:163, 26:164, 26:165, 26:166, 26:167, 26:168, 28:112, 28:113, 28:117, 28:118, 28:119, 28:120
- VARNA: 26:101, 26:120, 26:143, 26:150, 27:3, 27:5, 28:68, 28:69
- STRI: 26:35, 26:54, 26:55, 26:81, 26:88, 26:91, 26:94, 26:95, 26:96, 26:106, 26:107, 26:124, 26:125, 26:162, 26:164, 26:165, 26:167, 26:168, 27:7, 27:8, 27:9, 27:10, 28:43, 28:49, 28:51, 28:52, 28:56, 28:57, 28:64, 28:65, 28:66, 28:67, 28:68, 28:69
- ATMA: 23:1, 23:2, 23:3, 23:4, 23:8, 23:9, 23:10, 23:13, 28:117, 28:118, 28:119, 28:120, 28:121, 28:122, 28:123, 28:124, 28:125
- Sensitive entries and readings to check first: see the Part 4 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.
