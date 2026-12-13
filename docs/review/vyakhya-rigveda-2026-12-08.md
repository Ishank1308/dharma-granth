# Rigveda (`rigveda`) व्याख्या: hand-over review note

Drafting thread: "Write Rigveda explanations". Publisher: "Complete explanations for all scriptures".

## Status
- Missing on master e336dd3 (rechecked b4b00ef): 10,517 of 10,531 mantras. Keys are RAW `mandala:sukta.mantra` (e.g. `10:1.3`); every raw key resolves to its own verse through `commentaryFor` (no raw duplicates; 287 normalized keys are ambiguous, which is harmless with raw keys). Stored per sukta like the existing `1-s1.json`.
- Order: mandala 10 first, down to 1 (suktas ascending), to stay clear of the other tool's in-order sweeps.
- `all.json` is cumulative, keyed in `batches/rv_miss.json` order, fields explanation, confidence, reviewNote, model. `parts.json` lists keys per part.
- Part 1: 10:1.1 to 10:35.11, 363 keys (342 high, 21 low).
- Part 2: 10:35.12 to 10:68.2, 360 keys (335 high, 25 low). Cumulative 723 (677 high, 46 low), rechecked against master 9c725df.
- Part 3: 10:68.3 to 10:95.9, 360 keys (352 high, 8 low). Cumulative 1,083 (1,029 high, 54 low), rechecked against master ba0d232.
- Part 4: 10:95.10 to 10:129.4, 360 keys (341 high, 19 low). Cumulative 1,443 (1,370 high, 73 low), rechecked against master ba0d232. Parts 1-4 are now on master (PR #578, 0c6d4b4).
- Part 5: 10:129.5 to 9:6.1, 360 keys (352 high, 8 low). Cumulative 1,803 (1,722 high, 81 low), rechecked against master 0c6d4b4. First part entering mandala 9 (9:1.1 onward).
- Part 6: 9:6.2 to 9:61.14, 360 keys (356 high, 4 low). Cumulative 2,163 (2,078 high, 85 low), rechecked against master 0c6d4b4.
- Part 7: 9:61.15 to 9:86.34, 360 keys (358 high, 2 low). Cumulative 2,523 (2,436 high, 87 low), rechecked against master 0c6d4b4.
- Part 8: 9:86.35 to 8:1.24, 360 keys (353 high, 7 low). Completes mandala 9 and opens mandala 8. Cumulative 2,883 (2,789 high, 94 low), rechecked against master c1cc2b1.
- Part 9: 8:1.25 to 8:14.14, 360 keys (351 high, 9 low). Cumulative 3,243 (3,140 high, 103 low), rechecked against master c1cc2b1.
- Part 10: 8:14.15 to 8:32.30, 360 keys (353 high, 7 low). Cumulative 3,603 (3,493 high, 110 low), rechecked against master 6d95be0.
- Part 11: 8:33.1 to 8:57.1, 360 keys (351 high, 9 low). Cumulative 3,963 (3,844 high, 119 low), rechecked against master 9d9dcf0.
- Part 12: 8:57.2 to 8:88.4, 360 keys (355 high, 5 low). Cumulative 4,323 (4,199 high, 124 low), rechecked against master 609cfda.
- Part 13: 8:88.5 to 7:16.4, 360 keys (358 high, 2 low); mandala 8 complete at 8:103.14, mandala 7 begins. Cumulative 4,683 (4,557 high, 126 low), rechecked against master 609cfda.
- Part 14: 7:16.5 to 7:58.6, 360 keys (358 high, 2 low). Cumulative 5,043 (4,915 high, 128 low), rechecked against master 615a36d.
- Part 15: 7:59.1 to 6:1.9, 360 keys (358 high, 2 low); mandala 7 complete at 7:104.25, mandala 6 begins. Cumulative 5,403 (5,273 high, 130 low), rechecked against master 756afef (no Rigveda change since parts 1-13 merged).
- Part 16: 6:1.10 to 6:41.3, 360 keys (356 high, 4 low). Cumulative 5,763 (5,629 high, 134 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 17: 6:41.4 to 6:71.1, 360 keys (360 high, 0 low). Cumulative 6,123 (5,989 high, 134 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 18: 6:71.2 to 5:41.14, 360 keys (360 high, 0 low); mandala 6 complete at 6:75.19, mandala 5 begins. Cumulative 6,483 (6,349 high, 134 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 19: 5:41.15 to 5:82.2, 360 keys (354 high, 6 low). Cumulative 6,843 (6,703 high, 140 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 20: 5:82.3 to 4:30.2, 360 keys (355 high, 5 low); mandala 5 complete at 5:87.9, mandala 4 begins. Cumulative 7,203 (7,058 high, 145 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 21: 4:30.3 to 3:7.6, 360 keys (360 high, 0 low); mandala 4 complete at 4:58.11, mandala 3 begins. Cumulative 7,563 (7,418 high, 145 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 22: 3:7.7 to 3:47.3, 360 keys (360 high, 0 low). Cumulative 7,923 (7,778 high, 145 low), rechecked against master 261b7d0 (no Rigveda change).
- Part 23: 3:47.4 to 2:19.5, 360 keys (360 high, 0 low; mandala 3 done, mandala 2 begins). Cumulative 8,283 (8,138 high, 145 low), rechecked against master 26eaa21 (no Rigveda change).
- Part 24: 2:19.6 to 1:13.10, 360 keys (360 high, 0 low; mandala 2 done, mandala 1 begins at 1:2.1, 1:1 already published). Cumulative 8,643 (8,498 high, 145 low), rechecked against master 26eaa21 (no Rigveda change).
- Part 25: 1:13.11 to 1:41.3, 360 keys (359 high, 1 low). Cumulative 9,003 (8,857 high, 146 low), rechecked against master 26eaa21 (no Rigveda change).

## How checked
Three model entries written by the thread (10:1.1-3); each file of 15 mantras drafted by a writer agent from the Sanskrit (batches/BRIEF.md), then a separate verifier agent (batches/VERIFY.md) checked every entry against the Sanskrit and the whole sukta, fixed faults and set high or low. The thread re-ran batches/chkv.sh on every file (keys, 170-290 words, no nukta, no first person, no repeats, `check-hindi-register.mjs` = 0), checked that no caveat text sits in a reviewNote, that no sentence repeats across files, and that no key already exists on master. Verifier corrections are listed in reports.txt.

## Data notes
- The site Hindi (on every mantra) was made for the site and is often loose. Entries follow the Sanskrit and say so in the reviewNote where it disagrees (e.g. 10:1.2, 10:1.4, 10:3.5, 10:4.6, 10:6.1, 10:6.3, 10:8.9, 10:11.5, 10:14.7, 10:17.4, 10:22.6, 10:27.24, 10:29.1, 10:30.13). The printed site Hindi is never rewritten.
- Many Rigveda words are genuinely obscure; entries say so and give the main reading.

## Caveats (constants from batches/rv_hdr.txt)
ABHICHAR, AUSHADH, STRI, KAMA, HINSA, VARNA, BALI, PHAL, and DASYU (Dasa/Dasyu/Pani never read as a race or present community).
- Part 16: HINSA 42 (6:5.4, 6.6, 8.5, 13.3, 16.34, 16.39, 16.48, 17.1, 17.3, 17.8-10, 18.3, 18.8-10, 18.13, 20.2, 20.4-7, 20.13, 22.6, 23.2, 25.4, 26.2-6, 27.4-6, 29.6, 30.4, 31.3-4, 32.3, 33.2-3, 39.2), DASYU 18 (6:13.3, 14.3, 16.15, 18.3, 20.4, 20.6, 20.10, 21.11, 22.10, 23.2, 24.8, 25.2, 26.5, 29.6, 31.4, 33.2-3, 39.2), PHAL 10 (6:2.4-5, 3.2, 5.5, 10.3, 13.4, 15.11, 17.15, 28.2-3), ABHICHAR 3 (6:16.28-29, 22.8), BALI 2 (6:16.47, 17.11), STRI 1 (6:27.8).
- Part 17: HINSA 17 (6:43.1, 44.14, 44.17, 46.4, 46.10, 46.11, 47.2, 47.21, 56.2, 57.3, 59.1, 60.1, 60.6, 61.1, 62.10, 63.10, 68.3); DASYU 11 (44.22, 45.24, 45.31, 47.21, 51.14, 53.3, 53.5-7, 60.6, 61.1); PHAL 11 (54.4, 60.1, 60.11, 64.6, 65.3-6, 68.5, 68.6, 70.3); ABHICHAR 6 (52.1-3, 61.3, 62.8, 62.9); AUSHADH 1 (50.7).
- Part 18: HINSA 42 (6:72.3, 73.2-3, 75.4, 75.7, 75.16; 5:2.9-10, 4.5-6, 14.4, 29.2-4, 29.6, 29.8-10, 30.4, 30.6-9, 31.4-5, 31.7, 32.1-8, 33.4, 34.2, 34.4-6, 35.5, 37.4-5); DASYU 13 (5:4.6, 7.10, 14.4, 29.10, 30.5, 30.7-9, 31.5, 31.7, 33.4, 34.6-7); PHAL 12 (5:2.12, 3.5, 4.11, 25.5-6, 28.2, 34.3, 34.5, 37.1-2, 37.4-5); ABHICHAR 4 (6:75.19; 5:2.6, 2.10, 3.7); AUSHADH 2 (6:74.2-3); BALI 2 (5:29.7-8); STRI 1 (5:30.9).
- Part 19: HINSA 2 (5:44.12, 48.3); DASYU 1 (70.3); PHAL 5 (42.8, 54.7, 77.2, 77.4, 79.4); ABHICHAR 2 (42.9-10); AUSHADH 5 (42.11, 53.14, 78.7-9); BALI 1 (43.7); STRI 1 (50.3).
- Part 20: HINSA 37 (5:83.2, 83.9; 4:3.14, 4.1, 4.4-5, 4.15, 5.4, 12.2, 16.7, 16.9, 16.12-13, 17.1, 17.3, 17.7, 17.10, 17.19, 18.7, 18.9, 18.11, 19.2-3, 19.8, 20.1, 21.10, 22.5, 23.7, 24.3-4, 24.10, 25.6-7, 26.3, 28.1, 28.3-4); DASYU 9 (4:16.9-10, 16.12-13, 17.14, 18.9, 25.7, 28.3-4); PHAL 14 (4:2.9, 4.6-7, 4.10, 8.6, 11.3, 12.1-3, 15.3, 24.6-7, 25.4-5); ABHICHAR 1 (4:4.5); BALI 1 (4:6.3).
- Part 21: HINSA 11 (4:30.5, 30.7, 30.14-15, 30.18, 30.21, 32.3, 38.8, 41.2, 41.4, 42.7); DASYU 7 (4:30.14-15, 30.21, 32.10, 38.1, 51.3, 58.4); PHAL 11 (4:31.8, 32.8, 35.6, 39.3, 41.2, 44.4, 50.7-9, 51.7; 3:2.11); BALI 1 (3:4.10).
- Part 22: HINSA 25 (3:12.6, 18.1-2, 29.9, 30.4, 30.8, 30.15-17, 31.8, 32.4, 32.6, 32.11-12, 33.6-7, 34.1, 34.3-4, 34.6-7, 34.9-10, 36.8, 47.2); DASYU 5 (3:12.6, 29.9, 34.1, 34.6, 34.9); PHAL 2 (3:10.3, 11.7); BALI 5 (3:21.1-5); STRI 2 (3:31.1-2).
- Part 23: HINSA 25 (3:47.4, 49.2, 53.11; 2:11.2, 11.5, 11.9-10, 11.18, 11.20, 12.3, 12.10-12, 13.8, 14.2-7, 15.1, 15.9, 17.6, 19.2, 19.4); DASYU 11 (3:49.2, 58.2; 2:11.2, 11.4, 11.18-19, 12.4, 12.10, 13.8-9, 15.9); PHAL 5 (3:53.7, 59.2, 59.9; 2:14.8, 19.5); ABHICHAR 1 (3:53.21); BALI 2 (2:3.10, 7.5).
- Part 24: HINSA 18 (2:19.6, 20.5-8, 22.2, 23.13, 24.2, 25.4, 30.3-5, 30.8-10; 1:4.8, 8.2, 11.7); DASYU 4 (2:20.6-8, 24.6); PHAL 11 (2:23.4, 25.1, 25.4-5, 26.3-4, 27.12-13, 27.15, 34.8, 35.7); ABHICHAR 1 (2:23.14); AUSHADH 6 (2:33.2, 33.4, 33.7, 33.12-13; 1:12.7).
- Part 25: HINSA 19 (1:23.9, 31.6, 32.1-7, 32.9, 32.11, 33.4, 33.7, 33.11-13, 36.8, 40.8, 41.3); DASYU 6 (1:32.11, 33.3-4, 33.7, 33.9, 36.18); PHAL 6 (1:27.6, 31.7, 31.15, 36.4, 40.4, 40.7); AUSHADH 5 (1:23.19-21, 24.9, 34.6); ABHICHAR 1 (1:39.10).
- Part 15: HINSA 35 (7:59.8, 82.6, 83.1-4, 83.6-9, 85.2-3, 92.4, 93.5, 94.12, 98.3-4, 99.4-5, 104.1-5, 104.7, 104.13, 104.16-22, 104.24-25), ABHICHAR 24 (7:59.8, 94.12, 104.1-5, 104.7-11, 104.14-25), PHAL 6 (7:60.11, 61.4, 82.7, 90.2, 100.1, 6:1.9), DASYU 2 (7:83.1, 99.4).
- Part 14: HINSA 33 (7:18.5, 18.7-9, 18.11-20, 18.24, 19.2, 19.4-5, 20.3, 21.4, 21.6, 23.3, 25.2, 28.3, 32.7, 32.25, 33.3, 33.5, 38.7, 48.2-3, 56.22, 58.4), PHAL 4 (7:16.10, 16.12, 20.2, 20.6), AUSHADH 4 (7:50.1-4), DASYU 3 (7:19.2, 19.4, 19.9), STRI 2 (7:18.22, 26.3), ABHICHAR 1 (7:21.5).
- Part 13: HINSA 29 (8:89.3-4, 90.5, 92.11, 93.2, 93.7, 95.9, 96.5, 96.7, 96.9, 96.13-15, 96.17-18, 98.6, 99.5-6, 100.2, 100.7, 100.12; 7:1.7, 5.3, 5.6, 6.3, 6.5, 8.4, 9.6, 15.13), DASYU 9 (8:96.15, 96.18, 97.2, 98.6; 7:5.3, 5.6, 6.3, 6.5, 9.2), PHAL 6 (8:99.4, 102.1, 103.4-5; 7:1.23, 5.8), ABHICHAR 2 (8:97.3, 7:1.13), AUSHADH 1 (7:8.6), STRI 1 (8:91.4), BALI 1 (7:2.10).
- Part 12: HINSA 18 (8:60.7, 60.20, 61.13, 62.8, 63.7, 64.1-2, 70.10-11, 73.18, 75.7, 75.10, 76.2-3, 76.11, 77.3, 77.5, 84.9), DASYU 8 (8:64.2, 66.10, 70.10-11, 73.18, 75.7, 76.11, 77.3), PHAL 3 (8:70.3, 70.14, 71.4), ABHICHAR 2 (8:60.20, 75.13), AUSHADH 2 (8:72.17, 79.2), STRI 1 (8:68.17), BALI 1 (8:69.15).
- Part 11: HINSA 48 (incl. refrain नभन्तामन्यके समे on 8:39.1-10, 40.1-11, 41.1-10 and 8:42.4-6), DASYU 6 (8:39.8, 40.6, 45.14, 50.8, 51.9, 56.3), STRI 5 (8:33.17-19, 46.33, 56.4), PHAL 2 (8:44.15, 46.24), AUSHADH 2 (8:48.5, 48.11). No DASYU on the patron name दस्यवे वृक (8:51.2, 55.1, 56.1-2) or on Balbutha the dasa donor (8:46.32).
- Part 10: PHAL 17, HINSA 16, AUSHADH 5 (8:18.8, 20.23, 20.25, 20.26, 22.10), DASYU 3 (8:24.27, 26.10, 32.2), ABHICHAR 2 (8:18.13-14, curses), STRI 1 (8:19.36).
- Part 9: HINSA 19, PHAL 6 (8:1.32, 2.13, 2.24, 4.6, 6.48, 7.35), DASYU 3 (8:5.31, 6.14, 14.14), AUSHADH 2 (8:9.6, 9.15), KAMA 1 (8:1.34), STRI 1 (8:2.42).
- Part 8: HINSA 15, DASYU 3 (9:88.4, 92.5, 111.2), PHAL 3 (9:98.4, 100.2, 114.1), KAMA 1 (9:112.4), AUSHADH 1 (8:1.12).
- Part 7: HINSA 21, PHAL 4 (9:66.27, 67.31-32, 80.2), STRI 3 (9:67.10-12, maidens as brides), DASYU 1 (9:73.5), AUSHADH 1 (9:85.1). ABHICHAR not used for praise that slays rakshasas (HINSA only).
- Part 6: HINSA 27, DASYU 4 (9:22.7 Panis, 9:41.1-2, 9:47.2), PHAL 1 (9:36.5). Simile-only lovers (9:32.5, 38.4, 56.3) carry no KAMA; epithets alone (vritraha, rakshoha) carry no HINSA.
- Part 5: HINSA 40, ABHICHAR 40, AUSHADH 20, PHAL 12, STRI 11, KAMA 9, DASYU 4.
- Part 4: HINSA 54, AUSHADH 16, PHAL 15, DASYU 15, ABHICHAR 10, STRI 7, VARNA 2, BALI 1.
- Part 3: HINSA 38, ABHICHAR 26, STRI 20, DASYU 9, KAMA 9, BALI 6, PHAL 4, VARNA 2 (10:71.9, 10:90.12), AUSHADH 1.
- Part 2: HINSA 33, DASYU 12, AUSHADH 11, KAMA 7, PHAL 7, ABHICHAR 3 (10:36.4, 36.9, 37.12), STRI 1 (10:40.10).
- Part 1: HINSA 21 (10:8.8-9, 10:18.9, 10:22.7-14, 10:23.2-5, 10:25.9, 10:27.1-6/10/22, 10:28.6-7, 10:29.8); DASYU 10:22.8, 10:23.2; KAMA 9 (Yami's verses in 10.10, 10:30.5-6); STRI 10:18.7, 10:18.8, 10:27.10-12, 10:34.4; BALI 10:16.4, 10:16.7, 10:27.2, 10:27.17, 10:28.3; PHAL 7 (10:11.7, 10:14.14, 10:15.7, 10:15.11, 10:18.10, 10:21.6, 10:28.2); AUSHADH 10:9.5-7; ABHICHAR 10:28.11.

## Low confidence (Sanskrit too obscure to construe with certainty; each entry says what is uncertain)
Part 16: 6:16.18, 6:20.8, 6:20.11, 6:35.5.
Part 17: none.
Part 18: none.
Part 19: 5:44.2, 5:44.4, 5:44.11, 5:50.4, 5:52.12, 5:74.4.
Part 20: 4:2.18, 4:17.15, 4:21.6, 4:21.7, 4:24.9.
Part 21: none.
Part 22: none.
Part 23: none.
Part 24: none.
Part 25: 1:33.15 (source damaged: तुग्सु, चक्चि).
Part 15: 7:60.9, 7:88.2.
Part 14: 7:18.10, 7:20.7.
Part 13: 8:97.12, 8:99.3.
Part 12: 8:62.9, 8:63.9, 8:69.13, 8:72.4, 8:74.10.
Part 11: 8:33.19, 8:34.3, 8:40.9, 8:45.27, 8:45.38, 8:46.16, 8:46.27, 8:46.28, 8:47.6.
Part 10: 8:17.13, 8:17.15, 8:19.37, 8:23.3, 8:24.30, 8:25.20, 8:31.9.
Part 9: 8:2.14, 8:2.42, 8:4.8, 8:5.36, 8:5.38, 8:6.20, 8:6.25, 8:7.26, 8:13.20.
Part 8: 9:97.8, 9:97.52, 9:97.53, 9:97.54, 9:98.9, 9:102.2, 8:1.11.
Part 7: 9:67.30, 9:68.5.
Part 6: 9:10.8, 9:15.6, 9:21.5, 9:52.3.
Part 5: 10:132.4, 132.5, 132.7, 135.6, 136.7, 139.4, 144.3, 171.3.
Part 4: 10:99.5, 99.9, 100.12, 101.12, 102.11, 105.1-5, 105.9, 106.5-8, 109.3, 111.7, 115.6, 117.8.
Part 3: 10:73.2, 10:74.1 (corrupt word), 10:92.3, 10:93.5, 10:93.8, 10:93.9, 10:93.13, 10:95.3.
Part 2: 10:40.10, 10:46.6, 10:48.10, 10:52.3, 10:55.4, 10:59.10, 10:62.10, and 18 keys of 10.61 (Nabhanedishtha hymn, notoriously obscure): 61.1-3, 61.5-6, 61.8-13, 61.17, 61.20-21, 61.23-26.
Part 1: 10:5.5, 10:8.3, 10:11.6, 10:12.3, 10:14.16, 10:18.14, 10:22.14, 10:23.4, 10:27.7, 10:27.11, 10:27.19, 10:27.20, 10:27.23, 10:29.1, 10:29.4, 10:31.4, 10:31.5, 10:31.9, 10:31.10, 10:31.11, 10:32.4.

## Sensitive entries to read first
Part 16: 6:16.10 and 16.13 (Samaveda opening verse; Atharvan and the lotus, tradition only), 6:16.47 and 17.11 (BALI), 6:18-20 and 26-27 (Divodasa/Indra battles; named foes as figures of the story; Dasa/Dasyu as poles), 6:20.10 (दासीः = forts), 6:22.10 (Arya foes beside Dasa foes), 6:27.8 (वधूमतो, STRI), 6:28 (cows hymn; 28.4 no BALI). Site Hindi departures: 6:14.1, 15.12, 18.7, 19.9, 19.10, 22.2, 25.7, 26.4, 30.3, 31.4-5.
Part 17: 6:45.31 (Bribu, a giver at the head of the Panis), 6:47.21 (कृष्णा = darkness, never skin colour), 6:52.1-3 (curses, restraint framing), 6:55.4-5 and 58.4 (Pushan kin words as sky images), 6:60.6 (Arya and Dasa foes both struck), 6:61.3 (poison reading by accent), 6:61.14 (वेश्या = neighbourliness), 6:48.17-18 and 6:66.5, 67.7, 67.11 (obscure, hedged).
Part 18: 6:75.16 and 75.19 (weapons hymn: arrow, imprecation), 5:2.4 and 2.7 (grey women riddle; Shunahshepa freed), 5:28.1 (Vishvavara, woman seer by tradition), 5:29.7-8 (BALI), 5:30.7-9 (Namuchi; STRI), 5:34.4-5 and 35.5 (severe wording), 5:40.5-9 (Svarbhanu eclipse story).
Part 19: 5:44.1-13 (hardest hymn; 44.10-12 seer-name hedge unchecked), 5:43.7 (BALI), 5:50.3 (STRI), 5:61.3-9 (Shashiyasi; childbirth simile), 5:78.7-9 (safe-birth prayer), 5:77.4 (DASYU removed), 5:82.1 (Gayatri resemblance).
Part 20: 4:4.1-15 (rakshas-burning hymn; ABHICHAR 4.5), 4:6.3 (BALI), 4:16.13 and 17.14 (कृष्ण = darkness), 4:18.12-13 (Indra's birth; cry of need), 4:18.3 (site Hindi reversed), 4:24.9-10 (buying Indra for ten cows), 4:25.6-7, 4:28.3-4 (Dasyus; दासी adjective).
Part 21: 4:30.8-11 (Indra and Ushas's cart: sky myth), 4:30.18 (Aryas among foes), 4:39.6 (puja tradition sentence), 4:40.5 (हंसः शुचिषत्), 4:50.7-9 (king and priest), 4:57.6-7 (सीता the furrow), 4:58.3 (चत्वारि शृङ्गा), 3:3.1 (source slip), 3:4.10 (BALI).
Part 22: 3:21.1-5 (BALI, fat and ghee drops), 3:31.1-2 (inheritance verses, STRI), 3:34.9 (आर्यं वर्णम्: neither caste nor skin colour), 3:12.6 (दासपत्नीः), 3:18.1-2 (HINSA on prayers to burn foes: judgement call), 3:30.5 and 38.8 (site Hindi wrong), 3:33 (Vishvamitra and the rivers).
Part 23: 3:53.21-24 (Vasishtha imprecation verses; only 53.21 curses in its own words), 3:53.14 (Kikata), 3:53.4 and 53.6 (STRI dropped: wife honoured as the home), 3:54.8 (एकम्, both readings), 3:57.1 and 3:55.19 (site Hindi wrong), 2:12.4 (दास वर्ण: neither caste nor skin colour), 2:12.5 (the doubter), 2:15.4 (site Hindi says dasyus; Sanskrit names no one), 2:13.8, 2:13.10 (obscure), 2:3.10 and 2:7.5 (BALI).
Part 24: 2:23.1 (गणानां त्वा: Brahmanaspati, later Ganesha), 2:23.4 (मन्युमीः read as allayer of anger, as the site Hindi), 2:22.4 (site Hindi says a god-hater was slain; Sanskrit releases life with the waters), 2:20.6-8 (DASYU, कृष्ण = darkness), 2:29.1 (secret-birth simile; site Hindi adds blame), 2:32.4-8 (prayers for children), 2:33 (Rudra's medicines, AUSHADH), 2:34.9 (HINSA dropped: protection prayer), 2:42-43 (bird omens), 1:8.2 (HINSA for fist-blows: judgement call), 1:10.2, 1:12.5 (ABHICHAR dropped).
Part 25: 1:22.17-20 (Vishnu's strides; Vamana link marked later), 1:23.22 (waters carry away wrong: no licence), 1:24.12-13 and 1:24.15 (Shunahshepa: prayer for release), 1:25.1-2 (Varuna), 1:27.13 (great and small), 1:32 (Vritra hymn; HINSA only where a verse narrates the strike; 1:32.9 Danu non-graphic), 1:33 (Dasyu passage), 1:21.5, 1:35.10, 1:36.20 (ABHICHAR dropped: prayers against demons), 1:39.10 (ABHICHAR added), 1:30.16 and 1:31.16 (site Hindi differs).
Part 15: 7:59.12 (त्र्यम्बकं यजामहे; Mahamrityunjaya as later tradition only), 7:66.16 (पश्येम शरदः शतं), 7:83 (ten kings, Dasa and Arya as poles), 7:86 (Vasishtha's confession; 86.6 सुरा not soma), 7:89 (house of clay, gentle), 7:99.4 (Dasa Vrishashipra), 7:103 (frogs hymn, no mockery of any community), 7:104 (curses against yatudhanas; 104.14-15 seer's oath; female demons are not women). Site Hindi departures: 7:60.1, 61.4-5, 62.1, 62.4, 65.3, 66.6, 66.10, 67.7, 68.7, 70.4, 72.1, 82.2, 83.2, 85.1, 101.3, 104.6.
Part 14: 7:18 (battle of the ten kings; tribes of that age, not any present people; 18.14 number hedged; 18.22 वधूमन्ता STRI), 7:19.8 (Turvasha, Yadu), 7:21.5 (शिश्नदेवाः, no link to any later or present worship), 7:26.3 (one husband many wives simile, STRI), 7:33.10-13 (Vasishtha birth myth, non-graphic), 7:35 (शं नो peace hymn), 7:41.1 (प्रातरग्निं morning prayer), 7:50 (poison charm, AUSHADH), 7:55.5-8 (sleep charm, three readings hedged). Site Hindi departures: 7:18.8, 18.10, 18.21, 18.23, 19.10, 22.6, 24.2, 26.3, 27.2, 28.1, 32.14, 32.19, 32.21, 35.2, 40.1, 44.2, 44.5, 45.2, 50.4, 51.2.
Part 13: 8:91.1-7 (Apala, told with dignity; STRI on 91.4), 8:96.13-15 (dark figure कृष्ण, not Krishna of the Gita), 8:100.3-4 (doubt that Indra exists, and his answer), 8:101.15-16 (cow as Aditi, reverent, no modern comment), 7:4.7-8 (adoption lines, no judgement on adopted children), 7:5.3, 5.6, 6.3, 6.5 (Arya/Dasyu as poles, never peoples or skin colour), 7:2.9 (son prayer), 7:12.3 (cites RV 1.164.46). Site Hindi departures: 8:92.18, 93.17, 93.24, 93.31, 95.5, 96.10, 96.19, 97.3, 98.3-4, 101.8, 101.16, 7:4.9, 7:8.4.
Part 12: 8:58.2 (one Agni kindled in many places, kept plain), 8:68.17 (वधूमतः, women possibly among gifts, STRI), 8:69.15 (buffalo cooking or cloud, BALI), 8:70.10-11 (dasa, no warrant against other beliefs), 8:73.18 (कृष्णया विशा, never skin colour), 8:66.10 (बेकनाटान्, no trade or community), 8:77.5 (ब्रह्मभ्यः = priest-poets, no VARNA), 8:77.10 (Vishnu, buffaloes, boar Emusha, myth), 8:85.3 (seer Krishna Angirasa, not Krishna of the Gita). Site Hindi departures: 8:62.5, 65.9, 66.10, 68.9, 68.14, 69.10, 70.2, 72.4, 73.9, 73.18, 74.4, 74.10, 75.13, 76.8, 77.10, 79.9, 83.7-9, 86.1, 86.4.
Part 11: 8:33.17-19 (gender verses, STRI; 33.19 low), 8:46.33 and 8:56.3-4 (danastuti with women/dasas among gifts), 8:51.9 (आर्यो दासः, read as poles not ethnic), 8:39-42 refrain (HINSA), 8:40.10-11 (अण्डानि, non-graphic), 8:45.15 and 8:45.23 (no-licence lines), 8:48 (soma hymn, consistent with published 48.3), 8:43.11 (उक्षान्न/वशान्न, no BALI), 8:37.5 (quotes Gita 9.22), 8:38.6 (cites 3.62.10). Site Hindi departures: 8:34.3, 34.16, 35.1, 37.6, 45.31, 46.31, 53.2, 53.6.
Part 10: 8:19.36-37 (Trasadasyu's gifts incl. women, STRI), 8:18.13-14 (curses, ABHICHAR), 8:21.14 (surā), 8:21.15 (अमाजुरो simile), 8:16.6 (आर्यन्ति, not ethnic), 8:32.16 (ब्रह्मणाम् = priest-poets), 8:31.5-9 (married couple worshipping together), 8:29 (riddle hymn); site Hindi departures at 8:17.13, 17.15, 18.19, 19.10, 19.37, 22.15, 30.2, 31.7, 32.3.
Part 9: 8:1.30-34 (danastuti; 8:1.34 Asanga and Shashvati, modest, KAMA), 8:2.12 (surā compared, soma set apart), 8:2.42 (two women given, STRI, low), 8:5.31 (दासीः), 8:5.37-39 (Kashu's gifts; 'दश राज्ञः', 'चर्मम्नाः' say nothing about any group), 8:6.14 and 8:14.14 (DASYU), 8:14.13 (Namuchi, plain), 8:3.21-24, 8:4.19-21, 8:6.46-48 (danastutis); site Hindi departures at 8:4.17, 6.5, 8.13, 8.19, 10.2, 11.4, 12.15, 12.27, 13.11.
Part 8: 9:112 (the many callings, gentle humour; 112.4 brief bawdy line, KAMA), 9:113.7-11 (deathless world), 9:96.5-6 (ब्रह्मा as the priest of the rite), 9:101.1 and 101.13 (dog driven from the soma, read plainly), 9:88.4, 92.5, 111.2 (DASYU), 9:97.52-54 (names and gifts, low), 8:1.11 (Kutsa, Etasha, low), 8:1.12 (mending a joint, AUSHADH); site Hindi departures at 9:86.36-37, 96.8, 97.1, 97.40, 97.57, 98.9, 101.12-13, 108.4, 8:1.10-11.
Part 7: 9:67.10-12 (Pushan refrain asking for maidens, STRI), 9:73.5 and 73.8 (dark covering = darkness, अव्रत = the impious, never a people), 9:63.5 and 63.14 (आर्य), 9:63.24 (site Hindi देवविरोधी harsher than अदेवयु), 9:83.1 (पवित्रं ते विततम्, inner reading labelled), 9:66.19-21 (Agni verses in a Soma hymn), 9:67.31-32 (Pavamani promise, PHAL), 9:86.32 (जनीनां पति); site Hindi departures at 9:62.24, 63.11, 65.14, 66.25, 67.30, 68.3, 71.2, 72.9, 82.2, 82.5, 85.3.
Part 6: 9:41.1-2 (कृष्णा त्वच्, read only as darkness; DASYU), 9:61.2 (Divodasa, Shambara, Turvasha, Yadu: both readings, no present community), 9:22.7 (Panis), 9:58.3-4 (danastuti), 9:52.3; site Hindi departures noted at 9:8.3, 9:9.7, 9:16.1, 9:24.4, 9:32.1, 9:36.6, 9:47.4, 9:51.4, 9:58.2, 9:59.4.
Part 5: 10:145.1-6 (co-wife charm, ABHICHAR+STRI/KAMA), 10:159.1-6 (Shachi's charm over co-wives, KAMA/ABHICHAR), 10:162.1-6 (charm against a womb-harming demon, non-graphic, ABHICHAR), 10:183-184 (conception and childbirth, kept modest, KAMA), 10:131.4-5 (sura and Namuchi, both Sautramani readings), 10:191.2-4 (concord hymn), 10:166 (rival-slaying, ABHICHAR+HINSA), 10:142.1 (seer named per the Anukramani, from memory), 10:175.3 (site Hindi 'upper stones' corrected to lower stone in the note).
Part 4: 10:95.14 (wish for self-destruction; gentle line to talk to someone trusted), 10:95.15 (Urvashi's line on women, STRI), 10:99.3 (shishnadeva, HINSA+DASYU), 10:101.12, 102.4-5 (bodily terms, no detail), 10:107.9-10 (bride and maiden among a giver's rewards, STRI+PHAL), 10:109.x (Brahmajaya, VARNA 109.3-4), 10:117.4-6 (generosity; Gita 3.13), 10:121 (Hiranyagarbha, both readings of kasmai), 10:125 (Vak), 10:129.2-4 (Nasadiya, continues the published 129.1/129.6).
Part 3: 10:90.12 (Purusha varna verse, VARNA; both readings; Gita 4.13 quoted exactly), 10:90.15-16 (Purusha as victim, symbolic, BALI); 10:86.x (Vrishakapi: 86.6, 86.7, 86.16-17 explicit, kept short and non-graphic, KAMA); 10:85.x (Surya's wedding; 85.13 cows driven or slain; 85.28-30 kritya garment, ABHICHAR; STRI on 85.38-46 where status is stated); 10:87.x (rakshas-slaying, ABHICHAR+HINSA, yatudhanas not any people); 10:95.4-9 (Pururavas-Urvashi, KAMA/STRI); 10:71.9 (VARNA); 10:83-84 (Manyu, HINSA/DASYU).
Part 2: 10:61.5-7 (father-daughter cosmogonic myth: brief, non-graphic, KAMA, said to be no model of conduct); 10:62.10 (two dasas among the gifts, DASYU); 10:40.2, 40.9-11 (Ghosha marriage passages, KAMA/STRI); 10:38.3, 43.8, 47.4, 48.2, 49.3-7, 54.1, 55.8, 60.6, 67.6 (Dasa/Dasyu/Pani, DASYU); 10:38.5 (coarse image named briefly); 10:59.8-60.12 (healing charms, AUSHADH); site Hindi departures 10:66.9, 67.11, 68.2, 60.3, 59.5, 55.5, 40.10.
Part 1: 10:18.7-8 (widow verses: only wives with living husbands; the agre/agneh misreading named and rejected; 10.18.8 calls the widow back to the living; no sanction of sati); 10:10.1-14 (Yama-Yami dialogue, non-graphic, Yama's refusal on dharma explicit); 10:13.4 (Yama chooses death); 10:22.8, 10:23.2 (Dasyu/Dasa); 10:27.10-12 (women, marriage riddles); 10:28.11 (curse on scoffers); 10:34.4, 10:34.11, 10:34.14 (gambler's wife, vrishala not a caste insult); 10:16.4, 10:16.7 (goat, cow covering at cremation).

## Outside quotations
Part 4: 10:117.6 quotes Gita 3.13; 10:114.5 cites RV 1.164.46 'एकं सद्विप्रा बहुधा वदन्ति'; 10:102.12 cites Kena 'चक्षुषश्चक्षुः'. Part 3: 10:90.12 quotes Gita 4.13 'चातुर्वर्ण्यं मया सृष्टं गुणकर्मविभागशः'. Part 2: 10:61.14 names the Gayatri (3.62.10). Part 1: 10:13.1 notes that the mantra also appears in the Shvetashvatara Upanishad (शृण्वन्तु विश्वे अमृतस्य पुत्राः). No other outside quotation.

## Printed-Hindi mismatches
See Data notes; reviewNotes name each one.
