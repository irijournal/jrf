/* Dynasties & rulers. Format per block:
@id|Name|Region|Era|Unit|Capital|Span|Mnemonic|
   Ruler|Reign|Key facts            (a leading ~ marks a ruler skipped in auto-questions: disputed/obscure)
   Order of rulers = order of succession (used for "who came next" and chronology questions). */
(function (J) {
  var RAW = `
@haryanka|Haryanka (Magadha)|East|Ancient|H2|Rajagriha, later Pataliputra|c. 544 to 413 BCE|“Bimbi-Ajat-Uday”: father, son, grandson|
Bimbisara|c. 544 to 492 BCE|Annexed Anga; marriage alliances with Kosala, Licchavis, Madra; physician Jivaka
Ajatashatru|c. 492 to 460 BCE|Defeated Vajjis with mahashilakantaka and rathamusala; 1st Buddhist council
Udayin|c. 460 to 444 BCE|Founded Pataliputra at Ganga-Son confluence
Nagadasaka|c. 437 to 413 BCE|Last Haryanka; overthrown by Shishunaga
@shishunaga|Shishunaga (Magadha)|East|Ancient|H2|Pataliputra (briefly Vaishali)|c. 413 to 345 BCE||1
Shishunaga|c. 413 to 395 BCE|Destroyed the Pradyota dynasty of Avanti
Kalashoka|c. 395 to 367 BCE|Also Kakavarna; 2nd Buddhist council at Vaishali
@nanda|Nanda (Magadha)|East|Ancient|H2|Pataliputra|c. 345 to 321 BCE||1
Mahapadma Nanda|c. 345 to 329 BCE|“Ekarat”, “Sarvakshatrantaka”; conquered Kalinga
Dhana Nanda|c. 329 to 321 BCE|“Agrammes” of Greeks; overthrown by Chandragupta Maurya
@maurya|Mauryas|North|Ancient|H2|Pataliputra|c. 321 to 185 BCE|“Chandra Bindu Ashok”: moon, dot, no sorrow|1
Chandragupta Maurya|c. 321 to 297 BCE|Overthrew Nandas with Kautilya; defeated Seleucus (305 BCE); Megasthenes came
Bindusara|c. 297 to 273 BCE|“Amitraghata”; envoy Deimachus; Ajivika leanings
Ashoka|c. 268 to 232 BCE|Kalinga war (c. 261 BCE); Dhamma; 3rd Buddhist council
Dasharatha|c. 232 to 224 BCE|Gifted Nagarjuni caves to Ajivikas
Samprati|c. 224 to 215 BCE|Jain patron (in Jain tradition)
~Shalishuka|c. 215 to 202 BCE|Later Maurya
~Devavarman|c. 202 to 195 BCE|Later Maurya
~Shatadhanvan|c. 195 to 187 BCE|Later Maurya
Brihadratha|c. 187 to 185 BCE|Last Maurya; killed by general Pushyamitra Shunga
@shunga|Shungas|North|Ancient|H2|Pataliputra / Vidisha|c. 185 to 73 BCE||
Pushyamitra Shunga|c. 185 to 149 BCE|Brahmin general; two ashvamedhas; Patanjali tradition
Agnimitra|c. 149 to 141 BCE|Hero of Kalidasa’s Malavikagnimitram
~Vasujyeshtha|c. 141 to 131 BCE|Shunga king
Vasumitra|c. 131 to 124 BCE|Defeated Yavanas on the Sindhu (tradition)
Bhagabhadra|late 2nd c. BCE|Heliodorus pillar at Besnagar erected in his reign
Devabhuti|c. 83 to 73 BCE|Last Shunga; killed by Vasudeva Kanva
@kanva|Kanvas|North|Ancient|H2|Pataliputra|c. 73 to 28 BCE||1
Vasudeva Kanva|c. 73 to 64 BCE|Founder; killed Devabhuti
Bhumimitra|c. 64 to 50 BCE|Kanva king
Narayana|c. 50 to 38 BCE|Kanva king
Susharman|c. 38 to 28 BCE|Last Kanva; ended by the Satavahanas
@satavahana|Satavahanas|Deccan|Ancient|H2|Pratishthana (Paithan); later Amaravati|c. 1st c. BCE to 3rd c. CE|“Simuka Starts, Gautami’s son Shines, Yajna Sails”|
Simuka|c. late 1st c. BCE|Founder
Satakarni I|1st c. BCE|Naneghat inscription of queen Naganika; ashvamedha
Hala|1st c. CE|Compiled Gathasattasai (Prakrit)
Gautamiputra Satakarni|c. 106 to 130 CE|Defeated Nahapana; Nasik inscription of Gautami Balashri
Vasishthiputra Pulumavi|c. 130 to 158 CE|Expanded into Andhra; Amaravati
Yajna Sri Satakarni|c. 165 to 194 CE|Last great king; ship-motif coins
@indogreek|Indo-Greeks|North-West|Ancient|H2|Sakala (Sialkot), Taxila|c. 190 BCE to 10 CE||
Demetrius I|c. 200 to 180 BCE|Began Indo-Greek conquests
Eucratides I|c. 171 to 145 BCE|Rival dynasty; large silver coins
Menander I|c. 165/155 to 130 BCE|Milinda of Milindapanho; capital Sakala
Antialcidas|c. 115 to 195 BCE|Sent Heliodorus to Shunga Bhagabhadra
Hermaeus|c. 90 to 70 BCE|Among the last Indo-Greek kings
@shaka|Shakas and Western Kshatrapas|West|Ancient|H2|Taxila, Mathura, Ujjain, Minnagara|c. 1st c. BCE to c. 395 CE||
Maues|c. 85 to 60 BCE|“Moga”; first Shaka king in India (Taxila)
Nahapana|c. early 2nd c. CE|Kshaharata ruler; defeated by Gautamiputra Satakarni
Chashtana|c. 78 to 130 CE|Founder of the Kardamaka line at Ujjain
Rudradaman I|c. 130 to 150 CE|Junagadh inscription (Sanskrit); repaired Sudarshana lake
Rudrasimha III|c. 388 to 395 CE|Last Western Kshatrapa; ended by Chandragupta II
@kushana|Kushanas|North-West|Ancient|H2|Purushapura (Peshawar), Mathura|c. 30 to 375 CE|“K-V-V-K-H-V”|
Kujula Kadphises|c. 30 to 80 CE|Founder; copper coins
Vima Takto|c. 80 to 95 CE|“Soter Megas”
Vima Kadphises|c. 95 to 127 CE|First large gold coinage; Shiva devotee
Kanishka I|c. 127 to 150 CE (78 CE in older view)|Rabatak inscription; 4th Buddhist council; Ashvaghosha, Charaka
Huvishka|c. 150 to 190 CE|Many coin types
Vasudeva I|c. 190 to 230 CE|Last great Kushana
@gupta|Guptas|North|Ancient|H2|Pataliputra (also Ujjain, Ayodhya)|c. 319 to 550 CE|“Sir Ghee Chaawal Samosa, Chole Kulche Skewers”|1
Sri Gupta|c. 240 to 280 CE|Founder
Ghatotkacha|c. 280 to 319 CE|Maharaja
Chandragupta I|c. 319 to 335 CE|Gupta era 319 to 320; married Licchavi Kumaradevi
Samudragupta|c. 335 to 375 CE|Allahabad prashasti (Harishena); “Napoleon of India”
~Ramagupta|c. 375 CE (disputed)|Known from Devichandraguptam and copper coins
Chandragupta II|c. 375 to 415 CE|Vikramaditya; ended Western Kshatrapas; Fa-Hien visited
Kumaragupta I|c. 415 to 455 CE|Founded Nalanda (Shakraditya)
Skandagupta|c. 455 to 467 CE|Repelled Hunas (Bhitari pillar); Sudarshana lake repaired
~Purugupta|c. 467 to 473 CE|Later Gupta
Budhagupta|c. 476 to 495 CE|Ruled a still-large empire
Narasimhagupta Baladitya|c. 495 to 530 CE|Defeated Mihirakula (Hiuen Tsang)
~Kumaragupta III|c. 530 to 540 CE|Later Gupta
Vishnugupta|c. 540 to 550 CE|Last recognised Gupta ruler
@vakataka|Vakatakas|Deccan|Ancient|H2|Nandivardhana, Pravarapura; Vatsagulma (branch)|c. 250 to 500 CE||
Vindhyashakti|c. 250 to 270 CE|Founder
Pravarasena I|c. 270 to 330 CE|Only Vakataka “Samrat”; four ashvamedhas
Rudrasena II|c. 380 to 385 CE|Married Prabhavatigupta, daughter of Chandragupta II
Prabhavatigupta|c. 385 to 405 CE (regent)|Poona copper plates
Pravarasena II|c. 410 to 440 CE|Wrote Setubandha (Prakrit); founded Pravarapura
Harishena|c. 460 to 480 CE|Vatsagulma branch; Ajanta caves 16, 17 patronage
@pushyabhuti|Pushyabhutis (Vardhanas)|North|Ancient|H2|Thanesar, later Kanauj|c. 580 to 647 CE||1
Prabhakaravardhana|c. 580 to 605 CE|First to take Maharajadhiraja
Rajyavardhana|c. 605 to 606 CE|Killed by Shashanka of Gauda
Harshavardhana|606 to 647 CE|Harsha era 606; Kanauj; Hiuen Tsang; defeated by Pulakeshin II
@badami|Chalukyas of Badami (Vatapi)|Deccan|Early Medieval|H3|Vatapi (Badami)|543 to 753 CE|“Please Keep My Phone”: Pulakeshin I, Kirtivarman, Mangalesha, Pulakeshin II|1
Pulakeshin I|543 to 566|Founder; fortified Vatapi; ashvamedha
Kirtivarman I|566 to 597|Expanded against Kadambas
Mangalesha|597 to 609|Badami cave temple (Cave 3)
Pulakeshin II|609 to 642|Defeated Harsha; Aihole inscription (Ravikirti); killed when Narasimhavarman I took Vatapi
Vikramaditya I|655 to 681|Restored Chalukya power
Vinayaditya|681 to 696|Chalukya king
Vijayaditya|696 to 733|Long peaceful reign; temples at Pattadakal
Vikramaditya II|733 to 744|Took Kanchi; Virupaksha temple by queen Lokamahadevi
Kirtivarman II|744 to 753|Last; overthrown by Dantidurga Rashtrakuta
@vengi|Eastern Chalukyas of Vengi|Deccan|Early Medieval|H3|Vengi, later Rajahmundry|c. 624 to 1070 CE||
Kubja Vishnuvardhana|624 to 641|Founder; brother of Pulakeshin II
Vijayaditya III|848 to 892|“Gunaga”; fought Rashtrakutas
Rajaraja Narendra|1019 to 1061|Patron of Nannaya (Telugu Mahabharata)
Kulottunga I|1061 to 1070 (Vengi), then Chola emperor|Merged Vengi with the Chola empire
@rashtrakuta|Rashtrakutas|Deccan|Early Medieval|H3|Manyakheta (Malkhed)|c. 753 to 973 CE|“D-K-D-G-A-K”: Dantidurga, Krishna, Dhruva, Govinda, Amoghavarsha, Krishna III|
Dantidurga|c. 735 to 756|Founder; overthrew Badami Chalukyas
Krishna I|756 to 774|Kailasa temple, Ellora
Govinda II|774 to 780|Displaced by his brother
Dhruva|780 to 793|Joined the Tripartite struggle in the north
Govinda III|793 to 814|Raided north up to Kanauj
Amoghavarsha I|814 to 878|Kavirajamarga; Jain leanings; praised by Sulaiman
Krishna II|878 to 914|Wars with Eastern Chalukyas and Cholas
Indra III|914 to 929|Sacked Kanauj (c. 916)
Krishna III|939 to 967|Won at Takkolam (949) against Cholas
Karka II|972 to 973|Last; overthrown by Tailapa II
@kalyani|Chalukyas of Kalyani (Western Chalukyas)|Deccan|Early Medieval|H3|Manyakheta, later Kalyani|973 to c. 1189 CE||
Tailapa II|973 to 997|Founder; defeated Paramara Munja
Satyashraya|997 to 1008|Fought Rajaraja Chola
Someshvara I|1042 to 1068|Made Kalyani the capital
Vikramaditya VI|1076 to 1126|Chalukya-Vikrama era; Bilhana and Vijnaneshvara at court
Someshvara III|1126 to 1138|Wrote Manasollasa (encyclopaedia)
Someshvara IV|1184 to c. 1189|Last; kingdom split among Yadavas, Kakatiyas, Hoysalas
@pallava|Pallavas of Kanchi|South|Early Medieval|H3|Kanchipuram|c. 575 to 897 CE|“Simha, Mahendra, Narasimha” (lion, king, man-lion)|
Simhavishnu|c. 575 to 600|Founder of the imperial line
Mahendravarman I|600 to 630|Mattavilasa Prahasana; rock-cut temples; converted by Appar
Narasimhavarman I|630 to 668|“Mamalla”, “Vatapikonda”; killed Pulakeshin II; Mahabalipuram rathas
Mahendravarman II|668 to 670|Short reign
Parameshvaravarman I|670 to 695|Fought Chalukyas
Narasimhavarman II|695 to 722|“Rajasimha”; Shore temple; Kailasanatha temple, Kanchi
Nandivarman II|731 to 796|Vaikuntha Perumal temple
Nandivarman III|c. 846 to 869|Won at Tellaru
Aparajita|c. 885 to 897|Last; defeated by Aditya I Chola
@chola|Imperial Cholas|South|Early Medieval|H3|Thanjavur, later Gangaikondacholapuram|c. 850 to 1279 CE|“Vijay Aditya Paranta… Raja Rajendra”: V-A-P-R-R|
Vijayalaya|c. 850 to 871|Founder; captured Thanjavur
Aditya I|871 to 907|Defeated the Pallavas
Parantaka I|907 to 955|Uttaramerur inscriptions; lost Takkolam (949)
Rajaraja I|985 to 1014|Brihadishvara temple; Sri Lanka and Maldives; land survey
Rajendra I|1014 to 1044|Gangaikonda; naval raid on Srivijaya (1025)
Rajadhiraja I|1044 to 1054|Died at Koppam fighting Chalukyas
Rajendra II|1054 to 1063|Chola king
Virarajendra|1063 to 1070|Fought Kalyani Chalukyas
Kulottunga I|1070 to 1120|Chalukya-Chola; sent 72 merchants to China
Kulottunga III|1178 to 1218|Last strong Chola
Rajendra III|1246 to 1279|Last Chola
@pandya|Pandyas (medieval)|South|Early Medieval|H3|Madurai|c. 590 to 1311 CE||
Kadungon|c. 590 to 620|Revived the dynasty after the Kalabhras
Varaguna II|c. 862 to 880|Lost at Sripurambiyam
Jatavarman Sundara Pandya I|1251 to 1268|Peak of second Pandya empire
Maravarman Kulasekhara I|1268 to 1310|Marco Polo visited; succession war after him
@pala|Palas of Bengal|East|Early Medieval|H3|Gauda, Pataliputra, Monghyr|c. 750 to 1161 CE|“Good Dogs Don’t Make Racket”: Gopala, Dharmapala, Devapala, Mahipala, Ramapala|
Gopala|c. 750 to 770|Elected to end matsyanyaya (Khalimpur plate)
Dharmapala|c. 770 to 810|Founded Vikramashila; Somapura vihara
Devapala|c. 810 to 850|Grant to Nalanda for Shailendra Balaputradeva
Mahipala I|c. 988 to 1038|Revived Pala power; defeated by Rajendra Chola
Ramapala|c. 1077 to 1130|Ramacharita (Sandhyakaranandi); crushed Kaivarta revolt
Madanapala|c. 1144 to 1161|Last important Pala
@sena|Senas of Bengal|East|Early Medieval|H3|Gauda, Nadia, Vikramapura|c. 1070 to 1230 CE||
Samantasena|late 11th c.|Founder (from Karnataka)
Vijayasena|1095 to 1158|Built the dynasty’s power
Ballalasena|1158 to 1179|Danasagara; Kulinism tradition
Lakshmanasena|1179 to 1206|Jayadeva at court; fled Nadia before Bakhtiyar Khalji
@pratihara|Gurjara-Pratiharas|North|Early Medieval|H3|Ujjain, later Kanauj|c. 730 to 1036 CE|“Naga-Vatsa-Naga-Mihira”|
Nagabhata I|c. 730 to 760|Resisted Arab invasions
Vatsaraja|c. 775 to 800|Entered the Tripartite struggle
Nagabhata II|c. 800 to 833|Captured Kanauj
Mihira Bhoja|c. 836 to 885|Gwalior prashasti; Adivaraha coins
Mahendrapala I|c. 885 to 910|Patron of Rajashekhara
Mahipala I|c. 913 to 944|Kanauj sacked by Indra III
Rajyapala|c. 1018|Fled Kanauj before Mahmud of Ghazni
@paramara|Paramaras of Malwa|West|Early Medieval|H3|Dhara|c. 9th c. to 1305 CE||
Siyaka II|c. 949 to 972|Sacked Manyakheta (972)
Vakpati Munja|c. 972 to 994|Poet-king; killed by Tailapa II
Bhoja|c. 1010 to 1055|Samaranganasutradhara; Bhojshala; Bhojpur lake
Mahlakadeva|d. 1305|Last; defeated by Alauddin Khalji
@chandela|Chandelas of Jejakabhukti|North|Early Medieval|H3|Khajuraho, Mahoba, Kalinjar|c. 831 to 1315 CE||
Nannuka|c. 831|Founder
Yashovarman|c. 925 to 950|Lakshmana temple, Khajuraho
Dhanga|c. 950 to 999|Vishvanatha temple
Vidyadhara|c. 1003 to 1035|Kandariya Mahadeva temple; resisted Mahmud
Paramardi|1165 to 1203|Defeated by Prithviraj III; lost Kalinjar to Aibak (1202); Alha-Udal legends
@chahamana|Chahamanas of Shakambhari and Ajmer|North|Early Medieval|H3|Shakambhari, later Ajmer|c. 7th c. to 1192 CE||
Ajayaraja II|early 12th c.|Founded Ajmer (Ajayameru)
Vigraharaja IV|c. 1150 to 1164|Visaladeva; took Delhi from the Tomaras; Harikeli Nataka
Someshvara|c. 1169 to 1178|Father of Prithviraj
Prithviraj III|c. 1178 to 1192|Won Tarain I (1191), lost Tarain II (1192)
@gahadavala|Gahadavalas of Kanauj|North|Early Medieval|H3|Kanauj, Varanasi|c. 1089 to 1194 CE|“Chandra, Govinda, Jaya”|
Chandradeva|c. 1089 to 1103|Founder
Govindachandra|c. 1114 to 1155|Minister Lakshmidhara (Kritya-kalpataru)
Vijayachandra|c. 1155 to 1170|Gahadavala king
Jayachandra|c. 1170 to 1194|Killed at Chandawar by Muhammad Ghori
@kalachuri|Kalachuri-Chedis of Tripuri|North|Early Medieval|H3|Tripuri (near Jabalpur)|c. 875 to 1212 CE||
Kokalla I|c. 875|Founder
Gangeyadeva|c. 1015 to 1041|Took the title Vikramaditya
Lakshmikarna|c. 1041 to 1073|Most powerful Kalachuri; wide campaigns
@chaulukya|Chaulukyas (Solankis) of Gujarat|West|Early Medieval|H3|Anahilapataka (Patan)|c. 941 to 1244 CE||
Mularaja I|941 to 996|Founder
Bhima I|1022 to 1064|Somnath sacked by Mahmud (1025); Modhera Sun temple
Jayasimha Siddharaja|1092 to 1142|Great patron; Sahasralinga tank
Kumarapala|1143 to 1172|Jain patron; Hemachandra
Mularaja II|1175 to 1178|Kayadara victory over Ghori (regent Naiki Devi)
Bhima II|1178 to 1240|Long reign; Vaghela ministers rose
@maitraka|Maitrakas of Valabhi|West|Early Medieval|H3|Valabhi|c. 475 to 776 CE||
Bhatarka|c. 475|Founder; Gupta general
Dhruvasena II|c. 627 to 641|Son-in-law of Harsha
Shiladitya VII|c. 766 to 776|Last Maitraka
@kadamba|Kadambas of Banavasi|Deccan|Early Medieval|H3|Banavasi|c. 345 to 540 CE||
Mayurasharman|c. 345 to 365|Brahmin founder; Talagunda inscription tells his story
Kakusthavarma|c. 435 to 455|Matrimonial ties with Guptas
Ravivarma|c. 485 to 519|Last strong Kadamba
@westernganga|Western Gangas of Talakad|Deccan|Early Medieval|H3|Kolar, later Talakad|c. 350 to 1004 CE||
Konganivarman|c. 350|Founder
Durvinita|c. 529 to 579|Scholar-king
Rachamalla IV|c. 975 to 986|Minister Chamundaraya built Gommateshvara (Shravanabelagola)
@hoysala|Hoysalas|Deccan|Early Medieval|H3|Belur, later Dvarasamudra (Halebid)|c. 1026 to 1343 CE||
Vishnuvardhana|1108 to 1152|Converted by Ramanuja; Chennakeshava temple, Belur
Veera Ballala II|1173 to 1220|First fully independent Hoysala
Narasimha III|1263 to 1292|Kesava temple, Somanathapura built in his time
Veera Ballala III|1292 to 1343|Raided by Malik Kafur (1311); last Hoysala
@yadava|Yadavas (Seunas) of Devagiri|Deccan|Early Medieval|H3|Devagiri|c. 1187 to 1317 CE||
Bhillama V|1173 to 1192|Founded Devagiri
Singhana II|1210 to 1246|Greatest Yadava
Mahadeva|1261 to 1271|Minister Hemadri
Ramachandra|1271 to 1311|Submitted to Alauddin (1296); Malik Kafur 1307
@kakatiya|Kakatiyas of Warangal|Deccan|Early Medieval|H3|Hanamkonda, later Warangal|c. 1163 to 1323 CE||
Rudradeva|1158 to 1195|Thousand Pillar temple
Ganapati|1199 to 1262|Expanded kingdom; Ramappa temple era
Rudramadevi|1262 to 1289|Woman ruler; praised by Marco Polo
Prataparudra|1289 to 1323|Defeated by Ulugh Khan (Muhammad bin Tughlaq)
@easternganga|Eastern Gangas of Odisha|East|Medieval|H4|Kalinganagara, later Cuttack|1078 to 1434 CE||
Anantavarman Chodaganga|1078 to 1147|Began Jagannath temple, Puri
Narasimhadeva I|1238 to 1264|Konark Sun temple; defeated Bengal Sultan
Bhanudeva IV|1414 to 1434|Last; replaced by Kapilendra Deva
@gajapati|Suryavamshi Gajapatis|East|Medieval|H4|Cuttack|1434 to 1541 CE||
Kapilendra Deva|1434 to 1467|Founder; expanded to Andhra
Purushottama Deva|1467 to 1497|Kanchi-Kaveri legend
Prataparudra Deva|1497 to 1540|Devotee of Chaitanya; lost to Krishnadevaraya
@varman|Varmans of Kamarupa|East|Early Medieval|H3|Pragjyotishpura|c. 350 to 650 CE||
Pushyavarman|c. 350|Founder
Mahendravarman|c. 470 to 494|Performed ashvamedhas
Bhaskaravarman|c. 600 to 650|Ally of Harsha; host of Hiuen Tsang; Nidhanpur plate
@mamluk|Mamluk / Ilbari (Slave) dynasty|North|Medieval|H4|Lahore, later Delhi|1206 to 1290|“All Indians Respect Balban”|1
Qutbuddin Aibak|1206 to 1210|“Lakh Bakhsh”; Quwwat-ul-Islam mosque; died playing chaugan
Aram Shah|1210 to 1211|Displaced by Iltutmish
Iltutmish|1211 to 1236|Chahalgani; tanka and jital; Caliph’s investiture (1229)
Ruknuddin Firuz|1236|Ruled for months; mother Shah Turkan dominated
Raziya|1236 to 1240|Only woman Sultan of Delhi; Yaqut; Altunia
Muizuddin Bahram Shah|1240 to 1242|Post of naib-i-mamlikat created
Alauddin Masud Shah|1242 to 1246|Deposed by nobles
Nasiruddin Mahmud|1246 to 1266|Balban as naib; Tabaqat-i-Nasiri dedicated
Ghiyasuddin Balban|1266 to 1287|Niyabat-i-Khudai; sijda and paibos; Diwan-i-Arz
Muizuddin Kaiqubad|1287 to 1290|Weak; Qiran-us-Sadain describes meeting with father
Kayumars|1290|Infant; displaced by Jalaluddin Khalji
@khalji|Khaljis|North|Medieval|H4|Delhi (Kilokhri, Siri)|1290 to 1320||1
Jalaluddin Firuz Khalji|1290 to 1296|Lenient; killed by Alauddin at Kara
Alauddin Khalji|1296 to 1316|Market control; dagh and chehra; Malik Kafur’s campaigns
Shihabuddin Umar|1316|Puppet king
Qutbuddin Mubarak Shah|1316 to 1320|Killed by Khusrau Khan
Khusrau Khan|1320|Nasiruddin; overthrown by Ghazi Malik
@tughlaq|Tughlaqs|North|Medieval|H4|Tughlaqabad, Delhi (Jahanpanah, Firozabad)|1320 to 1414||1
Ghiyasuddin Tughlaq|1320 to 1325|Tughlaqabad; died in pavilion collapse
Muhammad bin Tughlaq|1325 to 1351|Token currency; Daulatabad; Ibn Battuta
Firoz Shah Tughlaq|1351 to 1388|Canals; Diwan-i-Khairat; hereditary iqtas
~Ghiyasuddin Tughlaq II|1388 to 1389|Later Tughlaq
~Abu Bakr Shah|1389 to 1390|Later Tughlaq
~Nasiruddin Muhammad Shah III|1390 to 1394|Later Tughlaq
Nasiruddin Mahmud Shah|1394 to 1412|Timur’s invasion (1398)
@sayyid|Sayyids|North|Medieval|H4|Delhi|1414 to 1451||1
Khizr Khan|1414 to 1421|Timur’s deputy; title Rayat-i-Ala
Mubarak Shah|1421 to 1434|Founded Mubarakabad; Yahya Sirhindi’s chronicle
Muhammad Shah|1434 to 1445|Weak rule
Alam Shah|1445 to 1451|Retired to Badaun; gave Delhi to Bahlul Lodi
@lodi|Lodis|North|Medieval|H4|Delhi, later Agra|1451 to 1526||1
Bahlul Lodi|1451 to 1489|First Afghan dynasty; conquered Jaunpur
Sikandar Lodi|1489 to 1517|Founded Agra (1504); gaz-i-Sikandari; “Gulrukhi”
Ibrahim Lodi|1517 to 1526|Killed at First Panipat by Babur
@sur|Surs|North|Medieval|H4|Delhi|1540 to 1556||
Sher Shah Suri|1540 to 1545|Rupiya; GT Road; patta-qabuliyat
Islam Shah Suri|1545 to 1553|Continued Sher Shah’s system
~Firuz Shah Suri|1553|Killed within days
Muhammad Adil Shah|1553 to 1556|Minister Hemu
Sikandar Shah Suri|1555|Lost Sirhind to Humayun
@mughal|Mughals|North|Medieval|H4|Agra, Fatehpur Sikri, Lahore, Delhi|1526 to 1857|“Bade Hamare Abba Jaan Shaadi Aaye”: Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb|1
Babur|1526 to 1530|Panipat I; Khanwa; Baburnama
Humayun|1530 to 1540, 1555 to 1556|Lost to Sher Shah; regained 1555
Akbar|1556 to 1605|Mansabdari; Sulh-i-kul; Din-i-Ilahi
Jahangir|1605 to 1627|Chain of justice; Nur Jahan; Thomas Roe
Shah Jahan|1628 to 1658|Taj Mahal; Red Fort; Peacock Throne
Aurangzeb|1658 to 1707|Jizya reimposed; Deccan conquests
Bahadur Shah I|1707 to 1712|Released Shahu; “Shah-i-Bekhabar”
Jahandar Shah|1712 to 1713|Zulfiqar Khan wazir; ijara
Farrukhsiyar|1713 to 1719|Sayyid brothers; 1717 farman to EIC
~Rafi-ud-Darajat|1719|Puppet of Sayyids
~Shah Jahan II|1719|Puppet of Sayyids
Muhammad Shah|1719 to 1748|“Rangila”; Nadir Shah’s invasion (1739)
Ahmad Shah Bahadur|1748 to 1754|Abdali raids
Alamgir II|1754 to 1759|Killed by wazir Imad-ul-Mulk
Shah Alam II|1759 to 1806|Buxar (1764); Allahabad treaty (1765)
Akbar II|1806 to 1837|Gave Ram Mohan Roy the title Raja
Bahadur Shah II|1837 to 1857|“Zafar”; led 1857; exiled to Rangoon
@vijayanagara|Vijayanagara (Sangama, Saluva, Tuluva, Aravidu)|Deccan|Medieval|H4|Hampi; later Penukonda, Chandragiri|1336 to 1646|“Some Silly Tigers Attack”: Sangama, Saluva, Tuluva, Aravidu|
Harihara I|1336 to 1356|Sangama; co-founder with Bukka
Bukka I|1356 to 1377|Sangama; sent embassy to China
Harihara II|1377 to 1404|Sangama; took the title Maharajadhiraja
Devaraya I|1406 to 1422|Sangama; Tungabhadra dam; Nicolo Conti
Devaraya II|1424 to 1446|Sangama; Abdur Razzaq (1443); Muslims in army
Virupaksha II|1465 to 1485|Last Sangama
Saluva Narasimha|1485 to 1491|Founded the Saluva line
Vira Narasimha|1505 to 1509|Founded the Tuluva line
Krishnadevaraya|1509 to 1529|Tuluva; Amuktamalyada; Raichur (1520); Domingo Paes
Achyutadevaraya|1529 to 1542|Tuluva; Fernao Nuniz
Sadashivaraya|1542 to 1570|Tuluva; regent Rama Raya; Talikota (1565)
Tirumala|1570 to 1572|Founded the Aravidu line at Penukonda
Venkata II|1586 to 1614|Aravidu; capital Chandragiri
@bahmani|Bahmani kingdom|Deccan|Medieval|H4|Gulbarga, later Bidar|1347 to 1527||
Alauddin Hasan Bahman Shah|1347 to 1358|Founder (Hasan Gangu)
Muhammad Shah I|1358 to 1375|Organised administration; wars with Vijayanagara
Tajuddin Firoz Shah|1397 to 1422|Observatory near Daulatabad; scholar-king
Ahmad Shah Wali|1422 to 1436|Shifted capital to Bidar
Muhammad Shah III|1463 to 1482|Mahmud Gawan wazir (executed 1481)
Kalimullah|1525 to 1527|Last Bahmani
@adilshahi|Adil Shahis of Bijapur|Deccan|Medieval|H4|Bijapur|1490 to 1686||
Yusuf Adil Shah|1490 to 1510|Founder; lost Goa to Portuguese (1510)
Ibrahim Adil Shah II|1580 to 1627|Kitab-i-Nauras; “Jagadguru”; Firishta at court
Muhammad Adil Shah|1627 to 1656|Gol Gumbaz
Sikandar Adil Shah|1672 to 1686|Last; Aurangzeb annexed Bijapur
@qutbshahi|Qutb Shahis of Golconda|Deccan|Medieval|H4|Golconda, later Hyderabad|1518 to 1687||
Sultan Quli Qutb-ul-Mulk|1518 to 1543|Founder
Ibrahim Quli Qutb Shah|1550 to 1580|Patron of Telugu
Muhammad Quli Qutb Shah|1580 to 1612|Founded Hyderabad (1591); Charminar; Dakhni poet
Abdullah Qutb Shah|1626 to 1672|Accepted Mughal overlordship (1636)
Abul Hasan Tana Shah|1672 to 1687|Last; Golconda annexed by Aurangzeb
@nizamshahi|Nizam Shahis of Ahmadnagar|Deccan|Medieval|H4|Ahmadnagar|1490 to 1636||
Ahmad Nizam Shah|1490 to 1510|Founder; built Ahmadnagar
Burhan Nizam Shah I|1510 to 1553|Adopted Shi‘ism
Husain Nizam Shah I|1553 to 1565|Joined the Talikota alliance
Bahadur Nizam Shah|1596 to 1600|Chand Bibi regent; Mughals took Ahmadnagar (1600)
Murtaza Nizam Shah II|1600 to 1610 (nominal)|Malik Ambar the real power
@chhatrapati|Maratha Chhatrapatis|West|Medieval|H4|Raigad, later Satara|1674 to 1818||1
Shivaji|1674 to 1680|Coronation at Raigad; Ashtapradhan
Sambhaji|1680 to 1689|Executed by Aurangzeb
Rajaram|1689 to 1700|Took refuge at Jinji
Shivaji II|1700 to 1707|Under regency of Tarabai
Shahu|1707 to 1749|Released by Mughals; appointed Peshwas
@peshwa|Peshwas|West|Medieval|H4|Pune|1713 to 1818|“B-B-B-M”: Balaji, Baji, Balaji, Madhav|1
Balaji Vishwanath|1713 to 1720|Secured Mughal grants (1719)
Baji Rao I|1720 to 1740|Palkhed (1728); raid on Delhi (1737)
Balaji Baji Rao|1740 to 1761|Nana Saheb; Third Panipat (1761)
Madhav Rao I|1761 to 1772|Revived Maratha power
Narayan Rao|1772 to 1773|Murdered in Pune
Raghunath Rao|1773 to 1774|“Raghoba”; allied with the British
Sawai Madhav Rao|1774 to 1795|Nana Phadnavis’ regency
Baji Rao II|1796 to 1818|Treaty of Bassein (1802); pensioned at Bithur
@sikhguru|Sikh Gurus|North|Medieval|H6|Kartarpur, Goindwal, Amritsar, Anandpur|1469 to 1708|“Naa Aao Re, Abhi Hum Hamesha Haste Tum Gaao”|1
Guru Nanak|1469 to 1539|Founder; langar; Kartarpur
Guru Angad|1539 to 1552|Gurmukhi script
Guru Amar Das|1552 to 1574|Manji system
Guru Ram Das|1574 to 1581|Founded Ramdaspur (Amritsar)
Guru Arjan Dev|1581 to 1606|Adi Granth (1604); executed 1606
Guru Hargobind|1606 to 1644|Miri-piri; Akal Takht
Guru Har Rai|1644 to 1661|Supported Dara Shikoh
Guru Har Krishan|1661 to 1664|Child Guru
Guru Tegh Bahadur|1664 to 1675|Executed in Delhi (1675)
Guru Gobind Singh|1675 to 1708|Khalsa (1699); killed at Nanded
@bengalnawab|Nawabs of Bengal|East|Modern|H7|Murshidabad|1717 to 1765||1
Murshid Quli Khan|1717 to 1727|Moved capital to Murshidabad; revenue farming
Shujauddin|1727 to 1739|Son-in-law of Murshid Quli
Sarfaraz Khan|1739 to 1740|Killed by Alivardi Khan
Alivardi Khan|1740 to 1756|Faced Maratha bargi raids
Siraj-ud-Daula|1756 to 1757|Plassey (1757)
Mir Jafar|1757 to 1760|Puppet of Clive
Mir Qasim|1760 to 1763|Monghyr; Buxar (1764)
@awadh|Nawabs of Awadh|North|Modern|H7|Faizabad, later Lucknow|1722 to 1856||
Saadat Khan Burhan-ul-Mulk|1722 to 1739|Founder
Safdar Jang|1739 to 1754|Wazir of Mughal empire
Shuja-ud-Daula|1754 to 1775|Fought at Buxar (1764)
Asaf-ud-Daula|1775 to 1797|Moved capital to Lucknow; Bara Imambara
Saadat Ali Khan II|1798 to 1814|Ceded half of Awadh to EIC (1801)
Wajid Ali Shah|1847 to 1856|Deposed; Awadh annexed (1856)
@nizam|Nizams of Hyderabad (Asaf Jahis)|Deccan|Modern|H7|Aurangabad, later Hyderabad|1724 to 1948||
Asaf Jah I (Nizam-ul-Mulk)|1724 to 1748|Founder; Shakar Kheda (1724)
Nizam Ali Khan (Asaf Jah II)|1762 to 1803|First to accept subsidiary alliance (1798)
Mahbub Ali Khan|1869 to 1911|Sixth Nizam
Mir Osman Ali Khan|1911 to 1948|Last; Operation Polo (1948)
@mysore|Mysore (Hyder Ali and Tipu)|Deccan|Modern|H7|Srirangapatna|1761 to 1799||1
Hyder Ali|1761 to 1782|Rose as commander; I and II Anglo-Mysore Wars
Tipu Sultan|1782 to 1799|Killed in IV Anglo-Mysore War
@sikhempire|Sikh Empire of Punjab|North|Modern|H7|Lahore|1799 to 1849||
Ranjit Singh|1801 to 1839|Treaty of Amritsar (1809); Kohinoor
Kharak Singh|1839 to 1840|Weak successor
Sher Singh|1841 to 1843|Assassinated
Duleep Singh|1843 to 1849|Last; Punjab annexed (1849)
@governorgeneral|Governors-General and Viceroys|All-India|Modern|H7|Calcutta, later Delhi|1773 to 1950||1
Warren Hastings|1773 to 1785|First GG of Bengal; Regulating Act; Rohilla war; impeached
Lord Cornwallis|1786 to 1793|Permanent Settlement; Cornwallis Code; III Anglo-Mysore War
Sir John Shore|1793 to 1798|Policy of non-intervention
Lord Wellesley|1798 to 1805|Subsidiary Alliance; IV Anglo-Mysore War; Fort William College
~Lord Cornwallis (2nd term)|1805|Died at Ghazipur soon after arrival
Sir George Barlow|1805 to 1807|Vellore mutiny (1806)
Lord Minto I|1807 to 1813|Treaty of Amritsar (1809); Charter Act 1813
Lord Hastings|1813 to 1823|Paramountcy; III Anglo-Maratha War; Anglo-Nepal War
Lord Amherst|1823 to 1828|First Anglo-Burmese War
Lord William Bentinck|1828 to 1835|Sati abolished (1829); English Education Act (1835); first GG of India (1833)
Sir Charles Metcalfe|1835 to 1836|Freed the press (1835)
Lord Auckland|1836 to 1842|First Anglo-Afghan War
Lord Ellenborough|1842 to 1844|Annexed Sindh (1843)
Lord Hardinge I|1844 to 1848|First Anglo-Sikh War
Lord Dalhousie|1848 to 1856|Doctrine of Lapse; railways (1853); Post Office Act; annexed Punjab and Awadh
Lord Canning|1856 to 1862|Revolt of 1857; first Viceroy (1858); Indian Councils Act 1861
Lord Elgin I|1862 to 1863|Wahabi movement suppressed
Sir John Lawrence|1864 to 1869|Policy of masterly inactivity (Afghanistan)
Lord Mayo|1869 to 1872|Financial decentralisation; first census (1872); assassinated in Andamans
Lord Northbrook|1872 to 1876|Kuka movement; Prince of Wales’s visit
Lord Lytton|1876 to 1880|Vernacular Press Act; Arms Act; Delhi Durbar (1877)
Lord Ripon|1880 to 1884|Local self-government (1882); Hunter Commission; Ilbert Bill; repealed VP Act
Lord Dufferin|1884 to 1888|INC founded (1885); Third Anglo-Burmese War
Lord Lansdowne|1888 to 1894|Indian Councils Act 1892; Durand Line (1893)
Lord Elgin II|1894 to 1899|Plague in Bombay; Chapekar brothers
Lord Curzon|1899 to 1905|Partition of Bengal; Universities Act; ASI revived
Lord Minto II|1905 to 1910|Morley-Minto reforms; Muslim League founded
Lord Hardinge II|1910 to 1916|Delhi Durbar 1911; capital to Delhi
Lord Chelmsford|1916 to 1921|Montford reforms; Rowlatt Act; Jallianwala Bagh
Lord Reading|1921 to 1926|Chauri Chaura; Kakori; Swaraj Party
Lord Irwin|1926 to 1931|Simon Commission; Dandi March; Gandhi-Irwin Pact
Lord Willingdon|1931 to 1936|Communal Award; Poona Pact; GoI Act 1935
Lord Linlithgow|1936 to 1944|August Offer; Cripps Mission; Quit India
Lord Wavell|1944 to 1947|Simla Conference; Cabinet Mission
Lord Mountbatten|1947 to 1948|3 June Plan; first GG of free India
C. Rajagopalachari|1948 to 1950|Only Indian Governor-General
@primeminister|Prime Ministers of India|All-India|Post-1947|H9|New Delhi|1947 to present||1
Jawaharlal Nehru|1947 to 1964|Planning; NAM; Panchsheel
Lal Bahadur Shastri|1964 to 1966|1965 war; Tashkent Declaration; “Jai Jawan Jai Kisan”
Indira Gandhi|1966 to 1977|Bank nationalisation; 1971 war; Emergency
Morarji Desai|1977 to 1979|First non-Congress PM (Janata)
Charan Singh|1979 to 1980|Never faced Parliament as PM
Indira Gandhi (2nd term)|1980 to 1984|Operation Blue Star; assassinated
Rajiv Gandhi|1984 to 1989|NPE 1986; 61st Amendment (voting age 18)
V.P. Singh|1989 to 1990|Mandal Commission report implemented
Chandra Shekhar|1990 to 1991|Gold pledged in BoP crisis
P.V. Narasimha Rao|1991 to 1996|Liberalisation (LPG)
~Atal Bihari Vajpayee (1st term)|1996|13-day government
H.D. Deve Gowda|1996 to 1997|United Front government
I.K. Gujral|1997 to 1998|Gujral Doctrine
Atal Bihari Vajpayee|1998 to 2004|Pokhran-II; Kargil
Manmohan Singh|2004 to 2014|RTI, MGNREGA
Narendra Modi|2014 to present|GST; NEP 2020
@ghaznavid|Ghaznavids|North-West|Early Medieval|H3|Ghazni, later Lahore|977 to 1186 CE|
Subuktigin|977 to 997|Founded Ghaznavid power; defeated the Hindushahi Jayapala
Mahmud of Ghazni|998 to 1030|About 17 raids; Somnath (1025); Alberuni and Firdausi at court
Masud I|1030 to 1040|Lost Khurasan to the Seljuks at Dandanqan (1040)
Khusrau Malik|1160 to 1186|Last Ghaznavid; lost Lahore to Muhammad Ghori
@hindushahi|Hindushahis|North-West|Early Medieval|H3|Udabhandapura (Waihind)|c. 9th c. to 1026 CE|“J-A-T-B”
Jayapala|c. 964 to 1001|Defeated by Subuktigin and Mahmud
Anandapala|c. 1001 to 1010|Defeated by Mahmud at Waihind (1008 to 1009)
Trilochanapala|c. 1010 to 1021|Lost the Punjab to Mahmud
Bhimapala|c. 1021 to 1026|Last Hindushahi
@safavid|Safavids of Persia|Persia|Medieval|H5|Tabriz, later Qazvin, then Isfahan|1501 to 1736|
Shah Ismail I|1501 to 1524|Founder; Shia Islam made state religion
Shah Tahmasp I|1524 to 1576|Sheltered Humayun
Shah Abbas I|1588 to 1629|Took Kandahar from the Mughals (1622)
Shah Safi|1629 to 1642|Lost Kandahar to the Mughals (1638)
Shah Abbas II|1642 to 1666|Retook Kandahar for good (1649)
@durrani|Durranis of Afghanistan|North-West|Modern|H7|Kandahar, later Kabul|1747 to 1842|
Ahmad Shah Abdali|1747 to 1772|Invaded India several times; Third Panipat (1761)
Timur Shah|1772 to 1793|Moved the capital to Kabul
Zaman Shah|1793 to 1801|His threatened invasion alarmed Wellesley
Shah Shuja|1803 to 1809, 1839 to 1842|Restored by the British in the First Anglo-Afghan War; gave the Koh-i-noor to Ranjit Singh
`;
  var cur = null;
  RAW.split('\n').forEach(function (line) {
    line = line.trim();
    if (!line) return;
    var p = line.split('|');
    if (line.charAt(0) === '@') {
      cur = { id: p[0].slice(1), name: p[1], region: p[2], era: p[3], u: p[4], capital: p[5], span: p[6], mn: p[7] || '', full: p[8] === '1', kings: [] };
      J.dyn.push(cur);
    } else if (cur) {
      var skip = p[0].charAt(0) === '~';
      cur.kings.push({ n: skip ? p[0].slice(1) : p[0], r: p[1] || '', f: p[2] || '', skip: skip });
    }
  });
})(window.JRF);
