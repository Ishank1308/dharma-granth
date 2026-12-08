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

## Part 5: 28:126 to 39:31, 360 keys (356 high, 4 low); checked against master ba0d232
- Low (corrupt or ambiguous Sanskrit): 29:41, 29:46, 34:8, 37:16
- Colophon entries: 29:1, 30:1, 31:1, 32:1, 33:1, 34:1, 35:1, 36:1, 37:1, 38:1, 39:1
- HINSA: 37:3, 37:4
- PHAL: 28:126, 28:127, 28:128, 28:131, 28:132, 28:135, 28:136, 28:140, 28:142, 29:23, 29:24, 29:25, 29:26, 29:27, 29:28, 29:29, 29:30, 29:31, 29:32, 29:33, 29:35, 29:37, 29:38, 29:39, 29:40, 29:41, 29:47, 30:7, 30:8, 30:9, 30:10, 31:1, 31:5, 31:6, 32:1, 32:22, 32:23, 32:24, 32:25, 33:43, 33:44, 33:45, 33:46, 34:18, 34:19, 34:20, 34:21, 34:22, 34:23, 34:24, 35:26, 35:27, 35:28, 35:29, 35:30, 35:31, 36:17, 36:18, 36:19, 37:10, 37:15, 37:16, 37:17, 37:18, 37:19, 37:20, 37:21, 37:22, 38:21, 38:57, 38:59, 38:69, 38:70, 38:71, 38:72, 38:73, 38:74, 38:75, 38:77, 39:1, 39:18, 39:25, 39:26
- VARNA: 33:15, 38:18, 38:19, 38:20, 38:21, 38:55, 38:61, 38:62, 38:63, 38:64
- STRI: 33:33, 33:39, 38:15, 38:17, 38:31, 38:32, 38:33, 38:34, 38:35, 38:36, 38:37, 38:38, 38:39, 38:40
- NARAK: 31:9
- ATMA: 28:126, 28:127, 28:128, 28:132, 29:29, 29:30, 29:31, 29:32, 29:33, 30:5, 30:10, 33:44, 33:45, 34:19, 34:20, 34:21, 34:22, 34:23, 35:30, 37:18, 37:19, 38:74, 38:75
- Sensitive entries and readings to check first: see the Part 5 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.

## Part 6: 39:32 to 48:56, 360 keys (351 high, 9 low); checked against master ba0d232
- Low (corrupt or ambiguous Sanskrit): 41:5, 41:29, 42:28, 43:4, 43:9, 43:27, 44:14, 44:26, 48:37
- Colophon entries: 40:1, 41:1, 42:1, 43:1, 44:1, 45:1, 46:1, 47:1, 48:1
- HINSA: 42:41, 42:43, 42:59, 43:14, 46:28, 46:33, 46:34, 46:35, 46:36, 47:8, 47:9, 47:10, 47:16, 47:18, 47:20, 48:2, 48:3, 48:4, 48:5, 48:9, 48:10, 48:12, 48:13, 48:26, 48:28, 48:31, 48:37, 48:38, 48:39, 48:44, 48:45, 48:46, 48:47, 48:48, 48:49, 48:50, 48:51, 48:52, 48:53, 48:54, 48:55, 48:56
- PHAL: 39:34, 39:36, 39:38, 40:18, 40:19, 40:20, 40:21, 40:22, 40:23, 40:25, 40:26, 41:22, 41:23, 41:24, 41:25, 41:26, 41:27, 41:28, 41:29, 42:70, 42:71, 42:72, 42:74, 43:2, 43:4, 43:5, 43:6, 43:7, 43:8, 43:9, 43:10, 43:13, 43:15, 43:16, 43:28, 43:29, 43:31, 44:5, 44:6, 44:7, 44:10, 44:11, 44:20, 44:21, 44:22, 44:25, 44:26, 44:28, 44:31, 44:32, 44:33, 44:34
- VARNA: 43:11, 43:12, 43:13, 43:14, 43:16, 43:17, 43:20
- STRI: 42:5, 42:6, 42:8, 46:26, 48:11
- NARAK: 43:17, 43:20, 43:21, 43:22, 43:23
- ATMA: 40:20, 40:21, 40:22, 40:23, 42:72, 43:5, 43:10, 43:11, 43:12, 43:13, 43:14, 43:15, 43:16, 43:17, 43:18, 43:19, 45:12
- Sensitive entries and readings to check first: see the Part 6 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.

## Part 7: 48:57 to 55:31, 360 keys (354 high, 6 low); checked against master 9014557
- Low (corrupt or ambiguous Sanskrit): 49:15, 49:17, 49:48, 50:34, 55:15, 55:20
- Colophon entries: 49:1, 50:1, 51:1, 52:1, 53:1, 54:1, 55:1
- HINSA: 48:57, 48:58, 48:59, 48:60, 48:61, 48:62, 48:66, 48:67, 48:68, 48:69, 48:70, 48:71, 48:72, 48:73, 48:74, 48:75, 48:76, 48:77, 49:1, 49:3, 49:4
- PHAL: 49:18, 49:20, 49:34, 49:35, 49:38, 49:39, 49:42, 49:43, 49:44, 49:45, 49:48, 50:12, 50:18, 50:19, 50:20, 50:21, 50:22, 50:23, 50:24, 50:26, 50:32, 50:33, 50:38, 51:2, 51:7, 51:9, 51:12, 51:14, 51:15, 51:22, 51:23, 51:24, 51:25, 51:26, 51:27, 51:28, 51:29, 51:37, 51:38, 51:43, 51:47, 51:48, 51:49, 51:50, 51:57, 51:58, 51:59, 51:60, 51:62, 53:2, 54:33, 54:34, 55:18, 55:23, 55:24, 55:25, 55:26, 55:27, 55:28, 55:30, 55:31
- VARNA: 49:37, 49:47, 49:48, 50:3, 50:4, 50:5, 50:6, 50:8, 50:9, 50:10, 50:34, 50:43, 50:44, 50:45, 51:12, 51:21, 51:55, 51:57, 53:40, 53:41, 54:24, 54:26
- STRI: 50:6, 50:26, 50:30, 50:31, 50:33, 54:38
- NARAK: 50:34, 50:43, 50:45
- ATMA: 51:62, 53:34, 53:35, 54:2, 55:3, 55:7, 55:28
- Sensitive entries and readings to check first: see the Part 7 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.

## Part 8: 55:32 to 66:5, 360 keys (355 high, 5 low); checked against master 0c6d4b4
- Low (corrupt or ambiguous Sanskrit): 55:40, 59:5, 60:67, 64:3, 65:6
- Colophon entries: 56:1, 57:1, 58:1, 59:1, 60:1, 61:1, 62:1, 63:1, 64:1, 65:1, 66:1
- HINSA: 61:3, 62:1, 62:2, 62:3, 62:4, 62:6, 63:3, 65:3
- PHAL: 55:32, 55:33, 55:34, 55:35, 55:36, 55:37, 55:38, 55:39, 55:40, 56:8, 56:11, 56:12, 56:37, 56:39, 56:40, 56:41, 56:43, 56:47, 56:50, 56:51, 56:73, 56:75, 56:116, 56:118, 56:119, 56:120, 56:121, 56:122, 56:123, 56:125, 56:126, 57:14, 57:25, 57:26, 57:31, 58:15, 58:16, 58:17, 58:18, 58:19, 58:20, 58:21, 58:22, 58:23, 58:24, 59:1, 59:3, 59:4, 59:5, 59:6, 59:7, 59:8, 59:9, 59:10, 59:11, 59:12, 59:13, 59:14, 60:2, 60:29, 60:33, 60:38, 60:39, 60:40, 60:41, 60:43, 60:54, 60:59, 60:60, 60:64, 60:66, 60:68, 60:69, 60:70, 60:71, 60:75, 60:76, 60:78, 60:79, 60:80, 60:81, 60:82, 60:83, 60:84, 60:85, 61:1, 61:4, 61:5, 61:6, 61:7, 61:8, 61:10, 62:7, 62:13, 62:15, 62:16, 62:17, 62:18, 62:21, 62:22, 62:23, 63:7, 63:8, 63:9, 64:2, 64:3, 64:4, 65:9, 65:11
- VARNA: 60:33, 62:12, 63:6, 65:8
- STRI: 56:20, 56:21, 56:22, 56:23, 56:24, 56:25, 56:26, 56:51, 56:55, 56:80, 56:120, 56:131, 60:78
- NARAK: 57:21, 60:29, 60:32
- ATMA: 55:33, 56:126, 56:129, 56:130, 56:131, 57:16, 57:17, 57:18, 57:19, 57:21, 57:27, 57:28, 57:29, 57:30, 57:31, 58:4, 58:5, 58:6, 58:7, 58:8, 58:9, 58:10, 58:11, 58:12, 58:13, 59:14, 60:40, 60:61, 60:62, 60:63, 60:64, 62:14, 62:15, 62:16, 62:17, 62:18, 63:9
- BALI: 56:102
- Sensitive entries and readings to check first: see the Part 8 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.

## Part 9: 66:6 to 83:9, 360 keys (351 high, 9 low); checked against master 0c6d4b4
- Low (corrupt or ambiguous Sanskrit): 67:17, 67:43, 67:44, 67:60, 67:77, 72:5, 72:47, 75:4, 78:4
- Colophon entries: 67:1, 67:99, 68:1, 69:1, 70:1, 71:1, 72:1, 73:1, 74:1, 75:1, 76:1, 77:1, 78:1, 79:1, 80:1, 81:1, 82:1, 83:1
- HINSA: 67:18, 67:22, 67:23, 67:25, 67:26, 67:27, 67:33, 67:41, 67:46, 67:47, 67:59, 67:60, 67:64, 67:96, 83:4, 83:6, 83:8, 83:9
- PHAL: 66:6, 66:8, 66:9, 67:67, 67:68, 67:99, 67:100, 67:101, 67:102, 67:103, 67:104, 67:105, 67:106, 68:1, 68:2, 68:3, 68:6, 68:7, 68:8, 68:9, 68:10, 68:11, 69:14, 69:15, 69:16, 70:2, 70:3, 70:4, 71:3, 71:4, 72:6, 72:41, 72:43, 72:49, 72:50, 72:51, 72:52, 72:56, 72:57, 72:58, 72:59, 72:62, 72:64, 72:65, 73:7, 73:8, 73:12, 73:13, 73:14, 73:15, 73:21, 73:22, 73:23, 74:1, 74:2, 74:3, 74:4, 74:5, 75:4, 75:5, 76:24, 77:3, 77:4, 77:5, 77:7, 78:18, 78:19, 78:20, 78:22, 78:23, 78:27, 78:28, 78:32, 79:1, 79:2, 79:3, 79:4, 79:5, 79:7, 80:8, 80:9, 80:10, 80:11, 81:3, 81:5, 81:7, 81:8, 82:3, 82:4, 82:6, 82:7, 82:8, 82:9, 82:10, 82:11, 82:12, 82:13, 82:15, 83:1
- VARNA: 67:104, 68:4, 68:5, 68:6, 69:8, 69:9, 72:44, 72:45, 72:46, 72:47, 72:48, 73:9, 73:11, 73:20, 75:4, 76:15, 76:16, 76:17, 76:18, 76:19, 76:20, 76:22, 82:7
- STRI: 66:6, 66:8, 67:8, 67:9, 67:61, 67:62, 67:77, 67:84, 67:87, 67:88, 67:90, 67:92, 72:54, 76:18, 78:29
- NARAK: 67:103, 72:16
- ATMA: 67:10, 67:89, 80:9, 80:10, 81:7, 82:3
- Sensitive entries and readings to check first: see the Part 9 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.

## Part 10: 83:10 to 90:70, 360 keys (354 high, 6 low); checked against master c1cc2b1
- Low (corrupt or ambiguous Sanskrit): 83:48, 83:78, 85:70, 87:4, 89:3, 90:15
- Colophon entries: 84:1, 85:1, 86:1, 87:1, 88:1, 89:1, 90:1
- HINSA: 83:10, 83:11, 83:12, 83:15, 83:24, 83:27, 84:2, 84:3, 84:9, 85:19, 90:2, 90:6, 90:32, 90:33, 90:34, 90:39, 90:40, 90:41, 90:46, 90:48, 90:49, 90:50, 90:51, 90:52, 90:53, 90:54, 90:55, 90:56, 90:57, 90:58, 90:59, 90:60, 90:61, 90:62, 90:63, 90:64, 90:65, 90:66, 90:67, 90:70
- PHAL: 83:17, 83:18, 83:28, 83:33, 83:64, 83:76, 83:78, 83:79, 83:84, 83:85, 83:88, 83:100, 83:115, 83:116, 83:117, 83:118, 84:11, 84:13, 84:17, 84:18, 84:19, 84:24, 84:30, 84:32, 84:33, 84:34, 84:35, 84:38, 84:40, 84:41, 84:42, 84:47, 84:48, 84:49, 85:1, 85:25, 85:36, 85:51, 85:52, 85:63, 85:73, 85:74, 85:75, 85:78, 85:79, 85:80, 85:81, 85:84, 85:85, 85:88, 85:89, 85:90, 85:91, 85:95, 85:97, 85:98, 85:99, 86:14, 86:15, 87:3, 87:5, 88:1, 88:4, 88:5, 88:6, 88:7, 89:1, 89:5, 90:5
- VARNA: 83:96, 83:97, 83:98, 83:99, 83:101, 83:114, 83:116, 83:117, 85:69, 85:70, 85:71, 85:72
- STRI: 83:98, 83:99, 85:69, 85:80
- NARAK: 88:4, 88:5
- ATMA: 83:80, 83:81, 83:82, 83:83, 83:84, 83:85, 83:86, 83:87, 83:88, 85:56, 85:57, 85:58, 85:59, 85:60, 85:61, 85:62, 85:63
- Sensitive entries and readings to check first: see the Part 10 writer and verifier reports in reports.txt; every flagged entry also has a reviewNote.
