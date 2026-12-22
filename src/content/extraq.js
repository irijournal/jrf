/* More hand-written questions in NTA formats (December 2026 update): the ten units of Paper 2 and seven of Paper 1.
   Facts are standard textbook facts (Upinder Singh, Satish Chandra, Bandyopadhyay, Spectrum, NCERT, UGC Paper 1 syllabus). */
(function (J) {
  var Q = J.Q, X = J.extraQ;
  function add(u, q) { q.u = u; q.src = 'Hand-written, exam-style set'; X.push(q); }

  /* ---------- Unit I ---------- */
  add('H1', Q.mcq('Which Harappan site has yielded a large brick basin widely identified as a dockyard?', ['Kalibangan', 'Lothal', 'Banawali', 'Surkotada'], 1, 'Lothal (Gujarat), excavated by S.R. Rao, has the brick basin usually read as a dockyard.'));
  add('H1', Q.mcq('The Harappan site of Rakhigarhi lies in which present-day state?', ['Punjab', 'Rajasthan', 'Haryana', 'Gujarat'], 2, 'Rakhigarhi is in Hisar district, Haryana: one of the largest Harappan sites.'));
  add('H1', Q.mt('Match the Harappan site with its excavator:', ['Harappa', 'Mohenjo-daro', 'Lothal', 'Dholavira'], ['Daya Ram Sahni', 'R.D. Banerji', 'S.R. Rao', 'R.S. Bisht'], 'Harappa: Daya Ram Sahni (1921); Mohenjo-daro: R.D. Banerji (1922); Lothal: S.R. Rao; Dholavira: R.S. Bisht.', ['Site', 'Excavator']));
  add('H1', Q.ch('Arrange the following cultural phases in chronological order:', ['Neolithic Mehrgarh', 'Mature Harappan phase', 'Painted Grey Ware culture', 'Northern Black Polished Ware culture'], 'In order: Mehrgarh (c. 7000 BCE), Mature Harappan (c. 2600 to 1900 BCE), PGW (c. 1200 to 600 BCE) and NBPW (c. 700 to 200 BCE).'));
  add('H1', Q.s2('The Ajivika sect is associated with Makkhali Gosala.', 'The Ajivikas taught niyati, a strict doctrine of fate.', true, true, 'Both true: Makkhali Gosala led the Ajivikas, whose central idea was niyati (determinism).'));
  add('H1', Q.mcq('Which Mahajanapada had its capital at Ujjayini?', ['Vatsa', 'Avanti', 'Kosala', 'Anga'], 1, 'Avanti: northern capital Ujjayini, southern Mahishmati.'));
  add('H1', Q.mcq('The capital of the Vajji (Vrijji) confederacy was:', ['Rajagriha', 'Kaushambi', 'Vaishali', 'Champa'], 2, 'Vaishali, seat of the Licchavis and the Vajji gana-sangha.'));
  add('H1', Q.mcq('The Purusha Sukta, which describes the origin of the four varnas, is in which Mandala of the Rigveda?', ['First', 'Third', 'Seventh', 'Tenth'], 3, 'Rigveda X.90: the Purusha Sukta, a late hymn.'));
  add('H1', Q.mt('Match the Neolithic site with the present-day state:', ['Burzahom', 'Chirand', 'Koldihwa', 'Daojali Hading'], ['Jammu and Kashmir', 'Bihar', 'Uttar Pradesh', 'Assam'], 'Burzahom: Kashmir (pit dwellings); Chirand: Bihar; Koldihwa: UP (early rice); Daojali Hading: Assam.', ['Site', 'State']));

  /* ---------- Unit II ---------- */
  add('H2', Q.mcq('The Greek ambassador at the court of Chandragupta Maurya was:', ['Deimachus', 'Megasthenes', 'Dionysius', 'Nearchus'], 1, 'Megasthenes, sent by Seleucus Nicator; wrote Indica (survives in quotations).'));
  add('H2', Q.mcq('Asoka describes the Kalinga war and his remorse in:', ['Major Rock Edict II', 'Major Rock Edict XIII', 'Pillar Edict VII', 'Minor Rock Edict I'], 1, 'Major Rock Edict XIII.'));
  add('H2', Q.mcq('Asoka’s edicts at Shahbazgarhi and Mansehra are written in which script?', ['Brahmi', 'Kharoshthi', 'Greek', 'Aramaic'], 1, 'Kharoshthi, written right to left, in the north-west.'));
  add('H2', Q.mcq('The Nasik inscription of Gautami Balashri praises which ruler as “Ekabrahmana”?', ['Simuka', 'Satakarni I', 'Gautamiputra Satakarni', 'Yajnashri Satakarni'], 2, 'Gautamiputra Satakarni, her son.'));
  add('H2', Q.mcq('The Hathigumpha inscription records the deeds of:', ['Rudradaman', 'Kharavela', 'Kanishka', 'Pushyamitra'], 1, 'Kharavela of Kalinga (Udayagiri, Odisha).'));
  add('H2', Q.mt('Match the author with the work:', ['Kalidasa', 'Aryabhata', 'Varahamihira', 'Vishakhadatta'], ['Abhijnanashakuntalam', 'Aryabhatiya', 'Brihat Samhita', 'Mudrarakshasa'], 'Kalidasa: Shakuntalam; Aryabhata: Aryabhatiya; Varahamihira: Brihat Samhita; Vishakhadatta: Mudrarakshasa.', ['Author', 'Work']));
  add('H2', Q.ch('Arrange these rulers in chronological order:', ['Chandragupta Maurya', 'Pushyamitra Shunga', 'Kanishka', 'Samudragupta'], 'In order: Chandragupta Maurya (c. 321 BCE), Pushyamitra (c. 185 BCE), Kanishka (c. 2nd century CE) and Samudragupta (c. 335 CE).'));
  add('H2', Q.s2('The Allahabad (Prayaga) Pillar inscription of Samudragupta was composed by Harishena.', 'The Allahabad Pillar prashasti is written in Prakrit.', true, false, 'Harishena composed it, but in Sanskrit (mixed prose and verse), not Prakrit.'));
  add('H2', Q.mcq('The Chinese pilgrim who visited India during the reign of Chandragupta II was:', ['Xuanzang', 'Yijing', 'Faxian', 'Song Yun'], 2, 'Faxian (Fa-hien), c. 399 to 412 CE.'));
  add('H2', Q.mcq('Arikamedu, a site with evidence of Indo-Roman trade, is near:', ['Kochi', 'Puducherry', 'Mangaluru', 'Visakhapatnam'], 1, 'Arikamedu near Puducherry: amphorae, Arretine ware, beads.'));
  add('H2', Q.mcq('Banabhatta, the court poet of Harsha, wrote:', ['Kadambari and Harshacharita', 'Ratnavali and Nagananda', 'Mrichchhakatika', 'Dashakumaracharita'], 0, 'Banabhatta: Harshacharita and Kadambari. Ratnavali and Nagananda are attributed to Harsha himself.'));

  /* ---------- Unit III ---------- */
  add('H3', Q.mcq('The Rashtrakuta dynasty was founded by:', ['Krishna I', 'Dantidurga', 'Amoghavarsha', 'Govinda III'], 1, 'Dantidurga (mid-8th century) overthrew the Chalukyas of Badami.'));
  add('H3', Q.mcq('The Kailasa temple at Ellora was built in the reign of:', ['Dantidurga', 'Krishna I', 'Pulakeshin II', 'Rajendra Chola'], 1, 'Krishna I (Rashtrakuta).'));
  add('H3', Q.mcq('The Uttaramerur inscriptions on village sabha elections belong to the reign of:', ['Rajaraja I', 'Parantaka I', 'Kulottunga I', 'Rajendra I'], 1, 'Parantaka I (Chola), early 10th century.'));
  add('H3', Q.mt('Match the dynasty with its founder:', ['Pala', 'Gurjara-Pratihara (imperial line)', 'Rashtrakuta', 'Chola (imperial)'], ['Gopala', 'Nagabhata I', 'Dantidurga', 'Vijayalaya'], 'Pala: Gopala; Pratihara: Nagabhata I; Rashtrakuta: Dantidurga; Imperial Cholas: Vijayalaya.', ['Dynasty', 'Founder']));
  add('H3', Q.mcq('The “segmentary state” model for the Chola state was proposed by:', ['R.S. Sharma', 'Burton Stein', 'B.D. Chattopadhyaya', 'Hermann Kulke'], 1, 'Burton Stein, Peasant State and Society in Medieval South India (1980).'));
  add('H3', Q.mcq('“Indian Feudalism: c. 300 to 1200” was written by:', ['D.N. Jha', 'R.S. Sharma', 'Harbans Mukhia', 'B.N.S. Yadava'], 1, 'R.S. Sharma (1965).'));
  add('H3', Q.ch('Arrange the following teachers in chronological order:', ['Shankaracharya', 'Ramanuja', 'Madhvacharya', 'Chaitanya'], 'In order: Shankara (8th c.), Ramanuja (11th to 12th c.), Madhva (13th c.) and Chaitanya (15th to 16th c.).'));
  add('H3', Q.mcq('The twelve Tamil Vaishnava poet-saints are known as:', ['Nayanars', 'Alvars', 'Lingayats', 'Siddhas'], 1, 'Alvars (Vishnu); Nayanars were the Shaiva saints.'));
  add('H3', Q.mcq('Alberuni came to India in the company of:', ['Muhammad Ghori', 'Mahmud of Ghazni', 'Muhammad bin Qasim', 'Iltutmish'], 1, 'Mahmud of Ghazni; he wrote Kitab-ul-Hind (Tahqiq-i-Hind).'));

  /* ---------- Unit IV ---------- */
  add('H4', Q.ch('Arrange the following battles in chronological order:', ['First Battle of Tarain', 'First Battle of Panipat', 'Battle of Khanwa', 'Battle of Talikota'], 'In order: Tarain I (1191), Panipat I (1526), Khanwa (1527) and Talikota (1565).'));
  add('H4', Q.mcq('The Lodi dynasty was founded by:', ['Sikandar Lodi', 'Bahlul Lodi', 'Ibrahim Lodi', 'Daulat Khan Lodi'], 1, 'Bahlul Lodi (1451).'));
  add('H4', Q.mcq('The Bahmani kingdom was founded in 1347 by:', ['Mahmud Gawan', 'Alauddin Hasan Bahman Shah', 'Firuz Shah Bahmani', 'Muhammad Shah I'], 1, 'Alauddin Hasan Bahman Shah (Hasan Gangu).'));
  add('H4', Q.mt('Match the Vijayanagara dynasty with its founder:', ['Sangama', 'Saluva', 'Tuluva', 'Aravidu'], ['Harihara I and Bukka I', 'Saluva Narasimha', 'Vira Narasimha', 'Tirumala'], 'Sangama: Harihara and Bukka (1336); Saluva: Saluva Narasimha; Tuluva: Vira Narasimha; Aravidu: Tirumala (after Talikota).', ['Dynasty', 'Founder']));
  add('H4', Q.mcq('The Treaty of Purandar (1665) was signed between Shivaji and:', ['Shaista Khan', 'Raja Jai Singh', 'Afzal Khan', 'Mirza Raja Man Singh'], 1, 'Raja Jai Singh of Amber, Aurangzeb’s commander.'));
  add('H4', Q.mcq('Babur’s memoir, the Baburnama, was originally written in:', ['Persian', 'Arabic', 'Chaghatai Turkish', 'Urdu'], 2, 'Chaghatai Turkish; translated into Persian under Akbar by Abdur Rahim Khan-i-Khanan.'));
  add('H4', Q.s2('Sher Shah issued the silver coin called the rupiya.', 'Sher Shah built the Grand Trunk Road for the first time in Indian history.', true, false, 'He standardised the silver rupiya; the north-western highway was much older: Sher Shah rebuilt and improved it (Sadak-i-Azam).'));
  add('H4', Q.mcq('The first Peshwa appointed by Shahu was:', ['Bajirao I', 'Balaji Vishwanath', 'Balaji Bajirao', 'Madhavrao I'], 1, 'Balaji Vishwanath (1713).'));
  add('H4', Q.mcq('The Third Battle of Panipat (1761) was fought between the Marathas and:', ['Nadir Shah', 'Ahmad Shah Abdali', 'The Rohillas alone', 'The English East India Company'], 1, 'Ahmad Shah Abdali (Durrani), with Rohilla and Awadh support.'));

  /* ---------- Unit V ---------- */
  add('H5', Q.mcq('The iqta system was institutionalised in the Delhi Sultanate by:', ['Qutbuddin Aibak', 'Iltutmish', 'Balban', 'Firuz Tughlaq'], 1, 'Iltutmish made the iqta the basis of administration and military pay.'));
  add('H5', Q.mcq('Price control and market regulation in Delhi were introduced by:', ['Balban', 'Alauddin Khalji', 'Muhammad bin Tughlaq', 'Sikandar Lodi'], 1, 'Alauddin Khalji (Shahna-i-Mandi, Diwan-i-Riyasat).'));
  add('H5', Q.mcq('The Diwan-i-Kohi, a department to extend cultivation, was set up by:', ['Alauddin Khalji', 'Ghiyasuddin Tughlaq', 'Muhammad bin Tughlaq', 'Firuz Shah Tughlaq'], 2, 'Muhammad bin Tughlaq.'));
  add('H5', Q.mt('Match the Mughal official with the responsibility:', ['Mir Bakhshi', 'Diwan-i-Kul', 'Sadr-us-Sudur', 'Mir Saman'], ['Military pay and mansabdars', 'Revenue and finance', 'Religious grants and charity', 'Imperial household and karkhanas'], 'Mir Bakhshi: military; Diwan: revenue; Sadr: religious grants; Mir Saman: household and karkhanas.', ['Official', 'Responsibility']));
  add('H5', Q.mcq('The Dahsala (Ain-i-Dahsala) system of 1580 is associated with:', ['Sher Shah', 'Raja Todar Mal', 'Murshid Quli Khan', 'Malik Ambar'], 1, 'Raja Todar Mal under Akbar: average of ten years’ produce and prices.'));
  add('H5', Q.s2('In the mansabdari system, zat fixed the personal rank and salary of the mansabdar.', 'Sawar indicated the number of cavalrymen the mansabdar had to maintain.', true, true, 'Both true (dual rank introduced under Akbar).'));
  add('H5', Q.mcq('The Ashta Pradhan was the council of ministers of:', ['Shivaji', 'Krishnadevaraya', 'Akbar', 'Malik Ambar'], 0, 'Shivaji’s eight ministers, headed by the Peshwa.'));
  add('H5', Q.mcq('In medieval Indian trade, a hundi was:', ['A tax on salt', 'A bill of exchange', 'A grain store', 'A customs post'], 1, 'Hundi: a credit instrument / bill of exchange used by sarrafs.'));
  add('H5', Q.mcq('The Dutch set up their first factory in India in 1605 at:', ['Surat', 'Pulicat', 'Masulipatnam', 'Chinsura'], 2, 'Masulipatnam (1605); Pulicat followed in 1610.'));

  /* ---------- Unit VI ---------- */
  add('H6', Q.mcq('Fawaid-ul-Fuad, the record of Nizamuddin Auliya’s conversations, was compiled by:', ['Amir Khusrau', 'Amir Hasan Sijzi', 'Ziauddin Barani', 'Hamid Qalandar'], 1, 'Amir Hasan Sijzi (malfuzat genre).'));
  add('H6', Q.mt('Match the Sufi order with the saint associated with it:', ['Chishti', 'Suhrawardi', 'Naqshbandi', 'Firdausi'], ['Nizamuddin Auliya', 'Bahauddin Zakariya', 'Shaikh Ahmad Sirhindi', 'Sharafuddin Yahya Maneri'], 'Chishti: Nizamuddin; Suhrawardi: Bahauddin Zakariya (Multan); Naqshbandi: Sirhindi; Firdausi: Maneri (Bihar).', ['Order', 'Saint']));
  add('H6', Q.mcq('Padmavat was written by:', ['Kutuban', 'Malik Muhammad Jayasi', 'Manjhan', 'Abdur Rahim'], 1, 'Malik Muhammad Jayasi (1540), an Awadhi Sufi premakhyan.'));
  add('H6', Q.mcq('The Alai Darwaza at the Qutb complex was built by:', ['Iltutmish', 'Alauddin Khalji', 'Firuz Tughlaq', 'Sikandar Lodi'], 1, 'Alauddin Khalji (1311): early true arch and dome.'));
  add('H6', Q.ch('Arrange these monuments by date of completion:', ['Humayun’s Tomb', 'Itimad-ud-Daulah’s Tomb', 'Taj Mahal', 'Bibi ka Maqbara'], 'In order: Humayun’s Tomb (c. 1570), Itimad-ud-Daulah (1628), Taj Mahal (c. 1653) and Bibi ka Maqbara (c. 1668).'));
  add('H6', Q.mcq('Kitab-i-Nauras, a collection of songs in Dakhani, was composed by:', ['Muhammad Quli Qutb Shah', 'Ibrahim Adil Shah II', 'Mahmud Gawan', 'Yusuf Adil Shah'], 1, 'Ibrahim Adil Shah II of Bijapur.'));
  add('H6', Q.mcq('Dara Shukoh’s Majma-ul-Bahrain (“Mingling of Two Oceans”) compares:', ['Persian and Sanskrit poetry', 'Sufism and Vedanta', 'Shia and Sunni law', 'Islam and Christianity'], 1, 'Sufism and Vedanta; he also translated Upanishads as Sirr-i-Akbar.'));
  add('H6', Q.mcq('According to tradition, the guru of Kabir was:', ['Ramanuja', 'Ramananda', 'Vallabha', 'Namdev'], 1, 'Ramananda.'));

  /* ---------- Unit VII ---------- */
  add('H7', Q.ch('Arrange in chronological order:', ['Battle of Plassey', 'Battle of Buxar', 'Treaty of Allahabad', 'Regulating Act'], 'In order: Plassey (1757), Buxar (1764), Allahabad (1765, Diwani) and Regulating Act (1773).'));
  add('H7', Q.mcq('The first state to accept Wellesley’s Subsidiary Alliance was:', ['Mysore', 'Awadh', 'Hyderabad', 'Tanjore'], 2, 'Hyderabad (1798).'));
  add('H7', Q.mt('Match the Governor-General with the measure:', ['Cornwallis', 'Wellesley', 'William Bentinck', 'Dalhousie'], ['Permanent Settlement', 'Subsidiary Alliance', 'Abolition of sati', 'Doctrine of Lapse'], 'Cornwallis: Permanent Settlement (1793); Wellesley: Subsidiary Alliance; Bentinck: sati abolished (1829); Dalhousie: Lapse.', ['Governor-General', 'Measure']));
  add('H7', Q.mcq('Which Charter Act ended the East India Company’s monopoly of trade with India (keeping tea and the China trade)?', ['1793', '1813', '1833', '1853'], 1, 'Charter Act of 1813.'));
  add('H7', Q.s2('Pitt’s India Act (1784) set up the Board of Control.', 'The Regulating Act (1773) made the Governor of Bengal the Governor-General of Bengal.', true, true, 'Both true: Warren Hastings became the first Governor-General of Bengal.'));

  /* ---------- Unit VIII ---------- */
  add('H8', Q.mcq('The Ryotwari settlement in the Madras Presidency is mainly associated with:', ['Mountstuart Elphinstone', 'Thomas Munro', 'Holt Mackenzie', 'John Shore'], 1, 'Thomas Munro (with Alexander Read).'));
  add('H8', Q.mcq('“Poverty and Un-British Rule in India” was written by:', ['R.C. Dutt', 'Dadabhai Naoroji', 'M.G. Ranade', 'G.V. Joshi'], 1, 'Dadabhai Naoroji (1901): the drain of wealth.'));
  add('H8', Q.mt('Match the reformer with the organisation:', ['Rammohun Roy', 'Debendranath Tagore', 'Jyotiba Phule', 'Atmaram Pandurang'], ['Atmiya Sabha', 'Tattvabodhini Sabha', 'Satyashodhak Samaj', 'Prarthana Samaj'], 'Atmiya Sabha (1815); Tattvabodhini Sabha (1839); Satyashodhak Samaj (1873); Prarthana Samaj (1867).', ['Reformer', 'Organisation']));
  add('H8', Q.mcq('The play Nil Darpan, on the suffering of indigo cultivators, was written by:', ['Bankim Chandra Chatterjee', 'Dinabandhu Mitra', 'Michael Madhusudan Dutt', 'Harish Chandra Mukherjee'], 1, 'Dinabandhu Mitra (1860).'));
  add('H8', Q.mcq('Wood’s Despatch on education was issued in:', ['1835', '1844', '1854', '1882'], 2, '1854 called the Magna Carta of English education in India.'));
  add('H8', Q.ar('The Deccan Riots of 1875 were directed mainly against Marwari and Gujarati moneylenders.', 'Under the ryotwari system peasants had to pay revenue in cash and fell into debt to moneylenders.', 0, 'Both true, and R explains A: cash revenue demands and the cotton price crash after the American Civil War pushed ryots into debt.'));

  /* ---------- Unit IX ---------- */
  add('H9', Q.ch('Arrange in chronological order:', ['Partition of Bengal', 'Lucknow Pact', 'Jallianwala Bagh massacre', 'Poona Pact'], 'In order: 1905, 1916, 1919 and 1932.'));
  add('H9', Q.mt('Match the Congress session with its president:', ['Bombay, 1885', 'Surat, 1907', 'Lahore, 1929', 'Karachi, 1931'], ['W.C. Bonnerjee', 'Rash Behari Ghosh', 'Jawaharlal Nehru', 'Vallabhbhai Patel'], '1885 Bonnerjee; 1907 Rash Behari Ghosh; 1929 Nehru (Purna Swaraj); 1931 Patel (Fundamental Rights resolution).', ['Session', 'President']));
  add('H9', Q.mcq('The Objectives Resolution was moved in the Constituent Assembly on 13 December 1946 by:', ['B.R. Ambedkar', 'Rajendra Prasad', 'Jawaharlal Nehru', 'B.N. Rau'], 2, 'Jawaharlal Nehru; adopted on 22 January 1947.'));
  add('H9', Q.mcq('The States Reorganisation Commission appointed in 1953 was chaired by:', ['K.M. Panikkar', 'Fazl Ali', 'H.N. Kunzru', 'S.K. Dhar'], 1, 'Justice Fazl Ali (members K.M. Panikkar and H.N. Kunzru).'));
  add('H9', Q.s2('The Cabinet Mission (1946) rejected the demand for a full sovereign Pakistan.', 'The Cabinet Mission was led by Lord Pethick-Lawrence.', true, true, 'Both true; other members were Stafford Cripps and A.V. Alexander.'));
  add('H9', Q.mcq('Gandhi’s first satyagraha in India was at:', ['Kheda', 'Ahmedabad', 'Champaran', 'Bardoli'], 2, 'Champaran (1917), against tinkathia indigo cultivation.'));

  /* ---------- Unit X ---------- */
  add('H10', Q.mcq('“What is History?” (1961) was written by:', ['R.G. Collingwood', 'E.H. Carr', 'G.R. Elton', 'Marc Bloch'], 1, 'E.H. Carr (Trevelyan lectures, Cambridge).'));
  add('H10', Q.mt('Match the historian with the work:', ['Marc Bloch', 'Fernand Braudel', 'E.P. Thompson', 'Ranajit Guha'], ['The Historian’s Craft', 'The Mediterranean and the Mediterranean World in the Age of Philip II', 'The Making of the English Working Class', 'Elementary Aspects of Peasant Insurgency in Colonial India'], 'Bloch: Historian’s Craft; Braudel: The Mediterranean; Thompson: English Working Class; Guha: Elementary Aspects.', ['Historian', 'Work']));
  add('H10', Q.mcq('The idea of the longue durée is associated with:', ['Lucien Febvre', 'Fernand Braudel', 'Emmanuel Le Roy Ladurie', 'Jacques Le Goff'], 1, 'Braudel’s three times: longue durée, conjunctures, events.'));
  add('H10', Q.s2('The journal Annales was founded by Marc Bloch and Lucien Febvre in 1929.', 'Subaltern Studies was launched under the editorship of Ranajit Guha.', true, true, 'Both true (Subaltern Studies volume I, 1982).'));
  add('H10', Q.mcq('“An Introduction to the Study of Indian History” (1956) was written by:', ['R.S. Sharma', 'D.D. Kosambi', 'Romila Thapar', 'K.A. Nilakanta Sastri'], 1, 'D.D. Kosambi: a landmark Marxist reading of Indian history.'));

  /* ---------- Paper 1 ---------- */
  add('P1', Q.mt('Match the level of teaching with the thinker associated with it:', ['Memory level', 'Understanding level', 'Reflective level', 'Programmed learning'], ['Herbart', 'Morrison', 'Hunt', 'Skinner'], 'Memory: Herbart; Understanding: Morrison; Reflective: Hunt; Programmed instruction: B.F. Skinner.', ['Level', 'Thinker']));
  add('P2', Q.mcq('A hypothesis stating that there is no relationship between the variables is called:', ['Directional hypothesis', 'Null hypothesis', 'Alternative hypothesis', 'Working hypothesis'], 1, 'Null hypothesis (H0).'));
  add('P4', Q.mcq('Communication from a subordinate to a superior is called:', ['Downward', 'Horizontal', 'Upward', 'Diagonal'], 2, 'Upward communication: reports, feedback, suggestions.'));
  add('P6', Q.mcq('In Nyaya, upamana as a means of knowledge (pramana) means:', ['Perception', 'Inference', 'Comparison', 'Testimony'], 2, 'Pratyaksha: perception; anumana: inference; upamana: comparison; shabda: testimony.'));
  add('P8', Q.mt('Match the initiative with what it offers:', ['SWAYAM', 'NPTEL', 'e-PG Pathshala', 'Shodhganga'], ['MOOCs platform of the Government of India', 'Online courses from IITs and IISc', 'Postgraduate e-content (INFLIBNET)', 'Repository of Indian theses'], 'SWAYAM: MOOCs; NPTEL: IITs/IISc; e-PG Pathshala: PG e-content; Shodhganga: theses.', ['Initiative', 'Offers']));
  add('P8', Q.mcq('One kilobyte (binary) equals:', ['1000 bytes', '1024 bytes', '1024 bits', '512 bytes'], 1, '2^10 = 1024 bytes.'));
  add('P9', Q.mt('Match the international agreement with its subject:', ['Montreal Protocol', 'Kyoto Protocol', 'Basel Convention', 'Ramsar Convention'], ['Ozone-depleting substances', 'Greenhouse gas emission targets', 'Movement of hazardous wastes', 'Wetlands'], 'Montreal (1987): ozone; Kyoto (1997): GHG targets; Basel (1989): hazardous wastes; Ramsar (1971): wetlands.', ['Agreement', 'Subject']));
  add('P10', Q.mcq('NEP 2020 proposes a single umbrella regulator for higher education called:', ['NAAC', 'HECI', 'NCTE', 'RUSA'], 1, 'Higher Education Commission of India (HECI), with four verticals.'));
})(window.JRF);
