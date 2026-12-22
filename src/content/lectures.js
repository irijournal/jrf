/* Video lectures on YouTube for UGC NET History (Paper 2) and Paper 1.
   Every playlist and video id below was found on youtube.com through web search in December 2026;
   none is made up. Lengths change when creators add videos, so counts are editable in the app.
   Shape: section { id, n (label), t (title), units, why, src: [ source ] }
          source  { id (stable, used for saving ticks), t, by, lang, kind, pl (playlist id) | vids [[videoId, title]],
                    count (videos in the playlist, if known), why } */
(function (J) {
  J.videos = {
    checked: 'December 2026',
    p2: [
      { id: 'full', n: 'All units', t: 'Complete UGC NET History courses', units: 'Units I to X',
        why: 'Start here if you want one teacher for the whole Paper 2 syllabus. Pick one course and finish it; use the others for topics your course explains badly.',
        src: [
          { id: 'ashw', t: 'UGC NET History (complete syllabus)', by: 'Ashwani Tyagi Sir', lang: 'Hindi + English', kind: 'Full course', pl: 'PLHRU8VvyZpFZmm-tgCFXPW64CABxD8tUq', why: 'Unit-wise lectures, important topics, PYQs, MCQs and marathon revision sessions.' },
          { id: 'ashp2', t: 'UGC NET History Paper 2', by: 'Ashwani Sir', lang: 'Hindi + English', kind: 'Full course', pl: 'PLHRU8VvyZpFYPTO2F0Pp9uumR3SuP3alc', why: 'A second series by the same teacher, made specifically for Paper 2.' },
          { id: 'jrfadda', t: 'NTA UGC NET History: Paper 2 free classes', by: 'JRFAdda', lang: 'Hindi medium', kind: 'Full course', pl: 'PL5qY_ogknpfJqQxTRZvsnikBSk-5GCaBa', why: 'Free Paper 2 classes in Hindi medium.' },
          { id: 'netset', t: 'UGC NET and SET: History Paper 2', by: 'YouTube playlist', lang: 'See playlist', kind: 'Full course', pl: 'PLk8aZZBNGpbmJVCa0-8yjE6S9_A0vG0dm', why: 'Paper 2 lectures for NET and state SET candidates.' },
          { id: 'p2hist', t: 'UGC NET Paper 2: History', by: 'YouTube playlist', lang: 'See playlist', kind: 'Full course', pl: 'PL-Ba-1vVXF2Up55g0Gq8FM4DhYsG3R_JU', why: 'Another full Paper 2 series; useful as a second explanation.' },
          { id: 'topper', t: 'UGC NET JRF Topper Strategy', by: 'YouTube playlist', lang: 'Hindi', kind: 'Strategy', pl: 'PLXum7GdnL8cYvFm8oWtxtYWde8Uizw7Ci', why: 'How JRF qualifiers planned the History syllabus, unit by unit. Watch one a week, not all at once.' }
        ] },
      { id: 'anc', n: 'I, II', t: 'Ancient India', units: 'Units I to II (and the start of III)',
        why: 'Sources, prehistory, Harappa, Vedic age, Mahajanapadas, Mauryas, post-Mauryan kingdoms, Guptas and Harsha. Upinder Singh is the book NET questions follow most closely.',
        src: [
          { id: 'nikus', t: 'Upinder Singh’s Ancient Indian History, chapter by chapter', by: 'History by Nikhil', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLGRuWKiiVmeQjE73xIL99JaLoGhpR-1wf', count: 23, why: 'Follows the book from sources and human evolution through Harappa, the Mauryas, the Guptas and early medieval dynasties.' },
          { id: 'nikanc', t: 'Ancient Indian History', by: 'History by Nikhil', lang: 'Hindi + English', kind: 'Lectures', pl: 'PLGRuWKiiVmeTJcl89CJcQw5vuJ5q5bVQn', count: 19, why: 'Shorter series for BA (Hons) and NET; covers the Aryan debate and gives a timeline.' },
          { id: 'ashsrc', t: 'Ancient India: historical sources', by: 'Ashwani Sir', lang: 'Hindi + English', kind: 'NET topic', pl: 'PLHRU8VvyZpFaR_0L24AzvqhzEJPYm76k5', why: '“Negotiating the sources” is the first line of Unit I and a regular question area: inscriptions, coins, texts, foreign accounts.' },
          { id: 'rsanc', t: 'Ancient History by R.S. Sharma', by: 'YouTube playlist', lang: 'Hindi', kind: 'Book-wise', pl: 'PLXLsXwBXH6BkIyj-F3QA7mJkGN7gt3h4z', why: 'The NCERT-level base. Good if Upinder Singh feels heavy at first.' },
          { id: 'rsncert', t: 'Ancient India: R.S. Sharma NCERT', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLPrN3ezxAyBRU_FI5sxD5PabUvpbWZTi-', why: 'Harappan to Gupta age: polity, economy and culture.' },
          { id: 'trueus', t: 'Upinder Singh book, in detail', by: 'True IAS and PCS', lang: 'Hindi', kind: 'Book-wise (long)', pl: 'PLCQiVAuNA02DLy0HX1UHAlqXhm8VkDdzb', count: 139, why: 'A very detailed reading of the book. Use it for chapters you find hard, not end to end.' }
        ] },
      { id: 'med', n: 'III to VI', t: 'Early medieval and medieval India', units: 'Units III, IV, V, VI',
        why: 'Regional kingdoms, Delhi Sultanate, Mughals, Vijayanagara, Marathas, administration, economy, Bhakti-Sufi, art and architecture. Satish Chandra is the base text.',
        src: [
          { id: 'scfull', t: 'Medieval Indian History by Satish Chandra: complete series', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLmpJuqvkoy4rdvWRYp_dwhMgoTAVR1UL4', why: 'The whole book, chapter by chapter.' },
          { id: 'scupsc', t: 'Medieval History by Satish Chandra', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLpuxPG4TUOR6VMeKK9kH5cwQ_-KecJgiK', why: 'A second teacher on the same book; strong on society and culture.' },
          { id: 'scrinku', t: 'Complete Medieval History through Satish Chandra', by: 'Rinku Singh', lang: 'Hindi', kind: 'Book-wise', pl: 'PLFiKKZWevLSyCCcsURo9tM9gGH51kBbEq', why: 'Exam-oriented run through the book.' },
          { id: 'scaudio', t: 'Medieval India audiobook (Satish Chandra)', by: 'YouTube playlist', lang: 'English', kind: 'Audiobook', pl: 'PLqmtcSqz-zieB3yp2XMz3If342m-zAcuc', why: 'For walks and chores: listen to a chapter you have already read once.' },
          { id: 'nsart', t: 'Indian Art and Culture (Nitin Singhania)', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Art and culture', pl: 'PL-7hPjRUO02f4VpdGnwXDO2xFuNtAcxV9', why: 'Temple styles, Sultanate and Mughal architecture, painting schools and music: Units II, III and VI ask these as matching questions.' }
        ] },
      { id: 'mod', n: 'VII to IX', t: 'Modern India', units: 'Units VII, VIII, IX',
        why: 'British expansion, colonial state and economy, social reform, 1857, the national movement and India after 1947. Read Bandyopadhyay for analysis, Spectrum for facts.',
        src: [
          { id: 'p2pnotes', t: 'From Plassey to Partition and After (Sekhar Bandyopadhyay), with notes', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLzasLOJnYc-KGCsu4pPn7e3k5qoMNu_0X', why: 'The standard analytical text for Units VII to IX.' },
          { id: 'p2p', t: 'From Plassey to Partition', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLpuxPG4TUOR7HgBkBItDokxI_hDE229hH', why: 'A second series on the same period.' },
          { id: 'spahir', t: 'Modern Indian History: Spectrum (Rajiv Ahir), all chapters', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'Book-wise', pl: 'PLyJMOdVHtiIjk_oSV3v7m0Z9PDdgNuFRE', why: 'Fact-dense: acts, sessions, presidents, organisations and dates.' },
          { id: 'sprath', t: 'Spectrum complete book series', by: 'Abhishek Singh Rathore', lang: 'Hindi', kind: 'Book-wise', pl: 'PLpuxPG4TUOR5KVljxJIG5JIWsRKJ-y8Ey', why: 'Another full Spectrum series.' },
          { id: 'spsum', t: 'Modern Indian History: full book summary (Spectrum + Bipan Chandra)', by: 'YouTube playlist', lang: 'Hindi', kind: 'Revision', pl: 'PLhsE1WI0cN3cHYwNlY28FyFH6T3OEH76j', why: 'Summaries for the revision phase.' },
          { id: 'after47', t: 'India after 1947 (Bipan Chandra, India Since Independence)', by: 'Single videos', lang: 'English', kind: 'Unit IX', vids: [['DrJJCOBTAyU', 'India After Independence series, chapter 1'], ['8v5qAnWA1V8', 'India After Independence series, chapter 2: Colonial legacy']], why: 'Unit IX ends with India after 1947: Constitution, integration of states, linguistic reorganisation, planning, foreign policy.' }
        ] },
      { id: 'hist', n: 'X', t: 'Historiography and historical method', units: 'Unit X',
        why: 'Philosophy of history, sources and criticism, schools (Positivist, Annales, Marxist, Subaltern, Cambridge, Nationalist) and Indian historians. Pair with the Historiography section of this app.',
        src: [
          { id: 'concepts', t: 'Concepts of History Theory', by: 'YouTube playlist', lang: 'English', kind: 'Theory', pl: 'PLNSNgGzaledj5IaYPsLLYUrdb7yOr1Pq_', why: 'Fundamental concepts of history, theory and historiography.' },
          { id: 'hvids', t: 'Single lectures that explain one idea well', by: 'Various', lang: 'Hindi / English', kind: 'Lectures',
            vids: [['XKRgibRw-Bw', 'The History of History: Ranke, Marx, Annales, microhistory, postcolonialism (about 20 min)'], ['zsG57pPQzFs', 'Positivism in History: Leopold von Ranke (Unit 10)'], ['4hRq1aGNG5Q', 'Annales and Marxist historiography'], ['92SNt_gTO8A', 'Concepts of causation in historiography']],
            why: 'Short and focused. Watch, then do the Historiography drills in this app the same day.' }
        ] },
      { id: 'pyq', n: 'PYQ', t: 'Previous year questions and revision', units: 'All units',
        why: 'Use these in the Revise and Mock phases. Pause before each answer and say yours out loud first.',
        src: [
          { id: 'pyqall', t: 'UGC NET History previous years’ questions', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'PYQ', pl: 'PLXum7GdnL8cZyRcEh_scp6-mtuLMaDjMC', why: 'Solved papers, question by question.' },
          { id: 'pyqash', t: 'UGC NET History previous question papers with answers', by: 'Ashwani Sir', lang: 'Hindi + English', kind: 'PYQ', pl: 'PLHRU8VvyZpFbCHvZQJeJZQ8cCAHaXQKFL', why: 'Papers solved with explanations.' },
          { id: 'pyqset', t: 'History for UGC NET, HPSC, UPHESC, UP PGT', by: 'YouTube playlist', lang: 'Hindi', kind: 'MCQ practice', pl: 'PLpH2_WMZiqZxnkE82KPkm5lRroRqq9FEu', why: 'MCQ practice across state exams that share the NET syllabus.' }
        ] },
      { id: 'ignou', n: 'MA', t: 'IGNOU MA History (MHI) lectures', units: 'Depth for all units',
        why: 'This app maps every unit to IGNOU MHI courses. These lectures follow those blocks; use them when a NET lecture is too thin.',
        src: [
          { id: 'mhi01', t: 'MHI-01: Ancient and Medieval Societies', by: 'YouTube playlist', lang: 'Hindi + English', kind: 'IGNOU', pl: 'PLv3sMVtEpkAKvESRoV9af8ArBUO5tCUIH', why: 'World societies background that NET statements draw on.' },
          { id: 'mhi101', t: 'MHI-101: Ancient and Medieval Societies (new syllabus)', by: 'YouTube playlist', lang: 'Hindi', kind: 'IGNOU', pl: 'PLv3sMVtEpkALff4M-LI9qQdpRjChEc067', why: 'The revised course code used from 2023.' },
          { id: 'mhi04', t: 'MHI-04: Political Structures in India', by: 'YouTube playlist', lang: 'Hindi', kind: 'IGNOU', pl: 'PLv3sMVtEpkAIGzm0qyZBuDyMVoz7JmteK', why: 'State formation debates: feudal, segmentary, integrative (Unit III) and Mughal and colonial state.' },
          { id: 'mhi02', t: 'IGNOU MA History (MHI-02 and more)', by: 'YouTube playlist', lang: 'Hindi', kind: 'IGNOU', pl: 'PLi84WFlRz3uNTaYJ8F57vDMWTkHYdBoHq', why: 'Modern world course lectures and other MHI papers.' }
        ] }
    ],
    /* Paper 1: the same lectures as your Paper 1 Video Tracker (Kumar Bharat - UGC-NET) */
    p1: [
      { id: 'u1', n: '1', t: 'Teaching Aptitude', units: 'Paper 1, Unit 1', src: [{ id: 'ta', t: 'Foundation Course: Teaching Aptitude', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Foundation', pl: 'PL9uonUoqng742gtIRH9Yc9x7S9Lbm1Ths', count: 21 }] },
      { id: 'u2', n: '2', t: 'Research Aptitude', units: 'Paper 1, Unit 2', src: [{ id: 'ra', t: 'Foundation Course: Research Aptitude', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Foundation', pl: 'PL9uonUoqng77zqu1357HubplPS53HJczb', count: 19 }] },
      { id: 'u3', n: '3', t: 'Comprehension', units: 'Paper 1, Unit 3', src: [{ id: 'rcn', t: 'Reading Comprehension lectures', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Lectures', vids: [['lRqZhhfJ5kw', '1. How to improve reading skills'], ['RsmkTh4ez3M', '2. Skimming and scanning'], ['OHCRjihB8dQ', '3. Step-by-step guide to reading comprehension questions']] }] },
      { id: 'u4', n: '4', t: 'Communication', units: 'Paper 1, Unit 4', src: [{ id: 'co', t: 'Foundation Course: Communication', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Foundation', pl: 'PL9uonUoqng75pR8xeRtqYXWuI2RhuvrKh', count: 16 }] },
      { id: 'u5', n: '5', t: 'Mathematical Reasoning and Aptitude', units: 'Paper 1, Unit 5', src: [{ id: 'man', t: 'Maths and Reasoning course', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Lectures', vids: [['uN3rBUuhB9w', '1. Simple equations'], ['EsP1sLK3Ecg', '2. Types of numbers'], ['OHNxLLq1x50', '3. Complete lecture on percentage'], ['QKN6iQmkUug', '4. Time, speed and distance'], ['Sl9F_HWa6AE', '5. Number series']] }] },
      { id: 'u6', n: '6', t: 'Logical Reasoning', units: 'Paper 1, Unit 6', src: [{ id: 'lr', t: 'Foundation Course: Logical Reasoning', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Foundation', pl: 'PL9uonUoqng766Gw0EIvIKe85BLxr0_TUr', count: 13 }] },
      { id: 'u7', n: '7', t: 'Data Interpretation', units: 'Paper 1, Unit 7', src: [{ id: 'din', t: 'Data Interpretation lectures', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Lectures', vids: [['b5-IRiU16rA', '6. Complete data interpretation lecture'], ['0IzjMb-vG3M', 'Only one formula for maths and DI'], ['xWRLJIhpbOs', 'DI and RC: most expected topics']] }] },
      { id: 'u8', n: '8', t: 'Information and Communication Technology', units: 'Paper 1, Unit 8', src: [{ id: 'ict', t: 'Foundation Course: ICT', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Foundation', pl: 'PL9uonUoqng750q0r2r7E-2wNFadPI2c4P', count: 23 }] },
      { id: 'u9', n: '9', t: 'People, Development and Environment', units: 'Paper 1, Unit 9', src: [
        { id: 'pen', t: 'Latest syllabus and PYQ videos', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'PYQ', vids: [['ZFfHi0DBW-g', 'People and Environment: updated syllabus, Dec 2026'], ['XBK4OJ_VKGE', 'People and Environment: latest syllabus, June 2026'], ['umJmLlBzxiM', 'People and Environment: latest PYQs, Dec 2026'], ['82WkGG4oGK0', 'Latest PYQs: People and Environment, with explanation']] },
        { id: 'peo', t: 'Older one-shot lectures (Unacademy channel)', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'One-shot', vids: [['xgwLyKb67t8', 'People and Environment: all course in one lecture'], ['ibGk11WprUU', 'All environmental protocols in People and Environment']] }] },
      { id: 'u10', n: '10', t: 'Higher Education System', units: 'Paper 1, Unit 10', src: [{ id: 'he', t: 'Foundation Course: Higher Education System', by: 'Kumar Bharat', lang: 'Hindi + English', kind: 'Foundation', pl: 'PL9uonUoqng75BBzeAaJrY42GJL1q4hF9S', count: 15 }] }
    ],
    /* Quick YouTube searches for topics NET asks often (always current results) */
    search: {
      anc: ['Harappan civilisation UGC NET History', 'Asokan edicts UGC NET', 'Mahajanapadas and second urbanisation', 'Gupta land grants and coins', 'Sangam age UGC NET History'],
      med: ['Delhi Sultanate administration iqta', 'Mansabdari and jagirdari system', 'Vijayanagara empire nayankara', 'Bhakti and Sufi movement UGC NET', 'Chola local self government'],
      mod: ['Permanent Settlement Ryotwari Mahalwari', 'Drain of wealth theory', 'Revolt of 1857 historiography', 'Gandhian movements UGC NET', 'Integration of princely states'],
      hist: ['Annales school UGC NET', 'Subaltern studies historiography', 'E.H. Carr What is History', 'Cambridge school Indian nationalism', 'Leopold von Ranke positivism'],
      pyq: ['UGC NET History December 2025 paper analysis', 'UGC NET History chronology questions', 'UGC NET History match the following']
    }
  };
})(window.JRF);
