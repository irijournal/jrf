
(function (J) {
J.hSchools = [
{ id: 'greek', n: 'Greek and Roman (classical)', r: 'W', era: '5th c. BCE to 2nd c. CE', core: 'History as inquiry into human deeds; eyewitness evidence; lessons for politics and morals.', mn: '“HT-PL-T”: Herodotus, Thucydides, Polybius, Livy, Tacitus (Greek to Roman in order).' },
{ id: 'chinese', n: 'Chinese official history', r: 'W', era: '1st c. BCE onward', core: 'State-sponsored dynastic histories; annals + biographies; Mandate of Heaven.', mn: 'Sima Qian started it, Ban Gu made it dynastic.' },
{ id: 'church', n: 'Medieval Christian (church) history', r: 'W', era: '4th to 14th c.', core: 'Providence guides history; time is linear from Creation to Judgement; universal chronicles.', mn: '“E-A-B”: Eusebius (church), Augustine (two cities), Bede (AD dating).' },
{ id: 'islamic', n: 'Arab and Islamic historiography', r: 'W', era: '9th to 15th c.', core: 'Chains of reporters (isnad); universal histories; Ibn Khaldun’s science of society.', mn: '“TMK”: Tabari (isnad), Masudi (Meadows of Gold), Khaldun (asabiyya).' },
{ id: 'renaissance', n: 'Renaissance humanism', r: 'W', era: '15th to 16th c.', core: 'Secular, man-centred history; philology exposes forgeries; politics studied realistically.', mn: 'Valla caught the fake Donation; Machiavelli caught the real politics.' },
{ id: 'erudite', n: 'Erudite (antiquarian) scholarship', r: 'W', era: '17th c.', core: 'Rules for testing charters and manuscripts: diplomatics, palaeography.', mn: 'Mabillon = Manuscripts.' },
{ id: 'enlight', n: 'Enlightenment', r: 'W', era: '18th c.', core: 'Reason and progress; history of civilisation and manners, not just kings; criticism of the church.', mn: '“V-M-G-H”: Voltaire, Montesquieu, Gibbon, Hume.' },
{ id: 'romantic', n: 'Romanticism and nationalism', r: 'W', era: 'late 18th to 19th c.', core: 'Each people has its own spirit (Volksgeist); feeling, nation and heroes matter.', mn: 'Herder’s Volk, Michelet’s France, Carlyle’s heroes.' },
{ id: 'speculative', n: 'Speculative philosophy of history', r: 'W', era: '18th to 20th c.', core: 'Grand patterns in the whole of history: stages, cycles, spirit, civilisations.', mn: '“V-H-S-T”: Vico (cycles), Hegel (spirit), Spengler (decline), Toynbee (challenge-response).' },
{ id: 'rankean', n: 'Scientific / Rankean history', r: 'W', era: '19th c.', core: 'Archives, critical method, seminars, footnotes; history as a professional discipline.', mn: 'Ranke’s seminar, then Mommsen, Droysen, Sybel; in England Acton and Bury.' },
{ id: 'positivist', n: 'Positivism', r: 'W', era: '19th c.', core: 'History should find general laws like natural science; facts first.', mn: 'Comte’s 3 stages + Buckle’s laws + Taine’s race-milieu-moment.' },
{ id: 'whig', n: 'Whig / liberal history', r: 'W', era: '19th to early 20th c.', core: 'English past as steady progress towards liberty and parliament.', mn: 'Macaulay, then (great-nephew) Trevelyan; Butterfield attacked it.' },
{ id: 'marxist', n: 'Marxist history', r: 'W', era: '19th to 20th c.', core: 'Mode of production, class struggle, base and superstructure drive change.', mn: 'Marx and Engels, Gramsci and British Marxists (Dobb, Hill, Hilton, Thompson, Hobsbawm)' },
{ id: 'idealist', n: 'Idealist / critical philosophy of history', r: 'W', era: 'late 19th to 20th c.', core: 'History is the study of human thought and meaning; understanding (Verstehen) not laws.', mn: 'Dilthey, Croce and then Collingwood: the mind behind the event.' },
{ id: 'analytic', n: 'Analytical philosophy of history', r: 'W', era: '20th c.', core: 'Logic of historical explanation: laws, colligation, prediction.', mn: 'Hempel’s laws vs Popper’s attack vs Walsh’s colligation.' },
{ id: 'relativist', n: 'Relativism and the objectivity debate', r: 'W', era: '20th c.', core: 'The historian’s present shapes what is written; facts are selected.', mn: 'Beard and Becker in USA, Carr in Britain.' },
{ id: 'annales', n: 'Annales school', r: 'W', era: '1929 onwards', core: 'Total history, problem-oriented history, mentalities, long-term structures; ties with geography, sociology.', mn: 'Gen 1: Febvre and Bloch; Gen 2: Braudel; Gen 3: Le Roy Ladurie, Le Goff, Duby, Ariès, Nora.' },
{ id: 'micro', n: 'Microhistory', r: 'W', era: '1970s onwards', core: 'A small case (one miller, one village) studied intensely to reveal a whole world.', mn: 'Ginzburg’s miller, Davis’s imposter, Levi’s exorcist.' },
{ id: 'cultural', n: 'New cultural history', r: 'W', era: '1970s onwards', core: 'Meanings, symbols, rituals; borrowing from anthropology.', mn: 'Geertz’s thick description, then Darnton’s cats.' },
{ id: 'postmodern', n: 'Postmodernism and the linguistic turn', r: 'W', era: '1960s onwards', core: 'History is a text/narrative; no single objective truth; suspicion of grand narratives.', mn: '“F-D-L-W”: Foucault, Derrida, Lyotard, White.' },
{ id: 'postcolonial', n: 'Postcolonial theory', r: 'W', era: '1978 onwards', core: 'How Western knowledge produced “the Orient” and the colonised.', mn: 'Said (Orientalism), Spivak (subaltern speak?), Bhabha (hybridity).' },
{ id: 'gender', n: 'Women’s and gender history', r: 'W', era: '1970s onwards', core: 'Recover women hidden from history; gender as a category of analysis.', mn: 'Rowbotham hidden, Kelly’s Renaissance and Scott’s gender category' },
{ id: 'global', n: 'World and global history', r: 'W', era: '1960s onwards', core: 'Connections, systems and comparisons across the whole world.', mn: 'McNeill (rise of West), Wallerstein (world-system) and Pomeranz (divergence)' },
{ id: 'quant', n: 'Quantitative and structural methods', r: 'W', era: '20th c.', core: 'Numbers, statistics, collective biography.', mn: 'Namier counted MPs; Fogel counted slaves’ output (cliometrics).' },
{ id: 'itihasa', n: 'Early Indian historical tradition', r: 'I', era: 'to 13th c.', core: 'Itihasa-purana, vamshavalis, prashastis and charitas (royal biographies).', mn: 'Bana (Harsha), Bilhana (Vikramaditya VI), Kalhana (Kashmir).' },
{ id: 'indopersian', n: 'Indo-Persian chronicles', r: 'I', era: '11th to 18th c.', core: 'Court histories in Persian: dynastic, didactic, often written for patrons.', mn: 'Minhaj, Barani, Abul Fazl, Badauni and Khafi Khan' },
{ id: 'orientalist', n: 'Orientalist scholarship', r: 'I', era: 'late 18th to 19th c.', core: 'Study of Sanskrit and classical India; admiration for an ancient golden age.', mn: 'Jones founded, Prinsep deciphered, Max Müller edited.' },
{ id: 'colonial', n: 'Colonial / imperialist and utilitarian', r: 'I', era: '19th to early 20th c.', core: 'India as static and despotic; British rule as improvement; Hindu-Muslim-British periods.', mn: 'Mill’s 3 periods, Smith’s despotism, Tod’s Rajputs.' },
{ id: 'nationalist', n: 'Nationalist historiography', r: 'I', era: 'late 19th to mid 20th c.', core: 'Answer colonial claims: India’s glorious past, self-government, economic drain.', mn: 'Jayaswal (republics), Raychaudhuri (political), Majumdar (11 volumes).' },
{ id: 'marxist-i', n: 'Marxist historiography (India)', r: 'I', era: '1940s onwards', core: 'Modes of production, feudalism, agrarian relations, class and economy.', mn: 'Kosambi founded; Sharma (feudalism), Habib (agrarian), Bipan (nationalism).' },
{ id: 'aligarh', n: 'Aligarh school', r: 'I', era: '1950s onwards', core: 'Medieval India from Persian sources: agrarian system, nobility, economy.', mn: 'Habib (father and son), Athar Ali, Nurul Hasan, Moosvi.' },
{ id: 'cambridge', n: 'Cambridge school', r: 'I', era: '1960s to 70s', core: 'Nationalism as competition among elites for power and patronage under British institutions.', mn: 'Seal started; Gallagher, Johnson, Brown, Bayly followed. Critics: “animal politics”.' },
{ id: 'subaltern', n: 'Subaltern Studies', r: 'I', era: '1982 onwards', core: 'History from below: peasants, tribals, workers as makers of history; critique of elite nationalism.', mn: 'Guha started (1982); Chatterjee, Amin, Chakrabarty, Pandey, Hardiman, Arnold.' },
{ id: 'gender-i', n: 'Gender history (India)', r: 'I', era: '1980s onwards', core: 'Women, caste and patriarchy; partition and memory.', mn: 'Chakravarti (brahmanical patriarchy), Sangari-Vaid (Recasting Women), Butalia (Partition).' },
{ id: 'dalit', n: 'Dalit and anti-caste history', r: 'I', era: '19th c. onwards', core: 'Caste as domination; history from the standpoint of the oppressed castes.', mn: 'Phule, Ambedkar and Omvedt, Zelliot' },
{ id: 'env-i', n: 'Environmental history (India)', r: 'I', era: '1980s onwards', core: 'Forests, water, wildlife and colonial ecology.', mn: 'Gadgil-Guha (Fissured Land), Guha (Unquiet Woods), Rangarajan (Fencing the Forest).' },
{ id: 'econ-i', n: 'Economic history (India)', r: 'I', era: '20th c. onwards', core: 'Trade, de-industrialisation, merchants and the Indian Ocean.', mn: 'K.N. Chaudhuri (Indian Ocean), Das Gupta (Surat), Tirthankar Roy.' },
{ id: 'state-i', n: 'Early medieval state formation', r: 'I', era: '1960s onwards', core: 'Feudal, segmentary and integrative models of the early medieval state.', mn: 'Sharma (feudal) vs Stein (segmentary) vs Chattopadhyaya and Kulke (integrative).' },
{ id: 'colknow', n: 'Colonial knowledge and caste', r: 'I', era: '1980s onwards', core: 'Census, survey and Orientalist scholarship shaped caste and “India”.', mn: 'Cohn (forms of knowledge), Dirks (castes of mind), Inden (imagining India).' }
];
var RAW = `
@herodotus|Herodotus|c. 484 to 425 BCE|W|greek
W|Histories (Greco-Persian Wars)|c-430
I|Called the “Father of History” by Cicero; his word historia means “inquiry”.
I|Collected oral reports while travelling; mixes customs, geography and stories: critics called him “father of lies”.
H|Hero-dotus = hero of dots: joined many travel stories into one history.
@thucydides|Thucydides|c. 460 to 400 BCE|W|greek
W|History of the Peloponnesian War|c-400
I|Eyewitness, critical and political: rejected gods as causes; reconstructed speeches.
I|Called the father of scientific (or political) history.
Q|A possession for all time
H|Thucy-dides = “touchy” about facts: strict and critical.
@xenophon|Xenophon|c. 430 to 354 BCE|W|greek
W|Anabasis|
W|Hellenica|
I|Continued Thucydides’ story; Anabasis tells the march of the Ten Thousand Greeks.
@polybius|Polybius|c. 200 to 118 BCE|W|greek
W|The Histories (rise of Rome)|
I|Pragmatic and universal history; explained how Rome conquered the Mediterranean.
I|Cycle of constitutions (anacyclosis): monarchy, tyranny, aristocracy, oligarchy, democracy and then mob rule.
@caesar|Julius Caesar|100 to 44 BCE|W|greek
W|Commentaries on the Gallic War|
I|Plain military memoir written in the third person.
@sallust|Sallust|86 to 35 BCE|W|greek
W|The Conspiracy of Catiline|
W|The Jugurthine War|
I|Moralist: Rome declined through greed and ambition.
@livy|Livy|59 BCE to 17 CE|W|greek
W|Ab Urbe Condita (History of Rome from its Founding)|
I|Patriotic, moral history of Rome with heroic examples (exempla).
@tacitus|Tacitus|c. 56 to 120 CE|W|greek
W|Germania|98
W|Annals|
W|Histories (Tacitus)|
W|Agricola|98
I|Wrote of imperial tyranny with sharp moral judgement.
Q|Sine ira et studio: without anger and bias
H|Tacit = silent but sharp: few words, deep judgement.
@plutarch|Plutarch|c. 46 to 119 CE|W|greek
W|Parallel Lives|
I|Paired biographies of Greeks and Romans to teach character and virtue.
@suetonius|Suetonius|c. 69 to 122 CE|W|greek
W|Lives of the Twelve Caesars|
I|Gossipy imperial biographies.
@sima-qian|Sima Qian|c. 145 to 86 BCE|W|chinese
W|Shiji (Records of the Grand Historian)|
I|Father of Chinese historiography: annals, tables, treatises and biographies.
H|Sima = “seema”: drew the borders of Chinese history.
@ban-gu|Ban Gu|32 to 92 CE|W|chinese
W|Hanshu (Book of Han)|
I|First single-dynasty history: the model for later official dynastic histories.
@eusebius|Eusebius of Caesarea|c. 260 to 339|W|church
W|Ecclesiastical History|
W|Chronicle (Eusebius)|
I|Father of church history; used documents and lists of bishops.
@augustine|St Augustine|354 to 430|W|church
W|The City of God|c426
I|Two cities: the earthly city and the city of God; history moves in a straight line guided by Providence.
C|Linear providential history|Time runs one way from Creation to the Last Judgement, guided by God
H|Augustine wrote after Rome was sacked (410): Rome falls, God’s city stays.
@orosius|Orosius|c. 375 to 420|W|church
W|Seven Books of History against the Pagans|
I|Pupil of Augustine; argued Christianity did not cause Rome’s troubles.
@gregory|Gregory of Tours|538 to 594|W|church
W|History of the Franks|
I|Main source for Merovingian Gaul.
@bede|Bede|673 to 735|W|church
W|Ecclesiastical History of the English People|731
I|Popularised Anno Domini (AD) dating; careful about sources.
C|Anno Domini dating|Counting years from the birth of Christ, popularised by Bede
H|Bede = Bed-time AD: the year count you sleep with.
@einhard|Einhard|c. 775 to 840|W|church
W|Life of Charlemagne|
I|Court biography modelled on Suetonius.
@otto|Otto of Freising|c. 1114 to 1158|W|church
W|The Two Cities (Chronicle)|
I|Universal chronicle following Augustine’s two-cities idea.
@froissart|Jean Froissart|c. 1337 to 1405|W|church
W|Chronicles (Hundred Years’ War)|
I|Chivalric chronicle of the Hundred Years’ War.
@tabari|Al-Tabari|839 to 923|W|islamic
W|History of the Prophets and Kings|
I|Universal history built on chains of reporters (isnad), giving variant reports side by side.
C|Isnad|Chain of transmitters used to test a report
@masudi|Al-Masudi|c. 896 to 956|W|islamic
W|Meadows of Gold (Muruj al-Dhahab)|
I|Traveller-historian; called the “Herodotus of the Arabs”.
@ibn-athir|Ibn al-Athir|1160 to 1233|W|islamic
W|The Complete History (al-Kamil fi al-Tarikh)|
I|Universal history up to the Mongol invasions.
@ibn-khaldun|Ibn Khaldun|1332 to 1406|W|islamic
W|Muqaddimah|1377
W|Kitab al-Ibar|
I|Group solidarity (asabiyya) lets desert peoples conquer cities; luxury weakens them; dynasties rise and fall in about three or four generations.
I|Laid rules for criticising reports; seen as a founder of sociology and the philosophy of history.
C|Asabiyya|Group feeling or social solidarity that drives the rise and fall of dynasties
H|Khaldun = “Khandaan”: families rise with asabiyya and fall in 3 to 4 generations.
@bruni|Leonardo Bruni|c. 1370 to 1444|W|renaissance
W|History of the Florentine People|
I|Humanist civic history; often credited with the three-part division ancient-medieval-modern.
@valla|Lorenzo Valla|1407 to 1457|W|renaissance
W|On the Donation of Constantine|1440
I|Proved the Donation of Constantine a forgery by its Latin: a landmark of source criticism.
H|Valla = “Wah, fake pakda!”: language gave the forgery away.
@machiavelli|Niccolò Machiavelli|1469 to 1527|W|renaissance
W|The Prince|1513
W|Discourses on Livy|
W|Florentine Histories|
I|Politics as it is, not as it ought to be; used history for lessons of statecraft.
@guicciardini|Francesco Guicciardini|1483 to 1540|W|renaissance
W|History of Italy (Storia d’Italia)|
I|Critical political history from diplomatic documents.
@bodin|Jean Bodin|1530 to 1596|W|renaissance
W|Method for the Easy Comprehension of History|1566
I|Early method of reading histories; climate shapes peoples.
@mabillon|Jean Mabillon|1632 to 1707|W|erudite
W|De re diplomatica|1681
I|Founded diplomatics and palaeography: rules to test the age and authenticity of charters.
C|Diplomatics|Critical study of documents and charters to test their authenticity
@vico|Giambattista Vico|1668 to 1744|W|speculative
W|The New Science (Scienza Nuova)|1725
I|We can know history because humans made it (verum factum).
I|Three ages: gods, heroes, men, repeating in cycles (corsi e ricorsi).
C|Verum factum|The true is what has been made: humans can know history because they made it
C|Corsi e ricorsi|Recurring cycles of the ages of gods, heroes and men
H|Vico = “Vicious cycle”: ages come and come back.
@montesquieu|Montesquieu|1689 to 1755|W|enlight
W|The Spirit of the Laws|1748
I|Climate and geography shape laws and government; separation of powers.
@voltaire|Voltaire|1694 to 1778|W|enlight
W|The Age of Louis XIV|1751
W|Essay on the Customs and Spirit of Nations|1756
I|Coined the phrase “philosophy of history”; wrote history of civilisation and manners, not just wars.
H|Voltaire = Volt of light: Enlightenment’s spark.
@hume|David Hume|1711 to 1776|W|enlight
W|History of England|1754
I|Sceptical philosopher-historian; human nature is constant.
@robertson|William Robertson|1721 to 1793|W|enlight
W|An Historical Disquisition concerning Ancient India|1791
W|History of America|1777
I|Enlightenment historian who wrote admiringly of ancient Indian civilisation.
@gibbon|Edward Gibbon|1737 to 1794|W|enlight
W|The Decline and Fall of the Roman Empire|1776
I|Blamed Rome’s fall partly on Christianity and barbarian invasions.
Q|The triumph of barbarism and religion
H|Gibbon = “Gir-bin”: the fall of Rome.
@kant|Immanuel Kant|1724 to 1804|W|enlight
W|Idea for a Universal History with a Cosmopolitan Purpose|1784
I|History moves, through conflict (“unsocial sociability”), towards a lawful world order.
@condorcet|Condorcet|1743 to 1794|W|enlight
W|Sketch for a Historical Picture of the Progress of the Human Mind|1795
I|Human progress in ten stages, the tenth still to come.
@herder|Johann Gottfried Herder|1744 to 1803|W|romantic,speculative
W|Ideas on the Philosophy of History of Humanity|1784
I|Every people has its own spirit (Volksgeist) and must be judged by its own standards.
C|Volksgeist|The spirit of a people expressed in its language and culture
H|Herder = herd: each herd (people) has its own spirit.
@hegel|G.W.F. Hegel|1770 to 1831|W|speculative
W|Lectures on the Philosophy of History|1837
I|World Spirit (Weltgeist) unfolds through the dialectic; the state is its highest form.
I|Called India and China outside the movement of history: an idea later criticised.
Q|World history is the progress of the consciousness of freedom
C|Weltgeist|World Spirit unfolding through history
C|Cunning of reason|Reason uses human passions to achieve its own ends
H|Hegel = “Hey, Geist!”: the Spirit marches.
@niebuhr|Barthold Georg Niebuhr|1776 to 1831|W|rankean
W|Roman History (Niebuhr)|1811
I|Pioneer of critical method: separated legend from fact in early Rome.
@ranke|Leopold von Ranke|1795 to 1886|W|rankean
W|Histories of the Latin and Germanic Peoples|1824
W|History of the Popes|1834
I|Show the past “wie es eigentlich gewesen”, as it actually was, from archives and original documents.
I|Seminar method at Berlin; father of modern scientific history.
Q|Every epoch is immediate to God
C|Wie es eigentlich gewesen|To show the past “as it actually was”, from original sources
H|Ranke = Rank-1 archives: original documents first.
@comte|Auguste Comte|1798 to 1857|W|positivist
W|Course in Positive Philosophy|1830
I|Law of three stages: theological, metaphysical and then positive (scientific); coined “sociology”.
C|Law of three stages|Human thought passes through theological, metaphysical and positive stages
H|Comte = Count 3: three stages.
@michelet|Jules Michelet|1798 to 1874|W|romantic
W|History of France|1833
I|Romantic nationalist; gave “Renaissance” its meaning as a period; history as resurrection of the past.
@carlyle|Thomas Carlyle|1795 to 1881|W|romantic
W|The French Revolution: A History|1837
W|On Heroes, Hero-Worship and the Heroic in History|1841
I|Great men make history (Great Man theory).
Q|The history of the world is but the biography of great men
C|Great Man theory|History is shaped mainly by heroic individuals
H|Carlyle = car of heroes.
@macaulay|T.B. Macaulay|1800 to 1859|W|whig
W|History of England from the Accession of James II|1848
W|Minute on Indian Education|1835
I|Classic Whig historian of English progress; in India pushed English education.
@droysen|Johann Gustav Droysen|1808 to 1884|W|rankean
W|Outline of the Principles of History (Grundriss der Historik)|1868
I|Prussian school; history aims at understanding (Verstehen) rather than causal explanation.
@mommsen|Theodor Mommsen|1817 to 1903|W|rankean
W|History of Rome|1854
W|Corpus Inscriptionum Latinarum (director)|
I|Great Roman historian and epigraphist; won the Nobel Prize for Literature (1902).
@sybel|Heinrich von Sybel|1817 to 1895|W|rankean
W|Historische Zeitschrift (journal founded)|1859
I|Prussian school; founded the first major professional history journal.
@burckhardt|Jacob Burckhardt|1818 to 1897|W|other
W|The Civilization of the Renaissance in Italy|1860
I|Cultural history: Renaissance as birth of the individual and of the state as a work of art.
@marx|Karl Marx|1818 to 1883|W|marxist
W|The Communist Manifesto (with Engels)|1848
W|The Eighteenth Brumaire of Louis Bonaparte|1852
W|A Contribution to the Critique of Political Economy|1859
W|Capital (Das Kapital), vol. I|1867
I|Historical materialism: the economic base shapes the political and ideological superstructure.
I|Stages: primitive communism, slavery, feudalism, capitalism, socialism; Asiatic mode of production for the East.
Q|The history of all hitherto existing society is the history of class struggles
Q|Men make their own history, but not just as they please
C|Base and superstructure|Economic relations (base) shape law, politics and ideas (superstructure)
C|Asiatic mode of production|Marx’s idea of self-sufficient villages under a despotic state, without private land
H|Marx = marks of class on every page.
@engels|Friedrich Engels|1820 to 1895|W|marxist
W|The Condition of the Working Class in England|1845
W|The Origin of the Family, Private Property and the State|1884
I|Marx’s partner; linked family, property and the rise of the state.
@buckle|H.T. Buckle|1821 to 1862|W|positivist
W|History of Civilization in England|1857
I|Positivist: climate, food and soil shape societies; history should find general laws.
@taine|Hippolyte Taine|1828 to 1893|W|positivist
W|History of English Literature|1863
I|Culture explained by race, milieu and moment.
C|Race, milieu, moment|Taine’s three determinants of a culture
@fustel|Fustel de Coulanges|1830 to 1889|W|positivist
W|The Ancient City|1864
I|Strict reliance on documents; religion shaped the ancient family and city.
@treitschke|Heinrich von Treitschke|1834 to 1896|W|rankean
W|German History in the Nineteenth Century|1879
I|Prussian school; nationalist historian of German unification.
@acton|Lord Acton|1834 to 1902|W|rankean
W|Cambridge Modern History (planned)|
I|Liberal Catholic; promoted scientific history in England.
Q|Study problems, not periods
Q|Power tends to corrupt, and absolute power corrupts absolutely
@dilthey|Wilhelm Dilthey|1833 to 1911|W|idealist
W|Introduction to the Human Sciences|1883
I|Human sciences differ from natural sciences; they need understanding (Verstehen) of lived experience.
C|Verstehen|Interpretive understanding of human meaning, from the inside
@bernheim|Ernst Bernheim|1850 to 1942|W|rankean
W|Textbook of Historical Method (Lehrbuch der historischen Methode)|1889
I|Standard German manual of external and internal criticism.
@langlois-seignobos|Langlois and Seignobos||W|rankean
W|Introduction to the Study of History|1898
I|French manual of method: heuristics, external and internal criticism, synthesis.
Q|No documents, no history
@turner|Frederick Jackson Turner|1861 to 1932|W|other
W|The Significance of the Frontier in American History|1893
I|The moving frontier shaped American democracy and character.
C|Frontier thesis|The western frontier shaped American democracy
@bury|J.B. Bury|1861 to 1927|W|rankean
W|The Science of History (inaugural lecture)|1903
W|The Idea of Progress|1920
Q|History is a science, no less and no more
@weber|Max Weber|1864 to 1920|W|other
W|The Protestant Ethic and the Spirit of Capitalism|1905
I|Ideas (Calvinist ethic) helped shape capitalism; ideal types as tools of analysis.
C|Ideal type|A model built by stressing key features, used to compare real cases
@croce|Benedetto Croce|1866 to 1952|W|idealist
W|Theory and History of Historiography|1917
W|History as the Story of Liberty|1938
Q|All history is contemporary history
H|Croce = “Kar se”: the past is written from today.
@trevelyan|G.M. Trevelyan|1876 to 1962|W|whig
W|Clio, a Muse|1913
W|English Social History|1944
I|Great-nephew of Macaulay; history as literature; social history as “history with the politics left out”.
@beard|Charles Beard|1874 to 1948|W|relativist
W|An Economic Interpretation of the Constitution of the United States|1913
W|Written History as an Act of Faith|1933
I|Economic interests shaped the US Constitution; objectivity is a “noble dream”.
@becker|Carl Becker|1873 to 1945|W|relativist
W|Everyman His Own Historian|1931
I|Every person constructs a past; history is relative to the present.
@febvre|Lucien Febvre|1878 to 1956|W|annales
W|A Geographical Introduction to History|1922
W|The Problem of Unbelief in the Sixteenth Century: The Religion of Rabelais|1942
W|Annales d’histoire économique et sociale (founded with Bloch)|1929
I|Co-founder of Annales; mentalities (outillage mental); problem-oriented history.
C|Histoire-problème|History that starts from a question, not a narrative of events
@spengler|Oswald Spengler|1880 to 1936|W|speculative
W|The Decline of the West|1918
I|Cultures are organisms that grow, mature and die; the West was in its decline (“civilisation” phase).
H|Spengler = “Spring-ler”: cultures pass from spring to winter.
@bloch|Marc Bloch|1886 to 1944|W|annales
W|The Royal Touch|1924
W|French Rural History|1931
W|Feudal Society|1939
W|The Historian’s Craft|1949
I|Co-founder of Annales; comparative history and mentalities; shot by the Nazis (1944).
I|Regressive method: read the past backwards from the present landscape.
C|Total history|Study every side of a society (economy, social structure and mentality) together
H|Bloch = block of Annales, with Febvre.
@namier|Lewis Namier|1888 to 1960|W|quant
W|The Structure of Politics at the Accession of George III|1929
I|Studied politics through careers of individual MPs (prosopography / collective biography).
C|Prosopography|Collective biography of a group to reveal patterns
@toynbee|Arnold Toynbee|1889 to 1975|W|speculative
W|A Study of History|1934
I|Civilisations grow by responding to challenges; a creative minority leads; about 21 civilisations studied.
C|Challenge and response|Civilisations grow by meeting challenges and decay when they fail
H|Toynbee = “Toy-be”: 21 civilisations like 21 toys, each challenged.
@collingwood|R.G. Collingwood|1889 to 1943|W|idealist
W|The Idea of History|1946
I|The historian re-enacts past thought; every event has an outside (action) and an inside (thought).
Q|All history is the history of thought
C|Re-enactment|The historian rethinks the thoughts of past actors
H|Collingwood = “call in the wood”: call back the thought.
@gramsci|Antonio Gramsci|1891 to 1937|W|marxist
W|Prison Notebooks|
I|Hegemony: rule by consent as well as force; “subaltern” classes: terms later used by Subaltern Studies.
C|Hegemony|Domination through consent and culture, not only force
C|Subaltern|Subordinate groups outside the ruling bloc (Gramsci’s term)
@carr|E.H. Carr|1892 to 1982|W|relativist
W|What is History?|1961
W|A History of Soviet Russia|1950
I|Facts do not speak for themselves; the historian selects them.
Q|An unending dialogue between the present and the past
Q|Study the historian before you begin to study the facts
H|Carr = car driven by the historian: facts are passengers.
@butterfield|Herbert Butterfield|1900 to 1979|W|other
W|The Whig Interpretation of History|1931
I|Attacked judging the past by present values and seeing it as steady progress.
C|Whig interpretation|Reading the past as steady progress leading to the present
@oakeshott|Michael Oakeshott|1901 to 1990|W|idealist
W|Experience and its Modes|1933
I|History is one mode of experience: the past for its own sake, not the practical past.
@braudel|Fernand Braudel|1902 to 1985|W|annales
W|The Mediterranean and the Mediterranean World in the Age of Philip II|1949
W|Civilization and Capitalism, 15th to 18th Century|1979
I|Three levels of time: geographical (longue durée), social (conjunctures), individual (events).
Q|Events are dust
C|Longue durée|Very slow, long-term time of geography and structures
H|Braudel = broad-el: the broadest, longest time.
@popper|Karl Popper|1902 to 1994|W|analytic
W|The Poverty of Historicism|1957
W|The Open Society and Its Enemies|1945
I|Attacked “historicism”: the claim that history follows laws allowing prediction.
@hempel|Carl Hempel|1905 to 1997|W|analytic
W|The Function of General Laws in History|1942
I|Covering-law model: explaining an event means bringing it under general laws.
C|Covering-law model|Explanation by deducing an event from general laws
@wittfogel|Karl Wittfogel|1896 to 1988|W|other
W|Oriental Despotism|1957
I|Hydraulic societies: large irrigation works produced despotic states in Asia.
C|Hydraulic society|Despotic state built on control of large irrigation works
@dobb|Maurice Dobb|1900 to 1976|W|marxist
W|Studies in the Development of Capitalism|1946
I|Started the transition debate (feudalism to capitalism) with Paul Sweezy.
@beauvoir|Simone de Beauvoir|1908 to 1986|W|gender
W|The Second Sex|1949
Q|One is not born, but rather becomes, a woman
@walsh|W.H. Walsh|1913 to 1986|W|analytic
W|An Introduction to Philosophy of History|1951
I|Colligation: explaining events by grouping them under a unifying concept.
C|Colligation|Grouping events under a general idea to explain them
@hill|Christopher Hill|1912 to 2003|W|marxist
W|The World Turned Upside Down|1972
I|British Marxist historian of the English Revolution and radical sects.
@aries|Philippe Ariès|1914 to 1984|W|annales
W|Centuries of Childhood|1960
I|Argued childhood as a separate stage is a modern idea.
@hilton|Rodney Hilton|1916 to 2002|W|marxist
W|Bond Men Made Free|1973
I|British Marxist historian of medieval peasants and the 1381 revolt.
@hobsbawm|Eric Hobsbawm|1917 to 2012|W|marxist
W|Primitive Rebels|1959
W|The Age of Revolution|1962
W|Bandits|1969
W|The Age of Capital|1975
W|The Invention of Tradition (with Ranger)|1983
W|The Age of Empire|1987
W|The Age of Extremes|1994
I|Social banditry; invented traditions; the “short twentieth century” (1914 to 1991).
C|Social banditry|Peasant outlaws seen by their own people as heroes or avengers
C|Invented tradition|Recent practices presented as ancient to give legitimacy
C|Short twentieth century|1914 to 1991, from the First World War to the fall of the USSR
H|Hobsbawm’s “Ages”: Revolution, Capital, Empire and then Extremes.
@mcneill|William H. McNeill|1917 to 2016|W|global
W|The Rise of the West|1963
I|World history of contacts and diffusion between civilisations.
@lerner|Gerda Lerner|1920 to 2013|W|gender
W|The Creation of Patriarchy|1986
I|Patriarchy is historical, not natural.
@elton|G.R. Elton|1921 to 1994|W|other
W|The Practice of History|1967
I|Defended empirical, archive-based history against Carr’s relativism.
@duby|Georges Duby|1919 to 1996|W|annales
W|The Three Orders: Feudal Society Imagined|1978
I|Medieval mentalities: those who pray, fight and work.
@le-goff|Jacques Le Goff|1924 to 2014|W|annales
W|Medieval Civilization|1964
I|Third-generation Annales; anthropology of the Middle Ages; “new history”.
@lyotard|Jean-François Lyotard|1924 to 1998|W|postmodern
W|The Postmodern Condition|1979
Q|Incredulity toward metanarratives
C|Metanarrative|A grand story that claims to explain all of history (e.g. progress, Marxism)
@thompson|E.P. Thompson|1924 to 1993|W|marxist
W|The Making of the English Working Class|1963
W|History from Below (essay)|1966
W|The Moral Economy of the English Crowd|1971
I|Class is made through experience; history from below.
Q|Rescue ordinary people from the enormous condescension of posterity
C|Moral economy|Crowd’s idea of a just price and fair practice, used to justify food riots
C|History from below|History of ordinary people, not elites
H|Thompson “made” the working class: from below.
@foucault|Michel Foucault|1926 to 1984|W|postmodern
W|Madness and Civilization|1961
W|The Archaeology of Knowledge|1969
W|Discipline and Punish|1975
W|The History of Sexuality, vol. I|1976
I|Power and knowledge are linked; genealogy of prisons, madness, sexuality; discourse and episteme.
C|Power/knowledge|Knowledge is produced by and supports power
C|Genealogy|Tracing how present practices came about through power, not progress
C|Panopticon|Prison where inmates feel always watched: model of modern discipline
@geertz|Clifford Geertz|1926 to 2006|W|cultural
W|The Interpretation of Cultures|1973
I|Anthropologist; culture as a text to be read through thick description (Balinese cockfight).
C|Thick description|Description of an action with its layers of cultural meaning
@fogel|Robert Fogel|1926 to 2013|W|quant
W|Time on the Cross (with Engerman)|1974
I|Cliometrics: economic theory and statistics applied to history; Nobel Prize in Economics (1993).
C|Cliometrics|Use of economic theory and statistics in history
@le-roy-ladurie|Emmanuel Le Roy Ladurie|1929 to 2023|W|annales
W|The Peasants of Languedoc|1966
W|Montaillou|1975
I|Third-generation Annales; Montaillou rebuilt a heretic village from an Inquisition register; “motionless history”.
@derrida|Jacques Derrida|1930 to 2004|W|postmodern
W|Of Grammatology|1967
I|Deconstruction: texts have no fixed meaning.
Q|There is nothing outside the text
C|Deconstruction|Reading that exposes unstable meanings and hidden oppositions in a text
@wallerstein|Immanuel Wallerstein|1930 to 2019|W|global
W|The Modern World-System, vol. I|1974
I|Capitalist world-economy of core, semi-periphery and periphery from the 16th century.
C|World-system theory|Global capitalist economy divided into core, semi-periphery and periphery
@nora|Pierre Nora|1931 to 2025|W|annales
W|Realms of Memory (Les Lieux de mémoire)|1984
I|Sites of memory: places, symbols and rituals where a nation remembers.
C|Lieux de mémoire|Sites of memory where collective memory is anchored
@crosby|Alfred Crosby|1931 to 2018|W|global
W|The Columbian Exchange|1972
W|Ecological Imperialism|1986
I|Plants, animals and germs crossing the Atlantic changed world history.
C|Columbian Exchange|Transfer of plants, animals and diseases between the Old and New Worlds after 1492
@white|Hayden White|1928 to 2018|W|postmodern
W|Metahistory|1973
I|Histories are narratives with plots (romance, tragedy, comedy, satire) and tropes.
C|Emplotment|Shaping events into a story with a plot type
H|White = writer: historians write like novelists.
@davis|Natalie Zemon Davis|1928 to 2023|W|micro
W|The Return of Martin Guerre|1983
I|Microhistory of a famous impostor case in 16th-century France.
@frank|Andre Gunder Frank|1929 to 2005|W|global
W|ReOrient|1998
I|Asia, especially China, was the centre of the world economy before 1800; dependency theory.
@said|Edward Said|1935 to 2003|W|postcolonial
W|Orientalism|1978
W|Culture and Imperialism|1993
I|Western scholarship constructed “the Orient” as exotic and inferior to justify domination.
C|Orientalism|Western way of representing the East as backward and other, tied to power
H|Said = “said” things about the East: and power wrote them.
@ginzburg|Carlo Ginzburg|1939 to 2026|W|micro
W|The Cheese and the Worms|1976
I|Microhistory of the miller Menocchio; evidential (clue) paradigm.
C|Microhistory|Intensive study of a small case to reveal larger structures
@darnton|Robert Darnton|b. 1939|W|cultural
W|The Great Cat Massacre|1984
I|Cultural history of meanings in 18th-century France.
@levi|Giovanni Levi|b. 1939|W|micro
W|Inheriting Power|1985
I|Italian microhistorian of a village exorcist.
@anderson|Perry Anderson|b. 1938|W|marxist
W|Passages from Antiquity to Feudalism|1974
W|Lineages of the Absolutist State|1974
I|Marxist comparative history of state forms.
@brenner|Robert Brenner|b. 1943|W|marxist
W|Agrarian Class Structure and Economic Development in Pre-Industrial Europe|1976
I|Class relations, not population, explain different paths of development (Brenner debate).
@spivak|Gayatri Chakravorty Spivak|b. 1942|W|postcolonial,subaltern
W|Can the Subaltern Speak?|1988
I|The subaltern woman is silenced by both colonial and native patriarchal discourse.
C|Strategic essentialism|Temporarily accepting a group identity for political action
@scott|Joan Wallach Scott|b. 1941|W|gender
W|Gender: A Useful Category of Historical Analysis|1986
I|Gender is a primary way of signifying relations of power.
@kelly|Joan Kelly|1928 to 1982|W|gender
W|Did Women Have a Renaissance?|1977
I|Periods look different when seen from women’s lives.
@rowbotham|Sheila Rowbotham|b. 1943|W|gender
W|Hidden from History|1973
I|Recovering women’s lives from socialist-feminist perspective.
@paul-thompson|Paul Thompson|b. 1935|W|other
W|The Voice of the Past: Oral History|1978
I|Pioneer of oral history method.
@fukuyama|Francis Fukuyama|b. 1952|W|other
W|The End of History and the Last Man|1992
I|After the Cold War, liberal democracy is the end point of ideological evolution.
@jenkins|Keith Jenkins||W|postmodern
W|Re-thinking History|1991
I|History is a discourse about the past, never the past itself.
@munslow|Alun Munslow|1947 to 2019|W|postmodern
W|Deconstructing History|1997
I|History as narrative construction.
@evans|Richard J. Evans|b. 1947|W|other
W|In Defence of History|1997
I|Defended historical knowledge against postmodern scepticism.
@marwick|Arthur Marwick|1936 to 2006|W|other
W|The Nature of History|1970
I|Textbook on historical method and primary versus secondary sources.
@bhabha|Homi K. Bhabha|b. 1949|W|postcolonial
W|The Location of Culture|1994
I|Hybridity, mimicry and ambivalence in colonial encounters.
C|Hybridity|Mixed cultural forms produced by colonial contact
@chakrabarty|Dipesh Chakrabarty|b. 1948|W|postcolonial,subaltern
W|Rethinking Working-Class History: Bengal 1890 to 1940|1989
W|Provincializing Europe|2000
I|Europe’s categories are not universal; they must be “provincialized”.
C|Provincializing Europe|Treating European ideas as one regional tradition, not a universal standard
@pomeranz|Kenneth Pomeranz|b. 1958|W|global
W|The Great Divergence|2000
I|China’s Yangzi delta and England were alike until c. 1800; coal and colonies made the difference.
C|Great Divergence|Why Europe pulled ahead of Asia economically after c. 1800
@abu-lughod|Janet Abu-Lughod|1928 to 2013|W|global
W|Before European Hegemony|1989
I|A 13th-century world system linked Europe, the Middle East and Asia.
@burke|Peter Burke|b. 1937|W|cultural
W|The French Historical Revolution: The Annales School, 1929 to 1989|1990
W|What is Cultural History?|2004
I|British historian of the Annales school and of cultural history.
@hunt|Lynn Hunt|b. 1945|W|cultural
W|The New Cultural History (ed.)|1989
I|Gave the name to the new cultural history.
@skinner|Quentin Skinner|b. 1940|W|other
W|Meaning and Understanding in the History of Ideas|1969
I|Cambridge school of intellectual history: read texts in their linguistic context.
@lovejoy|Arthur Lovejoy|1873 to 1962|W|other
W|The Great Chain of Being|1936
I|Founder of the history of ideas (unit-ideas).
@erikson|Erik Erikson|1902 to 1994|W|other
W|Young Man Luther|1958
I|Psychohistory: psychoanalysis applied to historical figures.
C|Psychohistory|Using psychology to explain historical actors
@chartier|Roger Chartier|b. 1945|W|annales,cultural
W|The Cultural Origins of the French Revolution|1990
I|Fourth-generation Annales; history of books and reading.
@kalhana|Kalhana|12th c.|I|itihasa
W|Rajatarangini|1148
I|Verse history of the kings of Kashmir; seen as the first true historical work of India; stresses impartiality.
H|Kalhana = “Kal ka”: Kashmir’s yesterday.
@bana|Banabhatta|7th c.|I|itihasa
W|Harshacharita|
W|Kadambari|
I|Court poet of Harsha; first major historical biography (charita) in Sanskrit.
@bilhana|Bilhana|11th c.|I|itihasa
W|Vikramankadevacharita|
I|Biography of the Chalukya king Vikramaditya VI of Kalyani.
@sandhyakara|Sandhyakaranandin|c. 12th c.|I|itihasa
W|Ramacharita|
I|Double-meaning poem on Rama and the Pala king Ramapala (Kaivarta revolt).
@merutunga|Merutunga|14th c.|I|itihasa
W|Prabandhachintamani|1305
I|Jain prabandha (anecdotal history) of western India.
@alberuni|Alberuni|973 to 1048|I|indopersian
W|Kitab-ul-Hind (Tahqiq-i-Hind)|c1030
I|Came with Mahmud of Ghazni; studied Sanskrit; noted that Indians did not record history in order.
@minhaj|Minhaj-us-Siraj|b. 1193|I|indopersian
W|Tabaqat-i-Nasiri|1260
I|History of the early Delhi Sultans, dedicated to Nasiruddin Mahmud.
@barani|Ziauddin Barani|c. 1285 to 1357|I|indopersian
W|Tarikh-i-Firoz Shahi|1357
W|Fatawa-i-Jahandari|
I|Didactic history: history teaches rulers; favoured the high-born and orthodox rule (zawabit, state laws).
H|Barani = “bura-bhala”: judged every Sultan.
@khusrau|Amir Khusrau|1253 to 1325|I|indopersian
W|Khazain-ul-Futuh|
W|Qiran-us-Sadain|
W|Nuh Sipihr|
I|Poet-historian of the Khaljis; praised India in Nuh Sipihr.
@isami|Isami|14th c.|I|indopersian
W|Futuh-us-Salatin|
I|Verse history of the Sultans; critical of Muhammad bin Tughlaq.
@afif|Shams-i-Siraj Afif|14th c.|I|indopersian
W|Tarikh-i-Firoz Shahi (Afif)|
I|Detailed account of Firoz Shah Tughlaq’s reign.
@babur|Babur|1483 to 1530|I|indopersian
W|Baburnama (Tuzuk-i-Baburi)|
I|Memoir in Chaghatai Turkish; frank observations of Hindustan.
@abul-fazl|Abul Fazl|1551 to 1602|I|indopersian
W|Akbarnama|
W|Ain-i-Akbari|1598
I|Official, rational history of Akbar; sulh-i-kul; detailed statistics of the empire.
H|Abul Fazl = A for Akbar: Akbarnama + Ain.
@badauni|Abdul Qadir Badauni|1540 to c. 1615|I|indopersian
W|Muntakhab-ut-Tawarikh|1595
I|Orthodox critic of Akbar’s religious experiments; wrote secretly.
@nizamuddin|Nizamuddin Ahmad|d. 1594|I|indopersian
W|Tabaqat-i-Akbari|1593
I|First Persian history to treat India as a whole, region by region.
@ferishta|Muhammad Qasim Ferishta|c. 1560 to 1620|I|indopersian
W|Tarikh-i-Ferishta (Gulshan-i-Ibrahimi)|
I|History of India and the Deccan written at Bijapur.
@lahori|Abdul Hamid Lahori|d. 1654|I|indopersian
W|Padshahnama (Badshahnama)|
I|Official history of Shah Jahan’s reign.
@khafi-khan|Khafi Khan|c. 1664 to 1732|I|indopersian
W|Muntakhab-ul-Lubab|
I|Wrote secretly on Aurangzeb’s reign and later Mughals.
@ghulam-husain|Ghulam Husain Tabatabai||I|indopersian
W|Siyar-ul-Mutakhkhirin|1781
I|Critical account of 18th-century Bengal and early British rule.
@jones|William Jones|1746 to 1794|I|orientalist
W|Asiatic Society of Bengal (founded)|1784
I|Saw the link of Sanskrit with Greek and Latin (Indo-European); identified Sandrocottus with Chandragupta Maurya.
H|Jones = joins languages: Sanskrit + Greek + Latin.
@colebrooke|H.T. Colebrooke|1765 to 1837|I|orientalist
W|On the Vedas|1805
I|Sanskritist who wrote on the Vedas, law and astronomy.
@wilkins|Charles Wilkins|1749 to 1836|I|orientalist
W|Bhagavad Gita (English translation)|1785
I|First English translation of the Gita; helped make Bengali type.
@prinsep|James Prinsep|1799 to 1840|I|orientalist
W|Decipherment of Brahmi|1837
I|Deciphered Brahmi and Kharoshthi; identified “Devanampiya Piyadasi”.
@max-muller|Max Müller|1823 to 1900|I|orientalist
W|A History of Ancient Sanskrit Literature|1859
W|Sacred Books of the East (ed.)|1879
I|Edited the Rigveda; popularised the idea of an Aryan race of language speakers.
@cunningham|Alexander Cunningham|1814 to 1893|I|orientalist
W|The Ancient Geography of India|1871
I|First Director-General of the Archaeological Survey of India; used Hiuen Tsang to locate sites.
@orme|Robert Orme|1728 to 1801|I|colonial
W|A History of the Military Transactions of the British Nation in Indostan|1763
I|Company historian of the Carnatic wars.
@dow|Alexander Dow|c. 1735 to 1779|I|colonial
W|The History of Hindostan|1768
I|Translated Ferishta; wrote on “oriental despotism”.
@wilks|Mark Wilks|c. 1759 to 1831|I|colonial
W|Historical Sketches of the South of India|1810
I|History of Mysore.
@mill|James Mill|1773 to 1836|I|colonial
W|The History of British India|1817
I|Utilitarian; never visited India; divided Indian history into Hindu, Muslim and British periods; called Indian civilisation backward.
C|Hindu-Muslim-British periodisation|James Mill’s religious division of Indian history
H|Mill = mill grinding India into 3 religious periods.
@metcalfe|Charles Metcalfe|1785 to 1846|I|colonial
W|Minute on village communities|1830
I|Described Indian villages as unchanging “little republics”.
C|Little republics|Colonial image of unchanging, self-sufficient Indian villages
@elphinstone|Mountstuart Elphinstone|1779 to 1859|I|colonial
W|The History of India|1841
I|Hindu and Muhammedan periods; administrator of Bombay.
@tod|James Tod|1782 to 1835|I|colonial
W|Annals and Antiquities of Rajasthan|1829
I|Romantic history of Rajput clans; compared them with European feudalism.
@grant-duff|James Grant Duff|1789 to 1858|I|colonial
W|A History of the Mahrattas|1826
I|First full history of the Marathas, by a British resident at Satara.
@elliot-dowson|Elliot and Dowson||I|colonial
W|The History of India as Told by Its Own Historians|1867
I|Eight volumes of translated Persian chronicles, chosen to show Muslim misrule.
@hunter|W.W. Hunter|1840 to 1900|I|colonial
W|The Indian Musalmans|1871
W|The Imperial Gazetteer of India|1881
I|Statistician-administrator; gazetteers.
@vasmith|Vincent A. Smith|1843 to 1920|I|colonial
W|The Early History of India|1904
W|Akbar the Great Mogul|1917
W|The Oxford History of India|1919
I|Saw India’s history as despotism and disunity, needing a strong central power.
H|Smith = smith hammering “despotism” on India.
@moreland|W.H. Moreland|1868 to 1938|I|colonial
W|India at the Death of Akbar|1920
W|The Agrarian System of Moslem India|1929
I|ICS officer; founder of Indian economic history of the Mughal period.
@rgbhandarkar|R.G. Bhandarkar|1837 to 1925|I|nationalist
W|Early History of the Dekkan|1884
I|Pioneer Indian historian of the Deccan and of Vaishnavism and Shaivism.
@ranade|M.G. Ranade|1842 to 1901|I|nationalist
W|Rise of the Maratha Power|1900
I|Maratha rise as a people’s movement inspired by saints.
@naoroji|Dadabhai Naoroji|1825 to 1917|I|nationalist
W|Poverty and Un-British Rule in India|1901
I|Drain of wealth theory.
C|Drain of wealth|Transfer of India’s wealth to Britain without return
@rcdutt|R.C. Dutt|1848 to 1909|I|nationalist
W|The Economic History of India|1902
I|Economic nationalist; land revenue and de-industrialisation.
@tilak|B.G. Tilak|1856 to 1920|I|nationalist
W|The Orion|1893
W|The Arctic Home in the Vedas|1903
I|Dated the Vedas very early using astronomy.
@savarkar|V.D. Savarkar|1883 to 1966|I|nationalist
W|The Indian War of Independence of 1857|1909
I|Called 1857 the first war of independence.
@mookerji|R.K. Mookerji|1884 to 1963|I|nationalist
W|The Fundamental Unity of India|1914
W|Chandragupta Maurya and His Times|
I|Stressed the cultural unity of India.
@jayaswal|K.P. Jayaswal|1881 to 1937|I|nationalist
W|Hindu Polity|1924
I|Called ancient ganas “republics” to show India’s democratic past.
H|Jayaswal = “Jai-swa-raj”: India had self-rule (republics) long ago.
@raychaudhuri|H.C. Raychaudhuri|1892 to 1957|I|nationalist
W|Political History of Ancient India|1923
I|Careful political history from Parikshit to the Guptas.
@majumdar|R.C. Majumdar|1888 to 1980|I|nationalist
W|The History and Culture of the Indian People (general editor)|1951
W|History of the Freedom Movement in India (Majumdar)|1962
I|Eleven volumes (Bharatiya Vidya Bhavan); challenged the official account of the freedom struggle.
@sastri|K.A. Nilakanta Sastri|1892 to 1975|I|nationalist
W|The Colas|1935
W|A History of South India|1955
I|Leading historian of South India; Chola state as strong and centralised.
@jsarkar|Jadunath Sarkar|1870 to 1958|I|nationalist
W|Shivaji and His Times|1919
W|History of Aurangzib|1912
W|Fall of the Mughal Empire|1932
I|Rigorous use of Persian and Marathi sources; critical of Aurangzeb.
@sardesai|G.S. Sardesai|1865 to 1959|I|nationalist
W|New History of the Marathas|1946
I|Maratha history from Marathi sources (Peshwa daftar).
@altekar|A.S. Altekar|1898 to 1960|I|nationalist
W|The Position of Women in Hindu Civilization|1938
W|State and Government in Ancient India|1949
I|Ancient Indian women and polity.
@tara-chand|Tara Chand|1888 to 1973|I|nationalist
W|Influence of Islam on Indian Culture|1922
W|History of the Freedom Movement in India (Tara Chand)|1961
I|Composite culture; official history of the freedom movement.
@sn-sen|S.N. Sen|1890 to 1962|I|nationalist
W|Eighteen Fifty-Seven|1957
I|Official centenary history of the revolt.
@panikkar|K.M. Panikkar|1895 to 1963|I|nationalist
W|Asia and Western Dominance|1953
I|Vasco da Gama epoch (1498 to 1945) of Western dominance in Asia.
@nehru|Jawaharlal Nehru|1889 to 1964|I|nationalist
W|Glimpses of World History|1934
W|The Discovery of India|1946
I|Unity in diversity; written in jail.
@kosambi|D.D. Kosambi|1907 to 1966|I|marxist-i
W|An Introduction to the Study of Indian History|1956
W|Myth and Reality|1962
W|The Culture and Civilisation of Ancient India in Historical Outline|1965
I|Founder of Marxist history in India; combined field-work, archaeology and texts; “feudalism from above” and “from below”.
Q|History is the presentation in chronological order of successive changes in the means and relations of production
H|Kosambi = combined: maths + Marx + fieldwork.
@dange|S.A. Dange|1899 to 1991|I|marxist-i
W|India from Primitive Communism to Slavery|1949
I|Early orthodox Marxist scheme for ancient India.
@rpdutt|R. Palme Dutt|1896 to 1974|I|marxist-i
W|India Today|1940
I|Marxist critique of colonial exploitation and the national movement.
@ardesai|A.R. Desai|1915 to 1994|I|marxist-i
W|Social Background of Indian Nationalism|1948
I|Nationalism as a product of colonial economic change.
@rssharma|R.S. Sharma|1919 to 2011|I|marxist-i,state-i
W|Sudras in Ancient India|1958
W|Indian Feudalism|1965
W|Material Culture and Social Formations in Ancient India|1983
W|Urban Decay in India|1987
W|Looking for the Aryans|1995
I|Indian feudalism c. 300 to 1200: land grants, decline of trade and towns, Kali age crisis.
C|Indian feudalism|Land grants to brahmanas and officials created intermediaries and dependent peasants (c. 300 to 1200)
H|Sharma = “sharm” of the Kali age: crisis, then feudalism.
@thapar|Romila Thapar|b. 1931|I|marxist-i
W|Asoka and the Decline of the Mauryas|1961
W|From Lineage to State|1984
W|Early India|2002
W|Somanatha: The Many Voices of a History|2004
I|Social history of early India; lineage to state; multiple voices on Somanatha.
@dnjha|D.N. Jha|1940 to 2021|I|marxist-i
W|The Myth of the Holy Cow|2002
I|Beef eating in early Indian texts.
@ihabib|Irfan Habib|b. 1931|I|marxist-i,aligarh
W|The Agrarian System of Mughal India|1963
W|An Atlas of the Mughal Empire|1982
I|Agrarian crisis of the jagirdari system explained Mughal decline; peasant revolts.
H|Habib = “hisaab”: counted the Mughal revenue.
@bipan|Bipan Chandra|1928 to 2014|I|marxist-i
W|The Rise and Growth of Economic Nationalism in India|1966
W|Communalism in Modern India|1984
W|India’s Struggle for Independence (with others)|1988
I|Congress strategy as a Gramscian “war of position”: struggle-truce-struggle (S-T-S).
C|Struggle-Truce-Struggle|Bipan Chandra’s description of Congress strategy as a war of position
@sumit-sarkar|Sumit Sarkar|1939 to 2026|I|marxist-i
W|The Swadeshi Movement in Bengal 1903 to 1908|1973
W|Modern India 1885 to 1947|1983
W|Writing Social History|1997
I|Early member of Subaltern Studies who later criticised its cultural turn (“The Decline of the Subaltern in Subaltern Studies”).
@ashraf|K.M. Ashraf|1903 to 1962|I|marxist-i
W|Life and Conditions of the People of Hindustan|1935
I|Social history of the Sultanate period.
@mukhia|Harbans Mukhia|b. 1939|I|marxist-i
W|Historians and Historiography during the Reign of Akbar|1976
W|Was There Feudalism in Indian History? (article)|1981
I|Challenged the Indian feudalism thesis: Indian peasants were free.
@bns-yadava|B.N.S. Yadava||I|marxist-i
W|Society and Culture in Northern India in the Twelfth Century|1973
I|Supported the feudalism thesis with social evidence.
@mhabib|Mohammad Habib|1895 to 1971|I|aligarh
W|Sultan Mahmud of Ghaznin|1927
W|Introduction to Elliot and Dowson vol. II|1952
I|Turkish conquest as an “urban revolution” and “rural revolution”.
C|Urban and rural revolution|Mohammad Habib’s view of change after the Turkish conquest
@athar-ali|M. Athar Ali|1925 to 1998|I|aligarh
W|The Mughal Nobility under Aurangzeb|1966
W|The Apparatus of Empire|1985
I|Composition of the Mughal nobility; shortage of jagirs (be-jagiri).
@nurul-hasan|S. Nurul Hasan|1921 to 1993|I|aligarh
W|Thoughts on Agrarian Relations in Mughal India|1973
I|Three types of zamindars: autonomous chiefs, intermediary and primary zamindars.
@moosvi|Shireen Moosvi||I|aligarh
W|The Economy of the Mughal Empire c. 1595|1987
I|Statistical study of the Ain-i-Akbari.
@satish-chandra|Satish Chandra|1922 to 2017|I|aligarh
W|Parties and Politics at the Mughal Court|1959
W|Medieval India: From Sultanat to the Mughals|1997
I|Crisis of the jagirdari system and noble factions in Mughal decline.
@seal|Anil Seal||I|cambridge
W|The Emergence of Indian Nationalism|1968
I|Nationalism as competition and collaboration among western-educated elites.
@gallagher|John Gallagher|1919 to 1980|I|cambridge
W|Locality, Province and Nation (ed. with Johnson and Seal)|1973
I|Imperialism of free trade; local politics in India.
@gjohnson|Gordon Johnson||I|cambridge
W|Provincial Politics and Indian Nationalism|1973
I|Bombay politics and the Congress.
@jbrown|Judith Brown|b. 1944|I|cambridge
W|Gandhi’s Rise to Power|1972
I|Gandhi rose through sub-contractors (local leaders) of politics.
@bayly|C.A. Bayly|1945 to 2015|I|cambridge
W|Rulers, Townsmen and Bazaars|1983
W|Indian Society and the Making of the British Empire|1988
W|Empire and Information|1996
W|The Birth of the Modern World|2004
I|18th century as regional growth, not decline; Indian merchants helped the Company.
@washbrook|David Washbrook|1948 to 2021|I|cambridge
W|The Emergence of Provincial Politics: Madras Presidency|1976
I|Madras politics through local networks.
@frobinson|Francis Robinson|b. 1944|I|cambridge
W|Separatism among Indian Muslims|1974
I|Muslim politics in UP as elite interest.
@tapan|Tapan Raychaudhuri|1926 to 2014|I|other
W|Indian Nationalism as Animal Politics (review)|1979
W|Europe Reconsidered|1988
I|Attacked the Cambridge school for ignoring ideas and emotions called its view “animal politics”.
@rguha|Ranajit Guha|1923 to 2023|I|subaltern
W|A Rule of Property for Bengal|1963
W|On Some Aspects of the Historiography of Colonial India|1982
W|Elementary Aspects of Peasant Insurgency in Colonial India|1983
W|Dominance without Hegemony|1997
I|Founded Subaltern Studies (vol. I, 1982); peasants had their own politics; colonial rule was dominance without hegemony.
C|Dominance without hegemony|Colonial rule ruled by force without winning consent
H|Guha = “gully”: history from the gullies, not the palaces.
@pchatterjee|Partha Chatterjee|b. 1947|I|subaltern
W|Nationalist Thought and the Colonial World: A Derivative Discourse?|1986
W|The Nation and Its Fragments|1993
I|Nationalism borrowed Western forms but claimed an inner spiritual domain.
C|Derivative discourse|Nationalist thought shaped by colonial categories
C|Inner and outer domain|Nationalism kept an inner spiritual sphere free from the West
@amin|Shahid Amin||I|subaltern
W|Gandhi as Mahatma (essay)|1984
W|Event, Metaphor, Memory: Chauri Chaura 1922 to 1992|1995
I|How peasants imagined Gandhi; memory of Chauri Chaura.
@pandey|Gyanendra Pandey||I|subaltern
W|The Construction of Communalism in Colonial North India|1990
W|Remembering Partition|2001
I|Communalism as a colonial construct.
@hardiman|David Hardiman||I|subaltern
W|The Coming of the Devi|1987
I|Adivasi assertion in western India.
@arnold|David Arnold||I|subaltern
W|Colonizing the Body|1993
I|Medicine and epidemics under colonial rule.
@uma-chakravarti|Uma Chakravarti|b. 1941|I|gender-i
W|Conceptualising Brahmanical Patriarchy in Early India (article)|1993
W|Rewriting History: The Life and Times of Pandita Ramabai|1998
W|Gendering Caste|2003
I|Caste purity depends on controlling women’s sexuality: brahmanical patriarchy.
C|Brahmanical patriarchy|Control of women’s sexuality to keep caste boundaries
@sangari-vaid|Kumkum Sangari and Sudesh Vaid||I|gender-i
W|Recasting Women (ed.)|1989
I|Essays on colonial-era reform and the remaking of patriarchy.
@tanika-sarkar|Tanika Sarkar||I|gender-i
W|Hindu Wife, Hindu Nation|2001
I|Women, religion and nationalism in Bengal.
@butalia|Urvashi Butalia|b. 1952|I|gender-i
W|The Other Side of Silence|1998
I|Oral history of women and partition.
@menon-bhasin|Ritu Menon and Kamla Bhasin||I|gender-i
W|Borders and Boundaries|1998
I|Women in India’s partition.
@kumkum-roy|Kumkum Roy||I|gender-i
W|The Emergence of Monarchy in North India|1994
I|Gender and early Indian polity.
@forbes|Geraldine Forbes||I|gender-i
W|Women in Modern India|1996
I|Survey of women’s history in modern India.
@phule|Jyotirao Phule|1827 to 1890|I|dalit
W|Gulamgiri|1873
I|Brahmanical domination as slavery; a counter-history of the Aryan invasion.
@ambedkar|B.R. Ambedkar|1891 to 1956|I|dalit
W|Annihilation of Caste|1936
W|Who Were the Shudras?|1946
W|The Untouchables|1948
I|Shudras were once Kshatriyas; untouchability arose from “broken men”.
@omvedt|Gail Omvedt|1941 to 2021|I|dalit
W|Dalits and the Democratic Revolution|1994
I|Anti-caste movements as democratic revolution.
@zelliot|Eleanor Zelliot|1926 to 2016|I|dalit
W|From Untouchable to Dalit|1992
I|The Ambedkarite movement.
@ohanlon|Rosalind O’Hanlon||I|dalit
W|Caste, Conflict and Ideology|1985
I|Phule and low-caste protest in 19th-century western India.
@gadgil-guha|Madhav Gadgil and Ramachandra Guha||I|env-i
W|This Fissured Land|1992
I|Ecological history of India.
@ramachandra-guha|Ramachandra Guha|b. 1958|I|env-i
W|The Unquiet Woods|1989
I|Chipko and peasant resistance in the Himalaya.
@rangarajan|Mahesh Rangarajan||I|env-i
W|Fencing the Forest|1996
I|Colonial forest policy in the Central Provinces.
@grove|Richard Grove|1955 to 2020|I|env-i
W|Green Imperialism|1995
I|Colonial roots of environmentalism.
@tirthankar-roy|Tirthankar Roy||I|econ-i
W|The Economic History of India 1857 to 1947|2000
I|Economic history of colonial India.
@dharma-kumar|Dharma Kumar|1928 to 2001|I|econ-i
W|Land and Caste in South India|1965
W|The Cambridge Economic History of India, vol. 2 (ed.)|1983
I|Agrarian labour in Madras.
@kn-chaudhuri|K.N. Chaudhuri||I|econ-i
W|Trade and Civilisation in the Indian Ocean|1985
I|Braudelian history of the Indian Ocean.
@das-gupta|Ashin Das Gupta|1932 to 1998|I|econ-i
W|Indian Merchants and the Decline of Surat|1979
I|Indian Ocean merchants.
@om-prakash|Om Prakash|b. 1940|I|econ-i
W|The Dutch East India Company and the Economy of Bengal|1985
I|European trade and Bengal.
@morris|Morris D. Morris||I|econ-i
W|Towards a Reinterpretation of Nineteenth-Century Indian Economic History|1963
I|Questioned the nationalist de-industrialisation thesis.
@stein|Burton Stein|1926 to 1996|I|state-i
W|Peasant State and Society in Medieval South India|1980
I|Chola state was segmentary: ritual sovereignty at the centre, real power with peasant localities (nadus).
C|Segmentary state|Ritual sovereignty at the centre, political power in local segments (Southall’s model)
H|Stein = stone segments: many pieces, one ritual centre.
@kulke|Hermann Kulke|1938 to 2026|I|state-i
W|A History of India (with Rothermund)|1986
I|Processual (integrative) model of state formation; Jagannath cult and Odisha kingship.
@bdc|B.D. Chattopadhyaya||I|state-i
W|The Making of Early Medieval India|1994
I|Integrative model: local states formed by integrating lineages, peasants and cults (not decline).
C|Integrative model|Early medieval states grew by integrating local groups, cults and lineages
@karashima|Noboru Karashima|1933 to 2015|I|state-i
W|South Indian History and Society|1984
I|Chola land rights from inscriptions using statistics.
@champakalakshmi|R. Champakalakshmi|1932 to 2024|I|state-i
W|Trade, Ideology and Urbanization: South India 300 BC to AD 1300|1996
I|Temple towns and urbanisation.
@cohn|Bernard Cohn|1928 to 2003|I|colknow
W|Colonialism and Its Forms of Knowledge|1996
I|Census, survey and law as colonial knowledge.
@dirks|Nicholas Dirks|b. 1950|I|colknow
W|Castes of Mind|2001
I|Modern caste shaped by colonial ethnography and census.
@inden|Ronald Inden||I|colknow
W|Imagining India|1990
I|Western scholarship imagined India as essentialised.
@trautmann|Thomas Trautmann|b. 1940|I|colknow
W|Aryans and British India|1997
I|Victorian ideas of race and language.
@basham|A.L. Basham|1914 to 1986|I|other
W|The Wonder That Was India|1954
I|Sympathetic survey of ancient Indian culture.
@dcsircar|D.C. Sircar|1907 to 1985|I|other
W|Indian Epigraphy|1965
I|Leading epigraphist; edited Select Inscriptions.
@upinder|Upinder Singh|b. 1959|I|other
W|A History of Ancient and Early Medieval India|2008
W|Political Violence in Ancient India|2017
I|Textbook combining texts, archaeology and inscriptions.
@alam|Muzaffar Alam|b. 1947|I|other
W|The Crisis of Empire in Mughal North India|1986
I|18th century: regional states in Awadh and Punjab grew as the empire weakened.
@jalal|Ayesha Jalal|b. 1956|I|other
W|The Sole Spokesman|1985
I|Jinnah used the Pakistan demand as a bargaining counter.
@joya-chatterji|Joya Chatterji||I|other
W|Bengal Divided|1994
I|Bengal Hindus also sought partition.
`;
J.historians = [];
J.hConcepts = [];
var cur = null;
function yr(s) {
s = (s || '').trim(); if (!s) return null;
var approx = s.charAt(0) === 'c'; var n = parseInt(approx ? s.slice(1) : s, 10);
return isNaN(n) ? null : { y: n, approx: approx };
}
RAW.split('\n').forEach(function (line) {
line = line.trim(); if (!line) return;
var p = line.split('|');
if (p[0].charAt(0) === '@') {
cur = { id: p[0].slice(1), n: p[1], life: p[2], r: p[3], s: p[4].split(','), w: [], i: [], q: [], hk: '', c: [] };
J.historians.push(cur); return;
}
if (!cur) return;
if (p[0] === 'W') { var y = yr(p[2]); cur.w.push({ t: p[1], y: y ? y.y : null, approx: y ? y.approx : false }); }
else if (p[0] === 'I') cur.i.push(p[1]);
else if (p[0] === 'Q') cur.q.push(p[1]);
else if (p[0] === 'H') cur.hk = p[1];
else if (p[0] === 'C') { cur.c.push([p[1], p[2]]); J.hConcepts.push({ t: p[1], m: p[2], h: cur.id }); }
});
})(window.JRF);
(function (J) {
var Q = J.Q;
function addQ(tid, qs) { var t = J.topics.filter(function (x) { return x.id === tid; })[0]; if (t) t.q = (t.q || []).concat(qs); }
addQ('h10-anc', [
Q.ar('Ibn Khaldun explained the rise and fall of dynasties through asabiyya.', 'He held that history is moved only by divine will and cannot be studied rationally.', 2, 'Ibn Khaldun gave a rational, social explanation: group solidarity (asabiyya) rises and decays.'),
Q.ar('Herodotus is called the “Father of History”.', 'He relied entirely on written state archives.', 2, 'Herodotus mostly used oral reports and his own travels; Cicero called him the Father of History.'),
Q.ar('Thucydides is often called the father of scientific history.', 'He rejected the gods as causes and checked eyewitness accounts.', 0, '')
]);
addQ('h10-ren', [
Q.ar('Ranke insisted on the use of original archival documents.', 'He wanted to show the past “as it actually was”.', 0, 'Wie es eigentlich gewesen.'),
Q.ar('Vico held that humans can know history better than they know nature.', 'Humans themselves have made history (verum factum).', 0, ''),
Q.ar('Lorenzo Valla proved the Donation of Constantine to be a forgery.', 'He found words and forms in its Latin that could not belong to the 4th century.', 0, ''),
Q.st('Which of the following are correct about Leopold von Ranke?', ['He trained students through the seminar method.', 'He wrote “The Idea of History”.', 'He stressed primary sources and archives.', 'He wanted to write history “as it actually was”.'], [true, false, true, true], '“The Idea of History” is by R.G. Collingwood.')
]);
addQ('h10-phil', [
Q.ar('E.H. Carr argued that facts do not speak for themselves.', 'The historian decides which facts become historical facts.', 0, ''),
Q.ar('Braudel divided historical time into three levels.', 'He regarded short-term events as the most important level of history.', 2, 'For Braudel the longue durée mattered most; events were “dust”.'),
Q.ar('Collingwood said that all history is the history of thought.', 'He held that the historian must re-enact past thought in his own mind.', 0, ''),
Q.ar('The Annales school favoured “total history”.', 'It was founded by Lucien Febvre and Marc Bloch in 1929.', 1, 'Both true, but the founding date does not explain the method.'),
Q.ar('Hayden White treated historical writing as a form of narrative.', 'He argued that histories are shaped by plot types such as romance and tragedy.', 0, ''),
Q.ar('Lyotard defined the postmodern as incredulity toward metanarratives.', 'Lyotard was one of the founders of the Annales school.', 2, ''),
Q.ar('Edward Said’s “Orientalism” linked Western knowledge of the East with power.', 'Said drew on Michel Foucault’s idea of discourse.', 0, ''),
Q.ar('Toynbee held that civilisations grow through challenge and response.', 'Spengler wrote “A Study of History”.', 2, '“A Study of History” is Toynbee’s; Spengler wrote “The Decline of the West”.'),
Q.st('Which of the following are correct about the Annales school?', ['It was founded in 1929 by Lucien Febvre and Marc Bloch.', 'Fernand Braudel belonged to its second generation.', 'It focused mainly on political events and great men.', 'Le Roy Ladurie wrote “Montaillou”.'], [true, true, false, true], 'Annales moved away from event-based political history.'),
Q.mcq('Which of the following is NOT a work of Eric Hobsbawm?', ['The Age of Revolution', 'The Age of Extremes', 'The Making of the English Working Class', 'Primitive Rebels'], 2, '“The Making of the English Working Class” is by E.P. Thompson.')
]);
addQ('h10-meth', [
Q.ch('Arrange the following works in chronological order:', ['Muqaddimah: Ibn Khaldun', 'The New Science: Vico', 'The Decline and Fall of the Roman Empire: Gibbon', 'What is History?: E.H. Carr'], 'In order: 1377, 1725, 1776 and 1961.'),
Q.mt('Match the concept with the thinker:', ['Asabiyya', 'Verum factum', 'Longue durée', 'Re-enactment'], ['Ibn Khaldun', 'Giambattista Vico', 'Fernand Braudel', 'R.G. Collingwood'], '', ['Concept', 'Thinker'])
]);
addQ('h10-ind', [
Q.ar('James Mill divided Indian history into Hindu, Muslim and British periods.', 'Mill spent many years in India studying its archives.', 2, 'Mill never visited India.'),
Q.ar('Subaltern Studies criticised the elite historiography of Indian nationalism.', 'It argued that both colonialist and nationalist histories left out the politics of the people.', 0, ''),
Q.ar('R.S. Sharma described the period c. 300 to 1200 CE as feudal.', 'Land grants created a class of landed intermediaries above the peasants.', 0, ''),
Q.ar('Burton Stein called the Chola state “segmentary”.', 'He held that real power lay with peasant localities while the king had ritual sovereignty.', 0, ''),
Q.ar('The Cambridge school saw Indian nationalism as a contest among elites.', 'It stressed competition and collaboration within British institutions.', 0, ''),
Q.ar('K.P. Jayaswal wrote “Hindu Polity”.', 'He wanted to show that ancient India had republican traditions.', 0, ''),
Q.ar('Bipan Chandra described Congress strategy as struggle-truce-struggle.', 'He used Gramsci’s idea of a “war of position”.', 0, ''),
Q.st('Which of the following are correct about Subaltern Studies?', ['Its first volume appeared in 1982.', 'Ranajit Guha was its founding editor.', 'The word “subaltern” was taken from Gramsci.', 'It celebrated the elite leadership of the Congress.'], [true, true, true, false], ''),
Q.ch('Arrange the following works in chronological order:', ['The History of British India: James Mill', 'Hindu Polity: K.P. Jayaswal', 'An Introduction to the Study of Indian History: D.D. Kosambi', 'Subaltern Studies, vol. I: Ranajit Guha (ed.)'], 'In order: 1817, 1924, 1956 and 1982.'),
Q.s2('The Cambridge school emphasised ideology and mass mobilisation in Indian nationalism.', 'Tapan Raychaudhuri criticised the Cambridge view as “animal politics”.', false, true, 'The Cambridge school stressed elite interests, not ideology.')
]);
})(window.JRF);


(function (J) {
function add(id, pts) { var t = J.topics.filter(function (x) { return x.id === id; })[0]; if (!t) return; t.p = (t.p || []).concat(pts.map(function (p) { return p; })); }
function addPairs(id, rows) {
var p = J.pairs.filter(function (x) { return x.id === id; })[0]; if (!p) return;
rows.split('\n').forEach(function (l) { l = l.trim(); var i = l.indexOf('='); if (i > 0) p.items.push([l.slice(0, i).trim(), l.slice(i + 1).trim()]); });
}
add('h1-pre', [
'**Pleistocene** (c. 2.6 million to 11,700 years ago) is the geological epoch of the Palaeolithic; the **Holocene** (from c. 11,700 years ago) begins with the Mesolithic and warmer climate.',
'**Levallois technique**: a prepared-core method of striking flakes of a planned shape (typical of the Middle Palaeolithic).',
'**K. Paddayya** studied the Acheulian sites of the **Hunsgi-Baichbal** valleys (Karnataka); **Baghor** (Son valley, MP) has an Upper Palaeolithic stone platform seen as a possible early shrine.'
]);
add('h1-neo', [
'**Ganeshwar-Jodhpura** culture (north-east Rajasthan, Khetri copper belt): copper arrowheads, fishhooks and axes; a supplier of copper to Harappan centres.',
'Early farming and Chalcolithic sites of Baluchistan: **Kili Gul Muhammad**, **Damb Sadaat**, **Mundigak** (Afghanistan); Mehrgarh lies on the **Kachi** plain.',
'Ganga valley sites with early rice and Neolithic-Chalcolithic layers: **Senuar** (Bihar), **Narhan** (Gorakhpur area), **Chirand**; **Watgal** is a South Indian Neolithic site (Karnataka).',
'**Savalda** culture (Maharashtra) precedes the Malwa and Jorwe phases in the Deccan Chalcolithic sequence.'
]);
add('h1-hrp', [
'**Cholistan** (Bahawalpur, Pakistan): the dry **Hakra** channel area surveyed by **M. Rafique Mughal**, with hundreds of sites incl. the large city **Ganweriwala**.',
'Smaller excavated settlements: **Allahdino** (near Karachi), **Nausharo** (next to Mehrgarh, shows the transition to the mature phase), **Kunal** (Haryana, early Harappan).'
]);
add('h1-hrp2', [
'Archaeobotany names you will meet: **Triticum** = wheat, **Hordeum** = barley; millets are reported from Harappa, Surkotada and Shortughai.',
'**Cemetery-H** culture (Harappa, Late Harappan) has painted pottery and urn burials, unlike the extended burials of the mature-phase cemetery R-37.'
]);
add('h1-ved', [
'**Sapta-Sindhu** = the land of seven rivers of the Rigveda; Rigvedic texts describe the **Dasas** and **Dasyus** as enemies of the Aryas (dark-skinned, “noseless”, not performing sacrifice).',
'**Rajanya** is the early Vedic term for the warrior/ruling group, later called Kshatriya.'
]);
add('h1-lved', [
'**Kalpasutras** have three parts: **Shrautasutras** (big public sacrifices), **Grihyasutras** (domestic rites: birth, marriage, death) and **Dharmasutras** (social rules); **Sulbasutras** give geometry for altars.',
'Early Dharmasutra authors: **Gautama, Baudhayana, Apastamba, Vasishtha**. Major Brahmanas: **Aitareya** (Rigveda), **Shatapatha** (Shukla Yajurveda).',
'**Uttara Mimamsa** is another name for Vedanta (Badarayana); **Purva Mimamsa** is Jaimini’s ritual school; **Samkhya** (Kapila) is dualist (purusha and prakriti).'
]);
add('h1-mjp', [
'**Prasenajit** (Pasenadi) of Kosala was a contemporary of the Buddha and brother-in-law of Bimbisara; his son Vidudabha attacked the Shakyas.',
'Excavated city sites: **Basarh** (= Vaishali), **Rajghat** (Varanasi), **Hastinapura** (PGW; abandoned after a Ganga flood), **Kausambi**, **Sonkh** (Mathura), **Chandraketugarh** (Bengal; rich terracottas).',
'**Kanyakubja** is the old name of Kanauj. **Piprahwa** (UP) yielded a relic casket used to identify the Shakya homeland near Kapilavastu.',
'**Taxila** had three successive cities: **Bhir Mound** (Achaemenid-Mauryan), **Sirkap** (Indo-Greek/Shaka-Parthian grid city) and **Sirsukh** (Kushana); the **Dharmarajika** stupa lies nearby.'
]);
add('h1-het', [
'The **Patimokkha** (in the Vinaya Pitaka) is the list of monastic rules recited by monks every fortnight on **uposatha** days.',
'Buddha-biography texts: **Lalitavistara**, **Mahavastu**, **Buddhacharita**. Sanskrit Buddhist stories about Ashoka: **Divyavadana** and **Ashokavadana** (the latter also tells of Pushyamitra’s hostility to Buddhists).'
]);
add('h2-pm', [
'Tribal republics of the post-Mauryan period issued their own coins: **Yaudheyas** (Haryana-Punjab; “Yaudheya-gana”; defeated by Rudradaman), **Malavas** (Rajasthan; the Malava era = Vikrama era), **Arjunayanas**, **Kunindas**.',
'**Azes I** (Shaka ruler in Gandhara): the **Azes era of 57 BCE** is identified by many scholars with the Vikrama era.',
'**Agathocles** (Indo-Greek) issued coins showing **Samkarshana-Balarama** and **Vasudeva-Krishna**: the earliest images of these deities.',
'**Kankali Tila** (Mathura) is a major Jain stupa site with Kushana-period sculptures; **Junnar** (Maharashtra) has the largest group of Satavahana-period rock-cut caves.'
]);
add('h2-gupc', [
'Early Vaishnava cult figures: **Vasudeva-Krishna** and **Samkarshana-Balarama** (Vrishni heroes), worshipped in the **Pancharatra** tradition; later texts: **Harivamsha**, **Vishnu Purana**, **Bhagavata Purana**, **Bhagavad Gita**.',
'Gupta-period imagery includes **Karttikeya** (Skanda), the **Matrikas** (mother goddesses), **Durga Mahishasuramardini** (Udayagiri) and the Bodhisattva **Avalokiteshvara**.',
'**Maharashtri** is the Prakrit of the Gathasattasai and later Prakrit poetry; Pravarasena II’s Setubandha is in Maharashtri.'
]);
add('h2-sang', ['In Tamil tradition the sage **Agastya** brought culture to the south and is linked with the first Sangam; **Kannaki** (Kannagi) of the Silappadikaram became the goddess **Pattini**.']);
add('h2-trade', ['**Kumarajiva** (4th to 5th c. CE), a monk from Kucha in Central Asia, translated many Mahayana texts into Chinese: a sign of Indian-Chinese Buddhist links along the Silk Route.']);
add('h2-gup', ['**Kotivarsha** was a Gupta vishaya in north Bengal; its town board is known from the **Damodarpur** copper plates.']);
add('h3-arab', [
'**Subuktigin** (r. 977 to 997) founded Ghaznavid power and defeated the Hindushahi king **Jayapala**; Mahmud then crushed **Anandapala** (Battle of **Waihind**, 1008 to 1009).',
'The **Hindushahis** (Udabhandapura/Waihind), Jayapala, Anandapala, Trilochanapala, Bhimapala, were the first Indian dynasty to face the Ghaznavids.'
]);
add('h4-ds1', [
'**Lakhnauti** (Gaur) was the capital of the Khalji maliks of Bengal after Bakhtiyar Khalji; Bengal’s governors (e.g. **Tughril Khan**) often rebelled from there.',
'**Katehar** (Rohilkhand) and **Mewat** were zones of frequent revolt against the early Sultans; Balban led campaigns against both.'
]);
add('h4-ds2', [
'**Deval Devi**, daughter of Rai Karan of Gujarat, married Prince **Khizr Khan** (subject of Amir Khusrau’s *Ashiqa*). The **Padmini** story of Chittor comes from Jayasi’s *Padmavat* (1540), not from contemporary chronicles.',
'Alauddin’s southern campaigns reached **Mabar** (the Coromandel/Madurai region), later a separate Sultanate (1335).'
]);
add('h4-ds3', [
'Muhammad bin Tughlaq was earlier called **Ulugh Khan** / **Jauna (Juna) Khan**. The Tughlaqs are sometimes called **Qarauna Turks** (Ibn Battuta’s term).',
'After Timur left (1398 to 1399), **Mallu Iqbal** controlled what remained of Delhi; the Lodi noble **Hamid Khan** helped **Bahlul Lodi** take Delhi.'
]);
add('h4-mug1', ['**Tardi Beg**, Humayun’s governor of Delhi, lost Delhi to Hemu (1556, Battle of Tughlaqabad) and was executed by Bairam Khan.']);
add('h4-mug2', [
'**Adham Khan**, son of Akbar’s nurse Maham Anaga, was executed in 1562 for killing the wazir Atka Khan: this ended the “petticoat government”.',
'Akbar’s half-brother **Mirza Hakim** ruled Kabul; Akbar marched to Kabul in **1581** to stop him.',
'**Sher Afghan** (Ali Quli Istajlu) was Nur Jahan’s first husband. Jahangir’s son **Khusrau** rebelled (1606) and was later blinded; Shah Jahan’s rebellion against Jahangir lasted 1622 to 1626.',
'Shah Jahan’s Central Asian campaign (1646 to 1647) was aimed at Balkh and Badakhshan, then held by **Nazr Muhammad Khan** of the **Uzbeks**.'
]);
add('h4-mug3', ['The Sayyid brothers were **Hussain Ali Khan** and **Abdullah Khan**. Bahadur Shah I was earlier Prince **Muazzam** (Shah Alam).']);
add('h4-vij', [
'Bahmani nobility split into **Afaqis/Pardesis** (newcomers, mostly Shia Persians) and **Deccanis** (older settlers with Habshis): the rivalry that destroyed Mahmud Gawan.',
'Several Deccan Sultanates followed **Shia** Islam (Bijapur under Yusuf Adil Shah, Golconda, Ahmadnagar), which affected their ties with the Sunni Mughals and Shia Safavids.',
'**Rama Raya** (Ramaraja) of the Aravidu family was the real power under Sadashivaraya and was killed at Talikota.'
]);
add('h4-mar', ['**Tarabai**, widow of Rajaram, led Maratha resistance (1700 to 1707) as regent for her son Shivaji II; **Shambhaji** (Sambhaji) was Shivaji’s elder son.']);
add('h5-sadm', [
'Reading the **khutba** (Friday sermon) and striking **sikka** (coins) in a ruler’s name were the two public signs of sovereignty in the Sultanate.',
'Sultanate coins: silver **tanka** and copper **jital** (Iltutmish); the Arab **dirham** was a silver unit used in earlier and contemporary accounts.'
]);
add('h5-front', [
'Mughal-Persian rivalry was with the **Safavids**: Shah Tahmasp sheltered Humayun; **Shah Abbas I** took Kandahar (1622); **Shah Abbas II** retook it for good (1649). Kandahar is spelled Qandhar in many texts.',
'Akbar’s stay at Lahore (1585 to 1598) was to watch **Abdullah Khan Uzbek**, who had seized Balkh and Badakhshan.'
]);
add('h7-bri', [
'Afghan politics: **Shah Shuja** (Durrani) was restored to the Kabul throne by the British in the **First Anglo-Afghan War** (1839 to 1842), which ended in disaster.',
'Anglo-Burmese wars: **1824 to 1826** (Amherst; Treaty of Yandabo), **1852** (Dalhousie; Lower Burma), **1885** (Dufferin; Upper Burma annexed).'
]);
add('h9-gan', ['**Tej Bahadur Sapru** (Liberal leader) helped negotiate the Gandhi-Irwin Pact and was part of the INA trials defence team.']);
add('h9-post', [
'Parties after 1947: **Bharatiya Jana Sangh** (1951, S.P. Mookerjee); the **Janata Party** won in 1977; **Akali Dal** led the Punjabi Suba movement.',
'Institutions: **Election Commission** (Art. 324), **Lok Sabha** and **Rajya Sabha** (Council of States); **Lokpal and Lokayuktas Act** (2013). **East Pakistan** became **Bangladesh** in 1971.'
]);
add('h10-ren', [
'The **Prussian school** of nationalist historians, **Droysen**, **Sybel**, **Treitschke**, used history to support German unification; **Meinecke** wrote on historism.',
'**Whig interpretation**: reading the past as steady progress towards the present (criticised by **Herbert Butterfield**, 1931).',
'The **Reformation** produced partisan church histories on both sides (e.g. the Protestant **Magdeburg Centuries**); Vico’s work is the **Scienza Nuova**.'
]);
add('h10-phil', ['**Lewis Namier** analysed politics through the careers of individual members of Parliament (prosopography); **F.W. Maitland** founded the modern study of English legal history.']);
add('h10-ind', [
'Survey works on Indian historians: **C.H. Philips (ed.), Historians of India, Pakistan and Ceylon** (1961) and **Peter Hardy, Historians of Medieval India** (1960).',
'**Will Durant** wrote *The Story of Civilization* (vol. 1, *Our Oriental Heritage*, includes India); **Arthur Marwick**: *The Nature of History*; **G.P. Gooch**: *History and Historians in the Nineteenth Century*.'
]);
addPairs('historians', `
Will Durant = The Story of Civilization
Arthur Marwick = The Nature of History
G.P. Gooch = History and Historians in the Nineteenth Century
Herbert Butterfield = The Whig Interpretation of History
Friedrich Meinecke = Historism
J.G. Droysen = Outline of the Principles of History
Lewis Namier = The Structure of Politics at the Accession of George III
F.W. Maitland = The History of English Law
`);
addPairs('ind-historians', `
Peter Hardy = Historians of Medieval India
C.H. Philips (ed.) = Historians of India, Pakistan and Ceylon
`);
})(window.JRF);


(function (J) {
var Q = J.Q, X = J.extraQ;
function add(u, q) { q.u = u; q.src = 'Hand-written, exam-style set'; X.push(q); }
add('H1', Q.mcq('Which Harappan site has yielded a large brick basin widely identified as a dockyard?', ['Kalibangan', 'Lothal', 'Banawali', 'Surkotada'], 1, 'Lothal (Gujarat), excavated by S.R. Rao, has the brick basin usually read as a dockyard.'));
add('H1', Q.mcq('The Harappan site of Rakhigarhi lies in which present-day state?', ['Punjab', 'Rajasthan', 'Haryana', 'Gujarat'], 2, 'Rakhigarhi is in Hisar district, Haryana: one of the largest Harappan sites.'));
add('H1', Q.mt('Match the Harappan site with its excavator:', ['Harappa', 'Mohenjo-daro', 'Lothal', 'Dholavira'], ['Daya Ram Sahni', 'R.D. Banerji', 'S.R. Rao', 'R.S. Bisht'], 'Harappa: Daya Ram Sahni (1921); Mohenjo-daro: R.D. Banerji (1922); Lothal: S.R. Rao; Dholavira: R.S. Bisht.', ['Site', 'Excavator']));
add('H1', Q.ch('Arrange the following cultural phases in chronological order:', ['Neolithic Mehrgarh', 'Mature Harappan phase', 'Painted Grey Ware culture', 'Northern Black Polished Ware culture'], 'In order: Mehrgarh (c. 7000 BCE), Mature Harappan (c. 2600 to 1900 BCE), PGW (c. 1200 to 600 BCE) and NBPW (c. 700 to 200 BCE).'));
add('H1', Q.s2('The Ajivika sect is associated with Makkhali Gosala.', 'The Ajivikas taught niyati, a strict doctrine of fate.', true, true, 'Both true: Makkhali Gosala led the Ajivikas, whose central idea was niyati (determinism).'));
add('H1', Q.mcq('Which Mahajanapada had its capital at Ujjayini?', ['Vatsa', 'Avanti', 'Kosala', 'Anga'], 1, 'Avanti: northern capital Ujjayini, southern Mahishmati.'));
add('H1', Q.mcq('The capital of the Vajji (Vrijji) confederacy was:', ['Rajagriha', 'Kaushambi', 'Vaishali', 'Champa'], 2, 'Vaishali, seat of the Licchavis and the Vajji gana-sangha.'));
add('H1', Q.mcq('The Purusha Sukta, which describes the origin of the four varnas, is in which Mandala of the Rigveda?', ['First', 'Third', 'Seventh', 'Tenth'], 3, 'Rigveda X.90: the Purusha Sukta, a late hymn.'));
add('H1', Q.mt('Match the Neolithic site with the present-day state:', ['Burzahom', 'Chirand', 'Koldihwa', 'Daojali Hading'], ['Jammu and Kashmir', 'Bihar', 'Uttar Pradesh', 'Assam'], 'Burzahom: Kashmir (pit dwellings); Chirand: Bihar; Koldihwa: UP (early rice); Daojali Hading: Assam.', ['Site', 'State']));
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
add('H3', Q.mcq('The Rashtrakuta dynasty was founded by:', ['Krishna I', 'Dantidurga', 'Amoghavarsha', 'Govinda III'], 1, 'Dantidurga (mid-8th century) overthrew the Chalukyas of Badami.'));
add('H3', Q.mcq('The Kailasa temple at Ellora was built in the reign of:', ['Dantidurga', 'Krishna I', 'Pulakeshin II', 'Rajendra Chola'], 1, 'Krishna I (Rashtrakuta).'));
add('H3', Q.mcq('The Uttaramerur inscriptions on village sabha elections belong to the reign of:', ['Rajaraja I', 'Parantaka I', 'Kulottunga I', 'Rajendra I'], 1, 'Parantaka I (Chola), early 10th century.'));
add('H3', Q.mt('Match the dynasty with its founder:', ['Pala', 'Gurjara-Pratihara (imperial line)', 'Rashtrakuta', 'Chola (imperial)'], ['Gopala', 'Nagabhata I', 'Dantidurga', 'Vijayalaya'], 'Pala: Gopala; Pratihara: Nagabhata I; Rashtrakuta: Dantidurga; Imperial Cholas: Vijayalaya.', ['Dynasty', 'Founder']));
add('H3', Q.mcq('The “segmentary state” model for the Chola state was proposed by:', ['R.S. Sharma', 'Burton Stein', 'B.D. Chattopadhyaya', 'Hermann Kulke'], 1, 'Burton Stein, Peasant State and Society in Medieval South India (1980).'));
add('H3', Q.mcq('“Indian Feudalism: c. 300 to 1200” was written by:', ['D.N. Jha', 'R.S. Sharma', 'Harbans Mukhia', 'B.N.S. Yadava'], 1, 'R.S. Sharma (1965).'));
add('H3', Q.ch('Arrange the following teachers in chronological order:', ['Shankaracharya', 'Ramanuja', 'Madhvacharya', 'Chaitanya'], 'In order: Shankara (8th c.), Ramanuja (11th to 12th c.), Madhva (13th c.) and Chaitanya (15th to 16th c.).'));
add('H3', Q.mcq('The twelve Tamil Vaishnava poet-saints are known as:', ['Nayanars', 'Alvars', 'Lingayats', 'Siddhas'], 1, 'Alvars (Vishnu); Nayanars were the Shaiva saints.'));
add('H3', Q.mcq('Alberuni came to India in the company of:', ['Muhammad Ghori', 'Mahmud of Ghazni', 'Muhammad bin Qasim', 'Iltutmish'], 1, 'Mahmud of Ghazni; he wrote Kitab-ul-Hind (Tahqiq-i-Hind).'));
add('H4', Q.ch('Arrange the following battles in chronological order:', ['First Battle of Tarain', 'First Battle of Panipat', 'Battle of Khanwa', 'Battle of Talikota'], 'In order: Tarain I (1191), Panipat I (1526), Khanwa (1527) and Talikota (1565).'));
add('H4', Q.mcq('The Lodi dynasty was founded by:', ['Sikandar Lodi', 'Bahlul Lodi', 'Ibrahim Lodi', 'Daulat Khan Lodi'], 1, 'Bahlul Lodi (1451).'));
add('H4', Q.mcq('The Bahmani kingdom was founded in 1347 by:', ['Mahmud Gawan', 'Alauddin Hasan Bahman Shah', 'Firuz Shah Bahmani', 'Muhammad Shah I'], 1, 'Alauddin Hasan Bahman Shah (Hasan Gangu).'));
add('H4', Q.mt('Match the Vijayanagara dynasty with its founder:', ['Sangama', 'Saluva', 'Tuluva', 'Aravidu'], ['Harihara I and Bukka I', 'Saluva Narasimha', 'Vira Narasimha', 'Tirumala'], 'Sangama: Harihara and Bukka (1336); Saluva: Saluva Narasimha; Tuluva: Vira Narasimha; Aravidu: Tirumala (after Talikota).', ['Dynasty', 'Founder']));
add('H4', Q.mcq('The Treaty of Purandar (1665) was signed between Shivaji and:', ['Shaista Khan', 'Raja Jai Singh', 'Afzal Khan', 'Mirza Raja Man Singh'], 1, 'Raja Jai Singh of Amber, Aurangzeb’s commander.'));
add('H4', Q.mcq('Babur’s memoir, the Baburnama, was originally written in:', ['Persian', 'Arabic', 'Chaghatai Turkish', 'Urdu'], 2, 'Chaghatai Turkish; translated into Persian under Akbar by Abdur Rahim Khan-i-Khanan.'));
add('H4', Q.s2('Sher Shah issued the silver coin called the rupiya.', 'Sher Shah built the Grand Trunk Road for the first time in Indian history.', true, false, 'He standardised the silver rupiya; the north-western highway was much older: Sher Shah rebuilt and improved it (Sadak-i-Azam).'));
add('H4', Q.mcq('The first Peshwa appointed by Shahu was:', ['Bajirao I', 'Balaji Vishwanath', 'Balaji Bajirao', 'Madhavrao I'], 1, 'Balaji Vishwanath (1713).'));
add('H4', Q.mcq('The Third Battle of Panipat (1761) was fought between the Marathas and:', ['Nadir Shah', 'Ahmad Shah Abdali', 'The Rohillas alone', 'The English East India Company'], 1, 'Ahmad Shah Abdali (Durrani), with Rohilla and Awadh support.'));
add('H5', Q.mcq('The iqta system was institutionalised in the Delhi Sultanate by:', ['Qutbuddin Aibak', 'Iltutmish', 'Balban', 'Firuz Tughlaq'], 1, 'Iltutmish made the iqta the basis of administration and military pay.'));
add('H5', Q.mcq('Price control and market regulation in Delhi were introduced by:', ['Balban', 'Alauddin Khalji', 'Muhammad bin Tughlaq', 'Sikandar Lodi'], 1, 'Alauddin Khalji (Shahna-i-Mandi, Diwan-i-Riyasat).'));
add('H5', Q.mcq('The Diwan-i-Kohi, a department to extend cultivation, was set up by:', ['Alauddin Khalji', 'Ghiyasuddin Tughlaq', 'Muhammad bin Tughlaq', 'Firuz Shah Tughlaq'], 2, 'Muhammad bin Tughlaq.'));
add('H5', Q.mt('Match the Mughal official with the responsibility:', ['Mir Bakhshi', 'Diwan-i-Kul', 'Sadr-us-Sudur', 'Mir Saman'], ['Military pay and mansabdars', 'Revenue and finance', 'Religious grants and charity', 'Imperial household and karkhanas'], 'Mir Bakhshi: military; Diwan: revenue; Sadr: religious grants; Mir Saman: household and karkhanas.', ['Official', 'Responsibility']));
add('H5', Q.mcq('The Dahsala (Ain-i-Dahsala) system of 1580 is associated with:', ['Sher Shah', 'Raja Todar Mal', 'Murshid Quli Khan', 'Malik Ambar'], 1, 'Raja Todar Mal under Akbar: average of ten years’ produce and prices.'));
add('H5', Q.s2('In the mansabdari system, zat fixed the personal rank and salary of the mansabdar.', 'Sawar indicated the number of cavalrymen the mansabdar had to maintain.', true, true, 'Both true (dual rank introduced under Akbar).'));
add('H5', Q.mcq('The Ashta Pradhan was the council of ministers of:', ['Shivaji', 'Krishnadevaraya', 'Akbar', 'Malik Ambar'], 0, 'Shivaji’s eight ministers, headed by the Peshwa.'));
add('H5', Q.mcq('In medieval Indian trade, a hundi was:', ['A tax on salt', 'A bill of exchange', 'A grain store', 'A customs post'], 1, 'Hundi: a credit instrument / bill of exchange used by sarrafs.'));
add('H5', Q.mcq('The Dutch set up their first factory in India in 1605 at:', ['Surat', 'Pulicat', 'Masulipatnam', 'Chinsura'], 2, 'Masulipatnam (1605); Pulicat followed in 1610.'));
add('H6', Q.mcq('Fawaid-ul-Fuad, the record of Nizamuddin Auliya’s conversations, was compiled by:', ['Amir Khusrau', 'Amir Hasan Sijzi', 'Ziauddin Barani', 'Hamid Qalandar'], 1, 'Amir Hasan Sijzi (malfuzat genre).'));
add('H6', Q.mt('Match the Sufi order with the saint associated with it:', ['Chishti', 'Suhrawardi', 'Naqshbandi', 'Firdausi'], ['Nizamuddin Auliya', 'Bahauddin Zakariya', 'Shaikh Ahmad Sirhindi', 'Sharafuddin Yahya Maneri'], 'Chishti: Nizamuddin; Suhrawardi: Bahauddin Zakariya (Multan); Naqshbandi: Sirhindi; Firdausi: Maneri (Bihar).', ['Order', 'Saint']));
add('H6', Q.mcq('Padmavat was written by:', ['Kutuban', 'Malik Muhammad Jayasi', 'Manjhan', 'Abdur Rahim'], 1, 'Malik Muhammad Jayasi (1540), an Awadhi Sufi premakhyan.'));
add('H6', Q.mcq('The Alai Darwaza at the Qutb complex was built by:', ['Iltutmish', 'Alauddin Khalji', 'Firuz Tughlaq', 'Sikandar Lodi'], 1, 'Alauddin Khalji (1311): early true arch and dome.'));
add('H6', Q.ch('Arrange these monuments by date of completion:', ['Humayun’s Tomb', 'Itimad-ud-Daulah’s Tomb', 'Taj Mahal', 'Bibi ka Maqbara'], 'In order: Humayun’s Tomb (c. 1570), Itimad-ud-Daulah (1628), Taj Mahal (c. 1653) and Bibi ka Maqbara (c. 1668).'));
add('H6', Q.mcq('Kitab-i-Nauras, a collection of songs in Dakhani, was composed by:', ['Muhammad Quli Qutb Shah', 'Ibrahim Adil Shah II', 'Mahmud Gawan', 'Yusuf Adil Shah'], 1, 'Ibrahim Adil Shah II of Bijapur.'));
add('H6', Q.mcq('Dara Shukoh’s Majma-ul-Bahrain (“Mingling of Two Oceans”) compares:', ['Persian and Sanskrit poetry', 'Sufism and Vedanta', 'Shia and Sunni law', 'Islam and Christianity'], 1, 'Sufism and Vedanta; he also translated Upanishads as Sirr-i-Akbar.'));
add('H6', Q.mcq('According to tradition, the guru of Kabir was:', ['Ramanuja', 'Ramananda', 'Vallabha', 'Namdev'], 1, 'Ramananda.'));
add('H7', Q.ch('Arrange in chronological order:', ['Battle of Plassey', 'Battle of Buxar', 'Treaty of Allahabad', 'Regulating Act'], 'In order: Plassey (1757), Buxar (1764), Allahabad (1765, Diwani) and Regulating Act (1773).'));
add('H7', Q.mcq('The first state to accept Wellesley’s Subsidiary Alliance was:', ['Mysore', 'Awadh', 'Hyderabad', 'Tanjore'], 2, 'Hyderabad (1798).'));
add('H7', Q.mt('Match the Governor-General with the measure:', ['Cornwallis', 'Wellesley', 'William Bentinck', 'Dalhousie'], ['Permanent Settlement', 'Subsidiary Alliance', 'Abolition of sati', 'Doctrine of Lapse'], 'Cornwallis: Permanent Settlement (1793); Wellesley: Subsidiary Alliance; Bentinck: sati abolished (1829); Dalhousie: Lapse.', ['Governor-General', 'Measure']));
add('H7', Q.mcq('Which Charter Act ended the East India Company’s monopoly of trade with India (keeping tea and the China trade)?', ['1793', '1813', '1833', '1853'], 1, 'Charter Act of 1813.'));
add('H7', Q.s2('Pitt’s India Act (1784) set up the Board of Control.', 'The Regulating Act (1773) made the Governor of Bengal the Governor-General of Bengal.', true, true, 'Both true: Warren Hastings became the first Governor-General of Bengal.'));
add('H8', Q.mcq('The Ryotwari settlement in the Madras Presidency is mainly associated with:', ['Mountstuart Elphinstone', 'Thomas Munro', 'Holt Mackenzie', 'John Shore'], 1, 'Thomas Munro (with Alexander Read).'));
add('H8', Q.mcq('“Poverty and Un-British Rule in India” was written by:', ['R.C. Dutt', 'Dadabhai Naoroji', 'M.G. Ranade', 'G.V. Joshi'], 1, 'Dadabhai Naoroji (1901): the drain of wealth.'));
add('H8', Q.mt('Match the reformer with the organisation:', ['Rammohun Roy', 'Debendranath Tagore', 'Jyotiba Phule', 'Atmaram Pandurang'], ['Atmiya Sabha', 'Tattvabodhini Sabha', 'Satyashodhak Samaj', 'Prarthana Samaj'], 'Atmiya Sabha (1815); Tattvabodhini Sabha (1839); Satyashodhak Samaj (1873); Prarthana Samaj (1867).', ['Reformer', 'Organisation']));
add('H8', Q.mcq('The play Nil Darpan, on the suffering of indigo cultivators, was written by:', ['Bankim Chandra Chatterjee', 'Dinabandhu Mitra', 'Michael Madhusudan Dutt', 'Harish Chandra Mukherjee'], 1, 'Dinabandhu Mitra (1860).'));
add('H8', Q.mcq('Wood’s Despatch on education was issued in:', ['1835', '1844', '1854', '1882'], 2, '1854 called the Magna Carta of English education in India.'));
add('H8', Q.ar('The Deccan Riots of 1875 were directed mainly against Marwari and Gujarati moneylenders.', 'Under the ryotwari system peasants had to pay revenue in cash and fell into debt to moneylenders.', 0, 'Both true, and R explains A: cash revenue demands and the cotton price crash after the American Civil War pushed ryots into debt.'));
add('H9', Q.ch('Arrange in chronological order:', ['Partition of Bengal', 'Lucknow Pact', 'Jallianwala Bagh massacre', 'Poona Pact'], 'In order: 1905, 1916, 1919 and 1932.'));
add('H9', Q.mt('Match the Congress session with its president:', ['Bombay, 1885', 'Surat, 1907', 'Lahore, 1929', 'Karachi, 1931'], ['W.C. Bonnerjee', 'Rash Behari Ghosh', 'Jawaharlal Nehru', 'Vallabhbhai Patel'], '1885 Bonnerjee; 1907 Rash Behari Ghosh; 1929 Nehru (Purna Swaraj); 1931 Patel (Fundamental Rights resolution).', ['Session', 'President']));
add('H9', Q.mcq('The Objectives Resolution was moved in the Constituent Assembly on 13 December 1946 by:', ['B.R. Ambedkar', 'Rajendra Prasad', 'Jawaharlal Nehru', 'B.N. Rau'], 2, 'Jawaharlal Nehru; adopted on 22 January 1947.'));
add('H9', Q.mcq('The States Reorganisation Commission appointed in 1953 was chaired by:', ['K.M. Panikkar', 'Fazl Ali', 'H.N. Kunzru', 'S.K. Dhar'], 1, 'Justice Fazl Ali (members K.M. Panikkar and H.N. Kunzru).'));
add('H9', Q.s2('The Cabinet Mission (1946) rejected the demand for a full sovereign Pakistan.', 'The Cabinet Mission was led by Lord Pethick-Lawrence.', true, true, 'Both true; other members were Stafford Cripps and A.V. Alexander.'));
add('H9', Q.mcq('Gandhi’s first satyagraha in India was at:', ['Kheda', 'Ahmedabad', 'Champaran', 'Bardoli'], 2, 'Champaran (1917), against tinkathia indigo cultivation.'));
add('H10', Q.mcq('“What is History?” (1961) was written by:', ['R.G. Collingwood', 'E.H. Carr', 'G.R. Elton', 'Marc Bloch'], 1, 'E.H. Carr (Trevelyan lectures, Cambridge).'));
add('H10', Q.mt('Match the historian with the work:', ['Marc Bloch', 'Fernand Braudel', 'E.P. Thompson', 'Ranajit Guha'], ['The Historian’s Craft', 'The Mediterranean and the Mediterranean World in the Age of Philip II', 'The Making of the English Working Class', 'Elementary Aspects of Peasant Insurgency in Colonial India'], 'Bloch: Historian’s Craft; Braudel: The Mediterranean; Thompson: English Working Class; Guha: Elementary Aspects.', ['Historian', 'Work']));
add('H10', Q.mcq('The idea of the longue durée is associated with:', ['Lucien Febvre', 'Fernand Braudel', 'Emmanuel Le Roy Ladurie', 'Jacques Le Goff'], 1, 'Braudel’s three times: longue durée, conjunctures, events.'));
add('H10', Q.s2('The journal Annales was founded by Marc Bloch and Lucien Febvre in 1929.', 'Subaltern Studies was launched under the editorship of Ranajit Guha.', true, true, 'Both true (Subaltern Studies volume I, 1982).'));
add('H10', Q.mcq('“An Introduction to the Study of Indian History” (1956) was written by:', ['R.S. Sharma', 'D.D. Kosambi', 'Romila Thapar', 'K.A. Nilakanta Sastri'], 1, 'D.D. Kosambi: a landmark Marxist reading of Indian history.'));
add('P1', Q.mt('Match the level of teaching with the thinker associated with it:', ['Memory level', 'Understanding level', 'Reflective level', 'Programmed learning'], ['Herbart', 'Morrison', 'Hunt', 'Skinner'], 'Memory: Herbart; Understanding: Morrison; Reflective: Hunt; Programmed instruction: B.F. Skinner.', ['Level', 'Thinker']));
add('P2', Q.mcq('A hypothesis stating that there is no relationship between the variables is called:', ['Directional hypothesis', 'Null hypothesis', 'Alternative hypothesis', 'Working hypothesis'], 1, 'Null hypothesis (H0).'));
add('P4', Q.mcq('Communication from a subordinate to a superior is called:', ['Downward', 'Horizontal', 'Upward', 'Diagonal'], 2, 'Upward communication: reports, feedback, suggestions.'));
add('P6', Q.mcq('In Nyaya, upamana as a means of knowledge (pramana) means:', ['Perception', 'Inference', 'Comparison', 'Testimony'], 2, 'Pratyaksha: perception; anumana: inference; upamana: comparison; shabda: testimony.'));
add('P8', Q.mt('Match the initiative with what it offers:', ['SWAYAM', 'NPTEL', 'e-PG Pathshala', 'Shodhganga'], ['MOOCs platform of the Government of India', 'Online courses from IITs and IISc', 'Postgraduate e-content (INFLIBNET)', 'Repository of Indian theses'], 'SWAYAM: MOOCs; NPTEL: IITs/IISc; e-PG Pathshala: PG e-content; Shodhganga: theses.', ['Initiative', 'Offers']));
add('P8', Q.mcq('One kilobyte (binary) equals:', ['1000 bytes', '1024 bytes', '1024 bits', '512 bytes'], 1, '2^10 = 1024 bytes.'));
add('P9', Q.mt('Match the international agreement with its subject:', ['Montreal Protocol', 'Kyoto Protocol', 'Basel Convention', 'Ramsar Convention'], ['Ozone-depleting substances', 'Greenhouse gas emission targets', 'Movement of hazardous wastes', 'Wetlands'], 'Montreal (1987): ozone; Kyoto (1997): GHG targets; Basel (1989): hazardous wastes; Ramsar (1971): wetlands.', ['Agreement', 'Subject']));
add('P10', Q.mcq('NEP 2020 proposes a single umbrella regulator for higher education called:', ['NAAC', 'HECI', 'NCTE', 'RUSA'], 1, 'Higher Education Commission of India (HECI), with four verticals.'));
})(window.JRF);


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


(function (J) {
var RAW = `
~-7000|Farming begins at Mehrgarh|H1
~-2600|Mature Harappan phase begins|H1
~-2350|Sargon of Akkad’s texts mention Meluhha|H1
~-1900|Decline of Harappan cities begins|H1
~-1500|Composition of the Rigveda begins|H1
~-1380|Boghazkoi inscription names Vedic gods|H1
~-1000|Painted Grey Ware and spread of iron in the Ganga valley|H1
~-600|Sixteen Mahajanapadas|H1
~-563|Birth of the Buddha (traditional date)|H1
~-540|Birth of Mahavira (one traditional view)|H1
~-544|Bimbisara becomes king of Magadha|H2
~-518|Darius I makes north-west India a Persian satrapy|H2
~-483|First Buddhist council at Rajagriha|H1
~-383|Second Buddhist council at Vaishali|H1
~-345|Mahapadma Nanda founds the Nanda dynasty|H2
-326|Alexander crosses the Indus; Battle of the Hydaspes|H2
-323|Death of Alexander at Babylon|H2
~-321|Chandragupta Maurya founds the Mauryan empire|H2
-305|Chandragupta Maurya defeats Seleucus Nicator|H2
~-268|Ashoka becomes emperor|H2
~-261|Kalinga war|H2
~-250|Third Buddhist council at Pataliputra|H2
~-185|Pushyamitra Shunga kills Brihadratha|H2
~-165|Menander rules from Sakala|H2
~-110|Heliodorus pillar set up at Besnagar|H2
-57|Start of the Vikrama era|H2
~-28|End of the Kanva dynasty|H2
~45|Hippalus/monsoon route in use for Indo-Roman trade|H2
78|Start of the Shaka era|H2
~127|Accession of Kanishka (revised dating)|H2
~150|Junagadh inscription of Rudradaman I|H2
~106|Gautamiputra Satakarni becomes king|H2
320|Start of the Gupta era (Chandragupta I)|H2
~335|Samudragupta becomes king|H2
~375|Chandragupta II becomes king|H2
399|Fa-Hien begins his journey to India|H2
~415|Kumaragupta I becomes king|H2
~455|Skandagupta repels the Hunas|H2
476|Birth of Aryabhata|H2
499|Aryabhatiya composed|H2
510|Eran inscription: first epigraphic sati|H2
532|Mandasor inscription of Yashodharman|H2
543|Pulakeshin I founds the Badami Chalukya kingdom|H3
606|Harsha era begins|H2
~618|Pulakeshin II defeats Harsha on the Narmada|H2
628|Brahmagupta writes Brahmasphutasiddhanta|H2
629|Hiuen Tsang sets out for India|H2
634|Aihole inscription of Pulakeshin II|H3
642|Narasimhavarman I captures Vatapi|H3
643|Harsha’s assembly at Kanauj|H2
647|Death of Harsha|H2
671|I-tsing sets out for India|H2
712|Muhammad bin Qasim conquers Sindh|H3
~750|Gopala elected king of Bengal|H3
~753|Dantidurga founds Rashtrakuta power|H3
~788|Birth of Shankaracharya (traditional)|H3
~836|Mihira Bhoja becomes Pratihara king|H3
851|Arab merchant Sulaiman writes about India|H3
~850|Vijayalaya Chola captures Thanjavur|H3
919|First Uttaramerur inscription of Parantaka I|H3
949|Battle of Takkolam|H3
973|Tailapa II founds the Kalyani Chalukya dynasty|H3
985|Rajaraja Chola I becomes king|H3
~983|Gommateshvara statue at Shravanabelagola|H3
1000|Mahmud of Ghazni’s first raid on India|H3
1010|Brihadishvara temple at Thanjavur completed|H3
1025|Mahmud of Ghazni sacks Somnath|H3
1025|Rajendra Chola’s naval raid on Srivijaya|H3
1030|Alberuni completes Kitab-ul-Hind (c.)|H3
1077|Kulottunga I sends 72 merchants to China|H3
1117|Chennakeshava temple at Belur|H3
1148|Kalhana begins Rajatarangini|H1
1175|Muhammad Ghori takes Multan|H4
1178|Ghori defeated at Kayadara by the Chaulukyas|H4
1191|First Battle of Tarain|H4
1192|Second Battle of Tarain|H4
1194|Battle of Chandawar|H4
~1204|Bakhtiyar Khalji captures Nadia|H4
1206|Qutbuddin Aibak becomes Sultan|H4
1221|Chingiz Khan reaches the Indus|H5
1229|Iltutmish receives investiture from the Caliph|H4
1236|Raziya becomes Sultan|H4
1266|Balban becomes Sultan|H4
1290|Jalaluddin Khalji founds the Khalji dynasty|H4
1296|Alauddin Khalji becomes Sultan|H4
1303|Alauddin captures Chittor|H4
1311|Alai Darwaza built|H6
1311|Malik Kafur reaches Madurai|H4
1320|Ghiyasuddin Tughlaq founds the Tughlaq dynasty|H4
1325|Muhammad bin Tughlaq becomes Sultan|H4
1327|Capital shifted to Daulatabad|H4
1329|Token currency introduced|H4
1333|Ibn Battuta arrives in India|H4
1336|Foundation of Vijayanagara|H4
1347|Foundation of the Bahmani kingdom|H4
1351|Firoz Shah Tughlaq becomes Sultan|H4
1398|Timur sacks Delhi|H4
1414|Khizr Khan founds the Sayyid dynasty|H4
1420|Nicolo Conti visits Vijayanagara (c.)|H4
1443|Abdur Razzaq visits Vijayanagara|H4
1451|Bahlul Lodi founds the Lodi dynasty|H4
1469|Birth of Guru Nanak|H6
1481|Execution of Mahmud Gawan|H4
1498|Vasco da Gama reaches Calicut|H7
1504|Sikandar Lodi founds Agra|H4
1509|Krishnadevaraya becomes king|H4
1510|Albuquerque captures Goa|H7
1526|First Battle of Panipat|H4
1527|Battle of Khanwa|H4
1528|Battle of Chanderi|H4
1529|Battle of Ghaghra|H4
1539|Battle of Chausa|H4
1540|Battle of Kanauj (Bilgram)|H4
1544|Battle of Samel (Giri-Sumel)|H4
1545|Death of Sher Shah at Kalinjar|H4
1556|Second Battle of Panipat|H4
1562|Akbar marries the daughter of Raja Bharmal|H4
1563|Akbar abolishes the pilgrim tax|H4
1564|Akbar abolishes jizya|H4
1565|Battle of Talikota|H4
1568|Akbar captures Chittor|H4
1571|Foundation of Fatehpur Sikri|H6
1574|Tulsidas begins Ramcharitmanas|H6
1575|Ibadat Khana built|H4
1576|Battle of Haldighati|H4
1579|Mahzar issued|H4
1580|Ain-i-Dahsala introduced|H5
1582|Din-i-Ilahi / Tauhid-i-Ilahi|H4
1591|Charminar built; Hyderabad founded|H4
1600|English East India Company chartered|H7
1601|Akbar captures Asirgarh|H4
1602|Dutch VOC formed|H7
1604|Compilation of the Adi Granth|H6
1606|Execution of Guru Arjan Dev|H6
1608|William Hawkins reaches Surat|H7
1611|Jahangir marries Nur Jahan|H4
1612|Battle of Swally|H7
1613|English factory at Surat|H7
1615|Sir Thomas Roe reaches Jahangir’s court|H7
1622|Persians capture Kandahar|H5
1632|Construction of the Taj Mahal begins|H6
1633|Mughals annex Ahmadnagar|H4
1639|Fort St George (Madras) founded|H7
1649|Mughals finally lose Kandahar|H5
1658|Battle of Samugarh|H4
1659|Shivaji kills Afzal Khan|H4
1661|Bombay given as dowry to Charles II|H7
1664|French East India Company formed|H7
1664|Shivaji sacks Surat|H4
1665|Treaty of Purandar|H4
1669|Jat revolt under Gokula|H4
1671|Battle of Saraighat|H5
1674|Coronation of Shivaji|H4
1675|Execution of Guru Tegh Bahadur|H6
1679|Aurangzeb reimposes jizya|H4
1686|Mughals annex Bijapur|H4
1687|Mughals annex Golconda|H4
1689|Execution of Sambhaji|H4
1690|Job Charnock settles at Sutanuti|H7
1699|Foundation of the Khalsa|H6
1707|Death of Aurangzeb|H4
1713|Balaji Vishwanath becomes Peshwa|H4
1716|Execution of Banda Bahadur|H6
1717|Farrukhsiyar’s farman to the East India Company|H7
1719|Mughal grant of chauth and sardeshmukhi to Marathas|H4
1724|Nizam-ul-Mulk founds Hyderabad state (Shakar Kheda)|H7
1728|Battle of Palkhed|H4
1739|Nadir Shah’s invasion; Battle of Karnal|H4
1741|Battle of Colachel|H7
1746|Battle of St Thome (Adyar)|H7
1751|Clive captures Arcot|H7
1757|Battle of Plassey|H7
1760|Battle of Wandiwash|H7
1761|Third Battle of Panipat|H4
1764|Battle of Buxar|H7
1765|Treaty of Allahabad; Diwani to the Company|H7
1767|First Anglo-Mysore War begins|H7
1770|Great Bengal famine|H8
1772|Warren Hastings ends dual government|H7
1773|Regulating Act|H7
1775|First Anglo-Maratha War begins|H7
1780|Hicky’s Bengal Gazette|H8
1781|Calcutta Madrasa founded|H8
1782|Treaty of Salbai|H7
1784|Pitt’s India Act; Asiatic Society of Bengal|H7
1791|Benares Sanskrit College founded|H8
1792|Treaty of Seringapatam|H7
1793|Permanent Settlement; Cornwallis Code|H8
1798|Subsidiary Alliance with Hyderabad|H7
1799|Death of Tipu Sultan; Ranjit Singh takes Lahore|H7
1800|Fort William College founded|H8
1802|Treaty of Bassein|H7
1806|Vellore mutiny|H7
1809|Treaty of Amritsar (Ranjit Singh)|H7
1813|Charter Act ends the Company’s monopoly|H7
1817|Hindu College, Calcutta founded|H8
1818|End of the Peshwaship|H7
1820|Ryotwari system in Madras|H8
1822|Mahalwari system (Holt Mackenzie)|H8
1828|Brahmo Sabha founded|H8
1829|Abolition of sati|H8
1831|Kol uprising|H8
1833|Charter Act: Governor-General of India|H7
1835|Macaulay’s Minute; English Education Act|H8
1837|Prinsep deciphers Brahmi|H1
1843|Annexation of Sindh|H7
1848|Doctrine of Lapse applied to Satara|H7
1849|Annexation of Punjab|H7
1853|First railway, Bombay-Thane|H8
1854|Wood’s Despatch|H8
1855|Santhal Hul|H8
1856|Annexation of Awadh; Widow Remarriage Act|H7
1857|Revolt of 1857; universities at Calcutta, Bombay, Madras|H7
1858|Government of India Act; Queen’s Proclamation|H7
1859|Indigo revolt|H8
1861|Indian Councils Act; ASI founded|H7
1866|Orissa famine; East India Association|H8
1867|Prarthana Samaj founded|H8
1873|Satyashodhak Samaj; Pabna agrarian league|H8
1875|Arya Samaj founded; Deccan riots; MAO College|H8
1876|Indian Association founded|H9
1877|Delhi Durbar proclaims Victoria Empress of India|H7
1878|Vernacular Press Act|H8
1881|First Factory Act|H8
1882|Ripon’s resolution on local self-government; Hunter Commission|H7
1883|Ilbert Bill controversy|H9
1885|Foundation of the Indian National Congress|H9
1891|Age of Consent Act|H8
1892|Indian Councils Act 1892|H7
1893|Vivekananda at the Chicago Parliament of Religions|H8
1897|Ramakrishna Mission founded; Rand murdered|H8
1899|Birsa Munda’s Ulgulan|H8
1901|Naoroji’s Poverty and Un-British Rule in India|H8
1904|Indian Universities Act|H8
1905|Partition of Bengal; Swadeshi movement|H9
1906|Muslim League founded|H9
1907|Surat split; TISCO founded|H9
1908|Muzaffarpur bomb case|H9
1909|Morley-Minto reforms|H7
1911|Delhi Durbar annuls the partition; capital to Delhi|H9
1913|Ghadar Party founded; Tagore wins the Nobel Prize|H9
1914|Komagata Maru incident|H9
1915|Gandhi returns to India; Hindu Mahasabha founded|H9
1916|Lucknow Pact; Home Rule Leagues|H9
1917|Champaran satyagraha; Montagu Declaration|H9
1918|Kheda satyagraha; Ahmedabad mill strike|H9
1919|Rowlatt Act; Jallianwala Bagh; GoI Act 1919|H9
1920|Non-Cooperation Movement; AITUC founded|H9
1921|Moplah rebellion|H8
1922|Chauri Chaura|H9
1923|Swaraj Party formed|H9
1924|Vaikom satyagraha begins|H8
1925|Kakori train action; RSS founded|H9
1927|Simon Commission appointed; Mahad satyagraha|H9
1928|Bardoli satyagraha; Nehru Report; HSRA|H9
1929|Lahore Congress: Purna Swaraj; Assembly bomb|H9
1930|Dandi March; First Round Table Conference|H9
1931|Gandhi-Irwin Pact; Bhagat Singh hanged; Karachi session|H9
1932|Communal Award; Poona Pact|H9
1934|Congress Socialist Party formed|H9
1935|Government of India Act 1935; RBI starts|H7
1936|All India Kisan Sabha formed|H8
1937|Provincial elections; Congress ministries|H9
1939|Congress ministries resign; Forward Bloc|H9
1940|Lahore Resolution; August Offer|H9
1942|Cripps Mission; Quit India|H9
1943|Bengal famine; Provisional Government of Free India|H9
1944|Bombay Plan; Imphal-Kohima campaign|H9
1945|Simla Conference; INA trials|H9
1946|RIN mutiny; Cabinet Mission; Direct Action Day|H9
1947|Independence and Partition|H9
1948|Assassination of Gandhi; Operation Polo|H9
1949|Constitution adopted (26 Nov)|H9
1950|Constitution in force; Planning Commission|H9
1951|First Five-Year Plan begins|H9
1953|Andhra state formed|H9
1954|Panchsheel agreement|H9
1955|Bandung conference; Avadi session|H9
1956|States Reorganisation Act; Ambedkar embraces Buddhism|H9
1961|Belgrade NAM summit; liberation of Goa|H9
1962|India-China war|H9
1964|Kothari Commission set up|H9
1966|Tashkent Declaration|H9
1968|National Policy on Education|H9
1969|Bank nationalisation|H9
1971|India-Pakistan war; Bangladesh created|H9
1972|Simla Agreement|H9
1973|Chipko movement|H9
1974|Pokhran nuclear test|H9
1975|Emergency declared|H9
1977|Janata government formed|H9
1986|National Policy on Education (second)|H9
1991|Economic liberalisation|H9
2020|National Education Policy|H9
-484|Birth of Herodotus (c.)|H10
~-431|Thucydides begins his history of the Peloponnesian War|H10
1377|Ibn Khaldun completes the Muqaddimah|H10
1440|Lorenzo Valla exposes the Donation of Constantine|H10
1513|Machiavelli writes The Prince|H10
1566|Bodin’s Methodus|H10
1681|Mabillon’s De re diplomatica|H10
1725|Vico’s New Science|H10
1776|First volume of Gibbon’s Decline and Fall|H10
1824|Ranke’s first major history|H10
1848|Communist Manifesto|H10
1918|Spengler’s The Decline of the West (vol. 1)|H10
1929|Annales journal founded|H10
1934|Toynbee’s A Study of History begins|H10
1946|Collingwood’s The Idea of History|H10
1949|Braudel’s The Mediterranean|H10
1961|E.H. Carr’s What is History?|H10
1973|Hayden White’s Metahistory|H10
1978|Edward Said’s Orientalism|H10
1979|Lyotard’s The Postmodern Condition|H10
1982|First volume of Subaltern Studies|H10
977|Subuktigin founds Ghaznavid power at Ghazni|H3
1008|Mahmud of Ghazni defeats Anandapala at Waihind|H3
1040|Ghaznavids lose Khurasan to the Seljuks at Dandanqan|H3
1501|Shah Ismail founds the Safavid dynasty in Persia|H5
1562|Adham Khan executed; end of “petticoat government”|H4
1581|Akbar marches to Kabul against Mirza Hakim|H4
1606|Prince Khusrau rebels against Jahangir|H4
1646|Mughal campaign in Balkh and Badakhshan begins|H5
1824|First Anglo-Burmese War begins|H7
1839|First Anglo-Afghan War begins|H7
1852|Second Anglo-Burmese War; Lower Burma annexed|H7
1951|Bharatiya Jana Sangh founded|H9
2013|Lokpal and Lokayuktas Act passed|H9
`;
RAW.split('\n').forEach(function (line) {
line = line.trim(); if (!line) return;
var p = line.split('|');
var approx = p[0].charAt(0) === '~';
var y = parseInt(approx ? p[0].slice(1) : p[0], 10);
J.events.push({ y: y, approx: approx, t: p[1], u: p[2] });
});
J.events.sort(function (a, b) { return a.y - b.y; });
})(window.JRF);


(function (J) {
function P(id, u, lh, rh, fq, rq, rows, opt) {
var items = [];
rows.split('\n').forEach(function (line) {
line = line.trim(); if (!line) return;
var i = line.indexOf('=');
if (i < 0) return;
items.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
});
J.pairs.push({ id: id, u: u, lh: lh, rh: rh, fq: fq, rq: rq, items: items, year: !!(opt && opt.year), st: opt && opt.st });
}
J.P = P;
P('anc-books', 'H2', 'Work', 'Author', 'Who is the author of “{L}”?', 'Which of the following was written by {R}?', `
Arthashastra = Kautilya
Indica = Megasthenes
Ashtadhyayi = Panini
Mahabhashya = Patanjali
Mudrarakshasa = Vishakhadatta
Devichandraguptam = Vishakhadatta
Harshacharita = Banabhatta
Kadambari = Banabhatta
Rajatarangini = Kalhana
Buddhacharita = Ashvaghosha
Saundarananda = Ashvaghosha
Mrichchhakatika = Shudraka
Abhijnanashakuntalam = Kalidasa
Meghaduta = Kalidasa
Raghuvamsha = Kalidasa
Malavikagnimitram = Kalidasa
Kiratarjuniya = Bharavi
Dashakumaracharita = Dandin
Kavyadarsha = Dandin
Panchatantra = Vishnu Sharma
Amarakosha = Amarasimha
Kamasutra = Vatsyayana
Aryabhatiya = Aryabhata
Brihat Samhita = Varahamihira
Pancha Siddhantika = Varahamihira
Brahmasphutasiddhanta = Brahmagupta
Lilavati = Bhaskaracharya (Bhaskara II)
Charaka Samhita = Charaka
Sushruta Samhita = Sushruta
Ashtanga Hridaya = Vagbhata
Svapnavasavadattam = Bhasa
Nagananda = Harshavardhana
Ratnavali = Harshavardhana
Gathasattasai = Hala
Setubandha = Pravarasena II
Mattavilasa Prahasana = Mahendravarman I
Kavirajamarga = Amoghavarsha I
Vikramankadevacharita = Bilhana
Mitakshara = Vijnaneshvara
Dayabhaga = Jimutavahana
Gita Govinda = Jayadeva
Ramacharita = Sandhyakaranandi
Manasollasa = Someshvara III
Samaranganasutradhara = Bhoja Paramara
Karpuramanjari = Rajashekhara
Kavyamimamsa = Rajashekhara
Silappadikaram = Ilango Adigal
Manimekalai = Sittalai Sattanar
Tirukkural = Tiruvalluvar
Tolkappiyam = Tolkappiyar
Ramavataram = Kamban
Andhra Mahabharatamu = Nannaya
Prithvirajavijaya = Jayanaka
Prithviraj Raso = Chand Bardai
Hammira Mahakavya = Nayachandra Suri
Natyashastra = Bharata Muni
Nyaya Sutra = Gautama (Akshapada)
Vaisheshika Sutra = Kanada
Brahma Sutra = Badarayana
Mimamsa Sutra = Jaimini
Kalpasutra = Bhadrabahu
Nitisara = Kamandaka
Vakyapadiya = Bhartrihari
Sangita Ratnakara = Sarangadeva
Kritya-kalpataru = Lakshmidhara
Chaturvarga Chintamani = Hemadri
Parishishtaparvan = Hemachandra
Mahavamsa = Mahanama
`);
P('med-books', 'H4', 'Work', 'Author', 'Who wrote “{L}”?', 'Which work was written by {R}?', `
Tabaqat-i-Nasiri = Minhaj-us-Siraj
Taj-ul-Maasir = Hasan Nizami
Fatawa-i-Jahandari = Ziauddin Barani
Futuh-us-Salatin = Isami
Khazain-ul-Futuh = Amir Khusrau
Qiran-us-Sadain = Amir Khusrau
Nuh Sipihr = Amir Khusrau
Ashiqa = Amir Khusrau
Futuhat-i-Firoz Shahi = Firoz Shah Tughlaq
Tarikh-i-Mubarak Shahi = Yahya bin Ahmad Sirhindi
Rihla = Ibn Battuta
Kitab-ul-Hind = Alberuni
Tarikh-i-Yamini = Utbi
Shahnama = Firdausi
Chachnama (Persian version) = Ali Kufi
Baburnama = Babur
Humayun Nama = Gulbadan Begum
Tazkirat-ul-Waqiat = Jauhar Aftabchi
Tarikh-i-Sher Shahi = Abbas Khan Sarwani
Akbarnama = Abul Fazl
Ain-i-Akbari = Abul Fazl
Muntakhab-ut-Tawarikh = Abdul Qadir Badauni
Tabaqat-i-Akbari = Nizamuddin Ahmad
Tuzuk-i-Jahangiri = Jahangir
Badshahnama = Abdul Hamid Lahori
Shahjahannama = Inayat Khan
Alamgirnama = Muhammad Kazim
Maasir-i-Alamgiri = Saqi Mustaid Khan
Muntakhab-ul-Lubab = Khafi Khan
Nuskha-i-Dilkusha = Bhimsen
Futuhat-i-Alamgiri = Ishwardas Nagar
Tarikh-i-Firishta = Muhammad Qasim Firishta
Majma-ul-Bahrain = Dara Shikoh
Sirr-i-Akbar = Dara Shikoh
Kashf-ul-Mahjub = Ali Hujwiri
Fawaid-ul-Fuad = Amir Hasan Sijzi
Maktubat-i-Imam-i-Rabbani = Shaikh Ahmad Sirhindi
Ramcharitmanas = Tulsidas
Sursagar = Surdas
Padmavat = Malik Muhammad Jayasi
Jnaneshwari = Jnaneshwar
Dasbodh = Ramdas
Kitab-i-Nauras = Ibrahim Adil Shah II
Rag Darpan = Faqirullah
Man Kautuhal = Raja Man Singh Tomar
Amuktamalyada = Krishnadevaraya
Manucharitam = Allasani Peddana
Zafarnama (letter to Aurangzeb) = Guru Gobind Singh
Baharistan-i-Ghaibi = Mirza Nathan
Siyar-ul-Mutakhkherin = Ghulam Husain Tabatabai
Storia do Mogor = Niccolao Manucci
Travels in the Mogul Empire = François Bernier
Remonstrantie = Francisco Pelsaert
`);
P('travellers', 'H4', 'Traveller', 'Ruler at the time of visit', '{L} visited India during the reign of:', 'Which foreign visitor came during the reign of {R}?', `
Megasthenes = Chandragupta Maurya
Deimachus = Bindusara
Fa-Hien = Chandragupta II
Hiuen Tsang = Harshavardhana
Sulaiman (Arab merchant) = Amoghavarsha I
Alberuni = Mahmud of Ghazni
Marco Polo = Maravarman Kulasekhara I (Pandya)
Ibn Battuta = Muhammad bin Tughlaq
Nicolo Conti = Devaraya I
Abdur Razzaq = Devaraya II
Athanasius Nikitin = Muhammad Shah III (Bahmani)
Domingo Paes = Krishnadevaraya
Duarte Barbosa = Krishnadevaraya
Fernao Nuniz = Achyutadevaraya
Seydi Ali Reis = Humayun
Ralph Fitch = Akbar
Father Monserrate = Akbar
William Hawkins = Jahangir
Thomas Roe = Jahangir
Edward Terry = Jahangir
Pietro della Valle = Jahangir
Francisco Pelsaert = Jahangir
Peter Mundy = Shah Jahan
Sebastian Manrique = Shah Jahan
Jean-Baptiste Tavernier = Shah Jahan
François Bernier = Aurangzeb
Niccolao Manucci = Aurangzeb
Jean de Thevenot = Aurangzeb
John Fryer = Aurangzeb
`);
P('hrp-river', 'H1', 'Harappan site', 'River', 'The Harappan site {L} is located on the river:', 'Which Harappan site lies on the {R}?', `
Harappa = Ravi
Mohenjo-daro = Indus
Chanhudaro = Indus
Kalibangan = Ghaggar
Lothal = Bhogava
Ropar = Sutlej
Alamgirpur = Hindon
Manda = Chenab
Daimabad = Pravara
Sutkagen-dor = Dasht
Shortugai = Amu Darya (Oxus)
Rangpur = Bhadar
`);
P('hrp-feature', 'H1', 'Harappan site', 'Feature', 'Which feature is associated with {L}?', 'At which Harappan site was “{R}” found?', `
Lothal = Dockyard and bead factory
Kalibangan = Ploughed field and fire altars
Mohenjo-daro = Great Bath
Dholavira = Signboard inscription and water reservoirs
Chanhudaro = Bead-making centre without a citadel
Banawali = Terracotta model of a plough
Ropar = Dog buried with a human
Harappa = Cemetery R-37 and granary
Surkotada = Claimed horse remains
Rakhigarhi = Largest Harappan site in India
Shortugai = Trading outpost on the Amu Darya
Sutkagen-dor = Westernmost Harappan site
Alamgirpur = Easternmost Harappan site
Manda = Northernmost Harappan site
Daimabad = Bronze chariot hoard
Mehrgarh = Earliest farming in South Asia
`);
P('hrp-excav', 'H1', 'Site', 'Excavator', 'Who excavated {L}?', 'Which site was excavated by {R}?', `
Harappa = Daya Ram Sahni
Mohenjo-daro = R.D. Banerji
Lothal = S.R. Rao
Dholavira = R.S. Bisht
Kalibangan = B.B. Lal and B.K. Thapar
Chanhudaro = N.G. Majumdar
Ropar = Y.D. Sharma
Rakhigarhi = Amarendra Nath
Surkotada = J.P. Joshi
Kot Diji = F.A. Khan
Mehrgarh = Jean-François Jarrige
Arikamedu = Mortimer Wheeler
Bhimbetka = V.S. Wakankar
Hathnora (Narmada Man) = Arun Sonakia
`);
P('inscriptions', 'H2', 'Inscription', 'Ruler', 'The {L} is associated with:', 'Which inscription belongs to {R}?', `
Allahabad Pillar prashasti = Samudragupta
Aihole inscription = Pulakeshin II
Hathigumpha inscription = Kharavela
Junagadh inscription (c. 150 CE) = Rudradaman I
Nasik inscription of Gautami Balashri = Gautamiputra Satakarni
Naneghat inscription = Satakarni I
Gwalior prashasti = Mihira Bhoja
Bhitari pillar inscription = Skandagupta
Mehrauli iron pillar = Chandragupta II
Mandasor inscription (532 CE) = Yashodharman
Eran inscription (510 CE) = Bhanugupta
Uttaramerur inscriptions = Parantaka I
Rabatak inscription = Kanishka
Heliodorus pillar = Bhagabhadra (Shunga)
Khalimpur copper plate = Dharmapala
Nidhanpur copper plate = Bhaskaravarman
Banskhera copper plate = Harshavardhana
Takht-i-Bahi inscription = Gondophernes
Maski minor rock edict = Ashoka
Rummindei pillar = Ashoka
Eran boar inscription = Toramana
Poona copper plates = Prabhavatigupta
Larger Leiden plates = Rajaraja I
Tiruvalangadu plates = Rajendra I
Sanjan plates = Amoghavarsha I
`);
P('capitals', 'H3', 'Dynasty', 'Capital', 'What was the capital of the {L}?', '{R} was the capital of the:', `
Mauryas = Pataliputra
Haryankas (early) = Rajagriha
Satavahanas = Pratishthana
Kushanas = Purushapura
Indo-Greek Menander = Sakala
Kardamaka Kshatrapas = Ujjayini
Chalukyas of Badami = Vatapi
Rashtrakutas = Manyakheta
Chalukyas of Kalyani = Kalyani
Eastern Chalukyas = Vengi
Pallavas = Kanchipuram
Imperial Cholas (early) = Thanjavur
Pandyas = Madurai
Gurjara-Pratiharas = Kanauj
Paramaras = Dhara
Chandelas = Khajuraho
Kalachuri-Chedis = Tripuri
Chaulukyas of Gujarat = Anahilapataka
Chahamanas = Ajmer
Maitrakas = Valabhi
Kadambas = Banavasi
Western Gangas = Talakad
Hoysalas = Dvarasamudra
Yadavas = Devagiri
Kakatiyas = Warangal
Varmans of Kamarupa = Pragjyotishpura
Bahmanis (first capital) = Gulbarga
Adil Shahis = Bijapur
Qutb Shahis = Golconda
Nizam Shahis = Ahmadnagar
Imad Shahis = Ellichpur
Vijayanagara empire = Hampi
Sharqi Sultans = Jaunpur
Malwa Sultans = Mandu
Gujarat Sultans = Ahmedabad
Bhonsles = Nagpur
Gaekwads = Baroda
Holkars = Indore
Sindhias = Gwalior
Peshwas = Pune
Nawabs of Bengal = Murshidabad
Ranjit Singh = Lahore
Tipu Sultan = Srirangapatna
`);
P('monuments', 'H6', 'Monument', 'Builder / patron', 'Who built the {L}?', 'Which monument was built by {R}?', `
Quwwat-ul-Islam mosque = Qutbuddin Aibak
Adhai Din ka Jhonpra = Qutbuddin Aibak
Sultan Ghari = Iltutmish
Alai Darwaza = Alauddin Khalji
Siri Fort = Alauddin Khalji
Tughlaqabad = Ghiyasuddin Tughlaq
Firoz Shah Kotla = Firoz Shah Tughlaq
Atala Masjid = Ibrahim Shah Sharqi
Adina Masjid = Sikandar Shah (Bengal)
Gol Gumbaz = Muhammad Adil Shah
Ibrahim Rauza = Ibrahim Adil Shah II
Charminar = Muhammad Quli Qutb Shah
Vijay Stambh (Chittor) = Rana Kumbha
Humayun’s tomb = Bega Begum
Purana Qila (Qila-i-Kuhna mosque) = Sher Shah Suri
Buland Darwaza = Akbar
Agra Fort = Akbar
Akbar’s tomb (Sikandra, completed) = Jahangir
Itimad-ud-Daula’s tomb = Nur Jahan
Shalimar Bagh (Srinagar) = Jahangir
Taj Mahal = Shah Jahan
Red Fort (Delhi) = Shah Jahan
Jama Masjid (Delhi) = Shah Jahan
Badshahi Masjid (Lahore) = Aurangzeb
Bibi ka Maqbara = Azam Shah
Nishat Bagh = Asaf Khan
Bara Imambara (Lucknow) = Asaf-ud-Daula
Kailasa temple (Ellora) = Krishna I
Shore temple (Mahabalipuram) = Narasimhavarman II
Pancha Rathas (Mahabalipuram) = Narasimhavarman I
Brihadishvara temple (Thanjavur) = Rajaraja I
Gangaikondacholapuram temple = Rajendra I
Virupaksha temple (Pattadakal) = Lokamahadevi
Konark Sun temple = Narasimhadeva I
Jagannath temple (Puri, begun) = Anantavarman Chodaganga
Chennakeshava temple (Belur) = Vishnuvardhana Hoysala
Kandariya Mahadeva temple = Vidyadhara Chandela
Lakshmana temple (Khajuraho) = Yashovarman Chandela
Modhera Sun temple = Bhima I (Chaulukya)
Gommateshvara (Shravanabelagola) = Chamundaraya
Thousand Pillar temple = Rudradeva (Kakatiya)
Hazara Rama temple = Krishnadevaraya
Ranakpur Jain temple = Dharna Shah
Govind Dev temple (Vrindavan) = Raja Man Singh I
Kashi Vishwanath temple (1780) = Ahilyabai Holkar
Jantar Mantar (Delhi) = Sawai Jai Singh II
Sindhudurg fort = Shivaji
Rani-ki-Vav (Patan) = Rani Udayamati
Adalaj stepwell = Rani Rudabai
Sanchi stupa (brick core) = Ashoka
Udayagiri caves (Vidisha, Varaha panel) = Chandragupta II
Gateway of India = George Wittet
Victoria Memorial = William Emerson
Chhatrapati Shivaji Terminus = F.W. Stevens
Rashtrapati Bhavan = Edwin Lutyens
`);
P('sufi-place', 'H6', 'Sufi saint', 'Centre', 'The dargah/centre of {L} is at:', 'Which Sufi saint is associated with {R}?', `
Khwaja Muinuddin Chishti = Ajmer
Qutbuddin Bakhtiyar Kaki = Mehrauli (Delhi)
Baba Farid = Ajodhan (Pakpattan)
Nizamuddin Auliya = Delhi (Ghiyaspur)
Gesu Daraz = Gulbarga
Bahauddin Zakariya = Multan
Shaikh Salim Chishti = Fatehpur Sikri
Sharfuddin Yahya Maneri = Maner (Bihar)
Mian Mir = Lahore
Hamiduddin Nagauri = Nagaur
Jalaluddin Tabrizi = Pandua (Bengal)
Nuruddin Rishi = Charar-i-Sharif (Kashmir)
Muhammad Ghaus = Gwalior
Burhanuddin Gharib = Khuldabad
`);
P('sufi-order', 'H6', 'Sufi', 'Silsila', '{L} belonged to which silsila?', 'Which Sufi belonged to the {R} order?', `
Khwaja Muinuddin Chishti = Chishti
Nizamuddin Auliya = Chishti
Gesu Daraz = Chishti
Bahauddin Zakariya = Suhrawardi
Jalaluddin Tabrizi = Suhrawardi
Sharfuddin Yahya Maneri = Firdausi
Mian Mir = Qadiri
Abdul Qadir Jilani = Qadiri
Khwaja Baqi Billah = Naqshbandi
Shaikh Ahmad Sirhindi = Naqshbandi
Shah Waliullah = Naqshbandi
Muhammad Ghaus = Shattari
Abdullah Shattari = Shattari
Nuruddin Rishi = Rishi
`);
P('bhakti-region', 'H6', 'Saint', 'Region', '{L} is associated with which region?', 'Which saint belonged to {R}?', `
Kabir = Varanasi (north India)
Raidas = Varanasi (north India)
Tulsidas = Awadh (north India)
Surdas = Braj (north India)
Mirabai = Rajasthan
Dadu Dayal = Rajasthan
Chaitanya = Bengal
Shankaradeva = Assam
Narsinh Mehta = Gujarat
Jnaneshwar = Maharashtra
Namdev = Maharashtra
Eknath = Maharashtra
Tukaram = Maharashtra
Basava = Karnataka
Akka Mahadevi = Karnataka
Purandaradasa = Karnataka
Lal Ded = Kashmir
Andal = Tamil country
Nammalvar = Tamil country
Appar = Tamil country
Annamacharya = Andhra (Tirupati)
Vemana = Andhra
Guru Nanak = Punjab
`);
P('doctrine', 'H6', 'Teacher', 'Doctrine / sect', '{L} propounded:', 'Who propounded {R}?', `
Shankaracharya = Advaita
Ramanuja = Vishishtadvaita
Madhvacharya = Dvaita
Nimbarka = Dvaitadvaita
Vallabhacharya = Shuddhadvaita (Pushti Marg)
Chaitanya = Achintya Bhedabheda
Basava = Virashaivism
Shankaradeva = Ekasarana Dharma
Dadu Dayal = Dadupanth
Ramananda = Ramanandi sampradaya
Gorakhnath = Nath panth
Lakulisha = Pashupata Shaivism
Vasugupta = Kashmir Shaivism (Shiva Sutras)
Makkhali Gosala = Ajivika (niyati)
Ajita Kesakambalin = Materialism (ucchedavada)
Nagarjuna = Madhyamika (Shunyavada)
Asanga = Yogachara
`);
P('orgs', 'H8', 'Organisation', 'Founder', 'Who founded the {L}?', 'Which organisation was founded by {R}?', `
Brahmo Sabha = Ram Mohan Roy
Atmiya Sabha = Ram Mohan Roy
Tattvabodhini Sabha = Debendranath Tagore
Brahmo Samaj of India = Keshab Chandra Sen
Sadharan Brahmo Samaj = Ananda Mohan Bose and Sivanath Shastri
Prarthana Samaj = Atmaram Pandurang
Paramahansa Mandali = Dadoba Pandurang
Arya Samaj = Dayananda Saraswati
Ramakrishna Mission = Swami Vivekananda
Theosophical Society = Madame Blavatsky and Colonel Olcott
Satyashodhak Samaj = Jyotiba Phule
SNDP Yogam = Sree Narayana Guru
Self-Respect Movement = E.V. Ramasamy (Periyar)
Servants of India Society = G.K. Gokhale
Servants of the People Society = Lala Lajpat Rai
Deccan Education Society = Tilak, Agarkar and Chiplunkar
Muhammadan Anglo-Oriental College = Sayyid Ahmad Khan
Darul Uloom Deoband = Muhammad Qasim Nanotvi
Ahmadiyya movement = Mirza Ghulam Ahmad
Young Bengal = Henry Louis Vivian Derozio
Dharma Sabha = Radhakanta Deb
Arya Mahila Samaj = Pandita Ramabai
Seva Sadan = Behramji Malabari
Bahishkrit Hitakarini Sabha = B.R. Ambedkar
Independent Labour Party = B.R. Ambedkar
Harijan Sevak Sangh = M.K. Gandhi
Home Rule League (April 1916) = B.G. Tilak
Home Rule League (September 1916) = Annie Besant
East India Association = Dadabhai Naoroji
Indian Association = Surendranath Banerjea
Poona Sarvajanik Sabha = M.G. Ranade
Landholders’ Society = Dwarkanath Tagore
Anushilan Samiti = Pramathanath Mitra
Abhinav Bharat = V.D. Savarkar
India House (London) = Shyamji Krishna Varma
Hindustan Republican Association = Sachindranath Sanyal
Hindustan Socialist Republican Association = Bhagat Singh and Chandrashekhar Azad
Naujawan Bharat Sabha = Bhagat Singh
Swaraj Party = C.R. Das and Motilal Nehru
Forward Bloc = Subhas Chandra Bose
Congress Socialist Party = Acharya Narendra Dev and Jayaprakash Narayan
Khudai Khidmatgar = Khan Abdul Ghaffar Khan
Indian Independence League = Rash Behari Bose
Women’s Indian Association = Annie Besant and Margaret Cousins
Bharat Stree Mahamandal = Sarla Devi Chaudhurani
Madras Labour Union = B.P. Wadia
Majoor Mahajan Sangh = Anasuya Sarabhai
Bombay Mill Hands’ Association = N.M. Lokhande
Awadh Kisan Sabha = Baba Ramchandra
Justice Party = T.M. Nair and P. Theagaraya Chetty
Rashtriya Swayamsevak Sangh = K.B. Hedgewar
Nair Service Society = Mannathu Padmanabhan
Visva-Bharati = Rabindranath Tagore
Banaras Hindu University = Madan Mohan Malaviya
SNDT Women’s University = D.K. Karve
Indian Association for the Cultivation of Science = Mahendralal Sircar
Faraizi movement = Haji Shariatullah
Kuka (Namdhari) movement = Ram Singh
Communist Party of India (Tashkent) = M.N. Roy
Asiatic Society of Bengal = William Jones
`);
P('papers', 'H8', 'Newspaper / journal', 'Founder / editor', '“{L}” was started by:', 'Which paper was started by {R}?', `
Kesari = B.G. Tilak
Mahratta = B.G. Tilak
Al-Hilal = Abul Kalam Azad
Al-Balagh = Abul Kalam Azad
Comrade = Mohammad Ali Jauhar
Hamdard = Mohammad Ali Jauhar
Young India = M.K. Gandhi
Navajivan = M.K. Gandhi
Harijan = M.K. Gandhi
Indian Opinion = M.K. Gandhi
Mooknayak = B.R. Ambedkar
Bahishkrit Bharat = B.R. Ambedkar
Sambad Kaumudi = Ram Mohan Roy
Mirat-ul-Akhbar = Ram Mohan Roy
Bengalee = Surendranath Banerjea
Amrita Bazar Patrika = Sisir Kumar Ghosh and Motilal Ghosh
Hindoo Patriot = Harish Chandra Mukherjee
Som Prakash = Dwarkanath Vidyabhushan
The Hindu = G. Subramania Iyer
Swadesamitran = G. Subramania Iyer
The Tribune = Dyal Singh Majithia
Bande Mataram (Calcutta) = Aurobindo Ghosh
Yugantar = Barindra Kumar Ghosh
Sandhya = Brahmabandhab Upadhyay
Bombay Chronicle = Pherozeshah Mehta
The Leader = Madan Mohan Malaviya
National Herald = Jawaharlal Nehru
Independent = Motilal Nehru
New India = Annie Besant
Commonweal = Annie Besant
Udant Martand = Jugal Kishore Shukla
Hicky’s Bengal Gazette = James Augustus Hicky
Rast Goftar = Dadabhai Naoroji
Indian Sociologist = Shyamji Krishna Varma
Bande Mataram (Paris) = Bhikaiji Cama
Free Hindustan = Taraknath Das
Tahzib-ul-Akhlaq = Sayyid Ahmad Khan
Kudi Arasu = E.V. Ramasamy (Periyar)
Sudharak = G.G. Agarkar
Native Opinion = V.N. Mandlik
`);
P('acts-year', 'H7', 'Act / measure', 'Year', 'In which year was the {L} passed/introduced?', 'Which of these belongs to the year {R}?', `
Regulating Act = 1773
Pitt’s India Act = 1784
Permanent Settlement = 1793
Charter Act ending the Company’s trade monopoly = 1813
Licensing Regulations (press) = 1823
Abolition of sati = 1829
Charter Act creating the Governor-General of India = 1833
English Education Act = 1835
Religious Disabilities Act = 1850
Charter Act introducing open competition = 1853
Wood’s Despatch = 1854
Hindu Widows’ Remarriage Act = 1856
Government of India Act (Crown rule) = 1858
Indian Penal Code = 1860
Indian Councils Act (portfolio system) = 1861
Indian Forest Act (first) = 1865
Native Marriage Act = 1872
Royal Titles Act = 1876
Vernacular Press Act = 1878
Deccan Agriculturists’ Relief Act = 1879
First Factory Act = 1881
Ilbert Bill = 1883
Bengal Tenancy Act = 1885
Age of Consent Act = 1891
Indian Councils Act (indirect election) = 1892
Epidemic Diseases Act = 1897
Punjab Land Alienation Act = 1900
Indian Universities Act = 1904
Chotanagpur Tenancy Act = 1908
Morley-Minto Reforms = 1909
Indian Press Act = 1910
Rowlatt Act = 1919
Trade Union Act = 1926
Child Marriage Restraint (Sarda) Act = 1929
Government of India Act (provincial autonomy) = 1935
Indian Independence Act = 1947
`, { year: true });
P('commissions', 'H8', 'Commission / committee', 'Subject', 'The {L} dealt with:', 'Which body dealt with {R}?', `
Hunter Commission (1882) = Education
Raleigh Commission = Universities
Sadler Commission = Calcutta University
Hartog Committee = Growth of education
Aitchison Commission = Public services
Lee Commission = Superior civil services
Fraser Commission = Police reforms
Strachey Commission = Famine relief (Famine Codes)
Woodhead Commission = Bengal famine of 1943
Indigo Commission = Indigo cultivation
Hunter Committee (1919) = Jallianwala Bagh massacre
Simon Commission = Constitutional reforms
Butler Committee = Princely states and paramountcy
Whitley Commission = Labour
Royal Commission on Agriculture (Linlithgow) = Agriculture
Hilton Young Commission = Currency and a central bank
Herschell Committee = Closure of mints to silver
Acworth Committee = Railways
Skeen Committee = Indianisation of the army
Peel Commission = Army reorganisation after 1857
Irrigation Commission (Scott-Moncrieff) = Irrigation
Dar Commission = Linguistic provinces
Fazl Ali Commission = States reorganisation
Radhakrishnan Commission = University education
Mudaliar Commission = Secondary education
Kothari Commission = Education (10+2+3)
Sarkaria Commission = Centre-state relations
Shah Commission = Excesses of the Emergency
Mandal Commission = Backward classes
`);
P('rebels', 'H8', 'Movement / event', 'Leader', 'Who led the {L}?', '{R} is associated with:', `
Santhal Hul = Sidhu and Kanhu
Munda Ulgulan = Birsa Munda
Rampa rebellion (1922 to 1924) = Alluri Sitarama Raju
Tana Bhagat movement = Jatra Bhagat
Kol uprising = Buddho Bhagat
Khond uprising = Chakra Bisoi
Indigo revolt = Digambar and Bishnucharan Biswas
Pabna agrarian league = Ishan Chandra Roy
Ramosi rising (1879) = Vasudev Balwant Phadke
Bhil movement (Mangarh) = Govind Guru
Zeliangrong movement = Rani Gaidinliu
Bastar Bhumkal (1910) = Gunda Dhur
Warli revolt = Godavari Parulekar
Eka movement = Madari Pasi
Bijolia movement = Vijay Singh Pathik
Paika rebellion = Bakshi Jagabandhu
Panchalankurichi revolt = Kattabomman
Travancore revolt (1808 to 1809) = Velu Thampi Dalawa
Kittur revolt (1824) = Rani Chennamma
Khasi resistance = Tirot Sing
Wahabi movement = Sayyid Ahmad of Rae Bareli
Chittagong armoury raid = Surya Sen
Kakori train action = Ram Prasad Bismil
Assembly bomb case = Bhagat Singh and B.K. Dutt
Muzaffarpur bomb case = Khudiram Bose and Prafulla Chaki
Delhi conspiracy (1912) = Rash Behari Bose
Komagata Maru voyage = Gurdit Singh
Ballia parallel government = Chittu Pandey
Satara Prati Sarkar = Nana Patil
Vaikom satyagraha = T.K. Madhavan
Guruvayur satyagraha = K. Kelappan
Mahad satyagraha = B.R. Ambedkar
Bardoli satyagraha = Vallabhbhai Patel
`);
P('rev1857', 'H7', '1857 centre', 'Leader of the revolt', 'Who led the revolt of 1857 at {L}?', 'Where did {R} lead the revolt of 1857?', `
Delhi = Bakht Khan
Kanpur = Nana Saheb
Lucknow = Begum Hazrat Mahal
Jhansi = Rani Lakshmibai
Bareilly = Khan Bahadur Khan
Jagdishpur (Bihar) = Kunwar Singh
Faizabad = Maulvi Ahmadullah
Allahabad = Liyaqat Ali
Assam = Maniram Dewan
Rewari (Haryana) = Rao Tula Ram
Sambalpur = Surendra Sai
Kota = Jaidayal and Hardayal
`);
P('inc', 'H9', 'Congress session', 'President', 'Who presided over the {L} session of the INC?', '{R} presided over which INC session?', `
Bombay 1885 = W.C. Bonnerjee
Calcutta 1886 = Dadabhai Naoroji
Madras 1887 = Badruddin Tyabji
Allahabad 1888 = George Yule
Bombay 1889 = William Wedderburn
Calcutta 1890 = Pherozeshah Mehta
Poona 1895 = Surendranath Banerjea
Calcutta 1896 = Rahimtulla Sayani
Benares 1905 = G.K. Gokhale
Calcutta 1906 = Dadabhai Naoroji
Surat 1907 = Rash Behari Ghosh
Calcutta 1911 = Bishan Narayan Dar
Lucknow 1916 = Ambika Charan Mazumdar
Calcutta 1917 = Annie Besant
Amritsar 1919 = Motilal Nehru
Calcutta (special) 1920 = Lala Lajpat Rai
Nagpur 1920 = C. Vijayaraghavachariar
Gaya 1922 = C.R. Das
Delhi (special) 1923 = Abul Kalam Azad
Belgaum 1924 = M.K. Gandhi
Kanpur 1925 = Sarojini Naidu
Madras 1927 = M.A. Ansari
Calcutta 1928 = Motilal Nehru
Lahore 1929 = Jawaharlal Nehru
Karachi 1931 = Vallabhbhai Patel
Calcutta 1933 = Nellie Sengupta
Bombay 1934 = Rajendra Prasad
Lucknow 1936 = Jawaharlal Nehru
Haripura 1938 = Subhas Chandra Bose
Tripuri 1939 = Subhas Chandra Bose
Ramgarh 1940 = Abul Kalam Azad
Meerut 1946 = J.B. Kripalani
`);
P('battles-year', 'H4', 'Battle', 'Year', 'The {L} was fought in:', 'Which battle was fought in {R}?', `
Battle of the Hydaspes = -326
Battle of Takkolam = 949
Battle of Kayadara = 1178
First Battle of Tarain = 1191
Second Battle of Tarain = 1192
Battle of Chandawar = 1194
Naval battle of Diu = 1509
Battle of Khatauli = 1517
First Battle of Panipat = 1526
Battle of Khanwa = 1527
Battle of Chanderi = 1528
Battle of Ghaghra = 1529
Battle of Chausa = 1539
Battle of Kanauj (Bilgram) = 1540
Battle of Samel = 1544
Second Battle of Panipat = 1556
Battle of Talikota = 1565
Battle of Haldighati = 1576
Battle of Swally = 1612
Battle of Samugarh = 1658
Battle of Saraighat = 1671
Battle of Jajau = 1707
Battle of Shakar Kheda = 1724
Battle of Palkhed = 1728
Battle of Karnal = 1739
Battle of Colachel = 1741
Battle of Adyar (St Thome) = 1746
Battle of Plassey = 1757
Battle of Bedara = 1759
Battle of Wandiwash = 1760
Third Battle of Panipat = 1761
Battle of Buxar = 1764
Battle of Pollilur = 1780
Battle of Assaye = 1803
Battle of Koregaon = 1818
Battle of Sobraon = 1846
Battle of Chillianwala = 1849
`, { year: true });
P('battles-who', 'H4', 'Battle', 'Fought between', 'The {L} was fought between:', 'Which battle was fought between {R}?', `
Battle of the Hydaspes = Alexander and Porus
Battle of Takkolam = Rashtrakuta Krishna III and the Cholas
Second Battle of Tarain = Muhammad Ghori and Prithviraj III
Battle of Chandawar = Muhammad Ghori and Jayachandra
Battle of Khatauli = Rana Sanga and Ibrahim Lodi
First Battle of Panipat = Babur and Ibrahim Lodi
Battle of Khanwa = Babur and Rana Sanga
Battle of Chanderi = Babur and Medini Rai
Battle of Chausa = Sher Khan and Humayun
Battle of Samel = Sher Shah and Maldeo
Second Battle of Panipat = Akbar’s army (Bairam Khan) and Hemu
Battle of Talikota = Deccan Sultanates and Vijayanagara
Battle of Haldighati = Mughals (Man Singh) and Maharana Pratap
Battle of Samugarh = Aurangzeb and Dara Shikoh
Battle of Saraighat = Ahoms and Mughals
Battle of Karnal = Nadir Shah and Muhammad Shah
Battle of Palkhed = Baji Rao I and Nizam-ul-Mulk
Battle of Colachel = Travancore and the Dutch
Battle of Plassey = Robert Clive and Siraj-ud-Daula
Battle of Wandiwash = Eyre Coote and Comte de Lally
Third Battle of Panipat = Ahmad Shah Abdali and the Marathas
Battle of Buxar = EIC and the combined forces of Mir Qasim, Shuja-ud-Daula and Shah Alam II
Battle of Pollilur = Hyder Ali and the EIC
Battle of Assaye = Arthur Wellesley and the Sindhia-Bhonsle forces
Battle of Koregaon = EIC and Peshwa Baji Rao II
Battle of Sobraon = EIC and the Sikh army
`);
P('concepts', 'H1', 'Term (from your syllabus)', 'Meaning', 'What does “{L}” mean?', 'Which term means “{R}”?', `
Bharatvarsha = Ancient name for the Indian subcontinent (land of Bharata)
Sabha and Samiti = Vedic popular assemblies
Varnashrama = Order of four varnas and four stages of life
Vedanta = Philosophy based on the Upanishads
Purusharthas = Four aims of life: dharma, artha, kama, moksha
Rina = Ritual debts owed to gods, sages and ancestors
Samskaras = Life-cycle purificatory rites
Yajna = Vedic sacrifice
Ganarajya = Republican state ruled by an assembly (gana-sangha)
Janapada = Territory settled by a people; early kingdom
Doctrine of Karma = Actions determine one’s future births
Dandaniti = Science of governance and punishment
Saptanga = Seven limbs of the state (Kautilya)
Dharmavijaya = Conquest through righteousness (Ashoka)
Stupa = Hemispherical Buddhist relic mound
Chaitya = Buddhist prayer hall
Vihara = Buddhist monastery
Nagara = North Indian temple style with curvilinear shikhara
Dravida = South Indian temple style with pyramidal vimana
Vesara = Hybrid Deccan temple style
Bodhisattva = Being who delays nirvana to help others
Tirthankara = Jain “ford-maker” teacher
Alvars = Tamil Vaishnava saints
Nayanars = Tamil Shaiva saints
Shreni = Guild of artisans or merchants
Bhumi-chidra-vidhana-nyaya = Rule that the person who first clears land gets rights over it
Vishti = Forced labour
Stridhana = A woman’s own property, mainly gifts
Memorial stones = Hero-stones raised for warriors who died
Agrahara = Tax-free village granted to brahmanas
Khilafat = The Caliphate
Sulh-i-kul = Universal peace (Akbar)
Turkan-i-Chahalgani = Group of forty Turkish nobles
Watan = Hereditary homeland or hereditary rights
Baluta = Share of produce paid to village artisans (Maharashtra)
Taqavi = Agricultural loans given by the state
Iqta = Revenue assignment in lieu of salary (Sultanate)
Jizya = Tax on non-Muslims
Zakat = Religious tax on the wealth of Muslims
Madad-i-maash = Revenue-free grant to scholars and religious persons
Amaram = Land assigned to nayakas for military service (Vijayanagara)
Jangama = Wandering Lingayat teacher
Madrasa = Institution of higher Islamic learning
Maktab = Primary school
Chauth = One-fourth of land revenue claimed by the Marathas
Sardeshmukhi = Additional one-tenth claimed by the Marathas as hereditary head
Sarai = Rest-house for travellers
Polygars = Military chiefs (palaiyakkarars) of the south
Jagir = Revenue assignment to a mansabdar
Shariat = Islamic law
Dastur = Revenue circle with fixed cash rates (Mughal)
Mansab = Rank (zat and sawar) in Mughal service
Deshmukh = Hereditary head of a pargana in the Deccan
Nadu = Group of villages (Chola)
Ur = General village assembly (Chola)
Ulema = Muslim theologians and scholars
Firman = Royal order of the emperor
Ain-i-Dahsala = Ten-year revenue system of Todar Mal
Pargana = Sub-division of a sarkar
Shahna-i-Mandi = Superintendent of markets
Mahalwari = Village-based revenue settlement
Hind Swaraj = Gandhi’s 1909 critique of modern civilisation
Mercantilism = Building national wealth by trade surplus and bullion
Economic Nationalism = Nationalist critique of the colonial economy
Indian Renaissance = 19th-century cultural revival and reform
Economic Drain = Unrequited transfer of wealth from India to Britain
Colonialism = Domination of one society by another for political and economic gain
Paramountcy = British supremacy over princely states
Dyarchy = Dual government of transferred and reserved subjects
Federalism = Division of powers between the centre and units
Utilitarianism = Greatest happiness of the greatest number (Bentham)
Filtration Theory = Educating the upper classes so knowledge trickles down
Forward Policy = Aggressive expansion on the north-west frontier
Doctrine of Lapse = Annexation of a state whose ruler died without a natural heir
Satyagraha = Non-violent resistance rooted in truth
Swadeshi = Use of goods made in one’s own country
Revivalism = Return to a glorified past
Communalism = Politics based on religious community
Orientalism = Western construction of the East (Said); study of Eastern cultures
Oriental Despotism = Theory of absolute Asian rulers without private property in land
De-industrialisation = Decline of traditional handicraft industries
Subsidiary Alliance = Wellesley’s system of stationing British troops in Indian states
Evangelicalism = Christian missionary zeal for conversion and moral reform
Bhoodan = Land-gift movement of Vinoba Bhave (1951)
Panchsheel = Five principles of peaceful co-existence (1954)
Mixed Economy = Coexistence of public and private sectors
Hindu Code Bill = Reform of Hindu personal law led by Ambedkar
Plagiarism = Using another’s work without acknowledgement
`);
P('historians', 'H10', 'Historian / thinker', 'Work', 'Which work was written by {L}?', '“{R}” was written by:', `
Herodotus = Histories (Greco-Persian Wars)
Thucydides = History of the Peloponnesian War
Livy = Ab Urbe Condita
Tacitus = Annals
Suetonius = Lives of the Twelve Caesars
Plutarch = Parallel Lives
Sima Qian = Shiji (Records of the Grand Historian)
Eusebius = Ecclesiastical History
St Augustine = City of God
Gregory of Tours = History of the Franks
Bede = Ecclesiastical History of the English People
Ibn Khaldun = Muqaddimah
Al-Tabari = History of the Prophets and Kings
Machiavelli = The Prince
Guicciardini = History of Italy
Jean Bodin = Methodus (Method for the Easy Comprehension of History)
Mabillon = De re diplomatica
Vico = The New Science
Voltaire = The Age of Louis XIV
Montesquieu = The Spirit of the Laws
Edward Gibbon = The Decline and Fall of the Roman Empire
David Hume = History of England
Herder = Ideas for the Philosophy of History of Humanity
Hegel = Lectures on the Philosophy of History
Leopold von Ranke = History of the Latin and Teutonic Peoples
H.T. Buckle = History of Civilization in England
Auguste Comte = Course of Positive Philosophy
Karl Marx = Das Kapital
Oswald Spengler = The Decline of the West
Arnold Toynbee = A Study of History
R.G. Collingwood = The Idea of History
Benedetto Croce = History as the Story of Liberty
E.H. Carr = What is History?
Marc Bloch = Feudal Society
Fernand Braudel = The Mediterranean and the Mediterranean World
Le Roy Ladurie = Montaillou
E.P. Thompson = The Making of the English Working Class
Eric Hobsbawm = The Age of Revolution
Hayden White = Metahistory
Jean-François Lyotard = The Postmodern Condition
Michel Foucault = Discipline and Punish
Edward Said = Orientalism
Keith Jenkins = Re-thinking History
Richard Evans = In Defence of History
Carlo Ginzburg = The Cheese and the Worms
Natalie Zemon Davis = The Return of Martin Guerre
G.M. Trevelyan = English Social History
J.B. Bury = The Idea of Progress
Thomas Carlyle = The French Revolution
Theodor Mommsen = History of Rome
`);
P('ind-historians', 'H10', 'Historian', 'Work', 'Which book was written by {L}?', '“{R}” was written by:', `
James Mill = The History of British India
V.A. Smith = The Early History of India
James Tod = Annals and Antiquities of Rajasthan
Grant Duff = A History of the Mahrattas
Elliot and Dowson = The History of India as Told by its Own Historians
K.P. Jayaswal = Hindu Polity
H.C. Raychaudhuri = Political History of Ancient India
K.A. Nilakanta Sastri = The Colas
Jadunath Sarkar = Fall of the Mughal Empire
G.S. Sardesai = New History of the Marathas
D.D. Kosambi = An Introduction to the Study of Indian History
R.S. Sharma = Indian Feudalism
Romila Thapar = Asoka and the Decline of the Mauryas
Irfan Habib = The Agrarian System of Mughal India
Satish Chandra = Parties and Politics at the Mughal Court
M. Athar Ali = The Mughal Nobility under Aurangzeb
Muzaffar Alam = The Crisis of Empire in Mughal North India
C.A. Bayly = Rulers, Townsmen and Bazaars
Burton Stein = Peasant State and Society in Medieval South India
B.D. Chattopadhyaya = The Making of Early Medieval India
Ranajit Guha = Elementary Aspects of Peasant Insurgency in Colonial India
Anil Seal = The Emergence of Indian Nationalism
Bipan Chandra = The Rise and Growth of Economic Nationalism in India
Sumit Sarkar = Modern India 1885 to 1947
A.R. Desai = Social Background of Indian Nationalism
R.P. Dutt = India Today
Dadabhai Naoroji = Poverty and Un-British Rule in India
R.C. Dutt = The Economic History of India
Tara Chand = History of the Freedom Movement in India
Eric Stokes = The Peasant Armed
Rudrangshu Mukherjee = Awadh in Revolt
V.D. Savarkar = The Indian War of Independence of 1857
S.N. Sen = Eighteen Fifty-Seven
Upinder Singh = A History of Ancient and Early Medieval India
Uma Chakravarti = Gendering Caste
Madhav Gadgil and Ramachandra Guha = This Fissured Land
Urvashi Butalia = The Other Side of Silence
Partha Chatterjee = Nationalist Thought and the Colonial World
Shahid Amin = Event, Metaphor, Memory
Dipesh Chakrabarty = Provincializing Europe
K.M. Ashraf = Life and Conditions of the People of Hindustan
W.H. Moreland = India at the Death of Akbar
Shireen Moosvi = The Economy of the Mughal Empire c. 1595
R. Champakalakshmi = Trade, Ideology and Urbanization
`);
P('p1-abbr', 'P8', 'Abbreviation', 'Full form', 'What is the full form of {L}?', '“{R}” is abbreviated as:', `
URL = Uniform Resource Locator
HTTP = HyperText Transfer Protocol
HTTPS = HyperText Transfer Protocol Secure
HTML = HyperText Markup Language
TCP = Transmission Control Protocol
DNS = Domain Name System
ISP = Internet Service Provider
LAN = Local Area Network
MAN = Metropolitan Area Network
WAN = Wide Area Network
VoIP = Voice over Internet Protocol
SMTP = Simple Mail Transfer Protocol
POP = Post Office Protocol
IMAP = Internet Message Access Protocol
FTP = File Transfer Protocol
PDF = Portable Document Format
GIF = Graphics Interchange Format
JPEG = Joint Photographic Experts Group
RAM = Random Access Memory
ROM = Read Only Memory
CPU = Central Processing Unit
ALU = Arithmetic Logic Unit
USB = Universal Serial Bus
OCR = Optical Character Recognition
IoT = Internet of Things
GUI = Graphical User Interface
BIOS = Basic Input Output System
SSL = Secure Sockets Layer
ASCII = American Standard Code for Information Interchange
MOOC = Massive Open Online Course
SWAYAM = Study Webs of Active-Learning for Young Aspiring Minds
NPTEL = National Programme on Technology Enhanced Learning
INFLIBNET = Information and Library Network
NDLI = National Digital Library of India
NAAC = National Assessment and Accreditation Council
NIRF = National Institutional Ranking Framework
AICTE = All India Council for Technical Education
NCTE = National Council for Teacher Education
NTA = National Testing Agency
CBCS = Choice Based Credit System
ABC = Academic Bank of Credits
RUSA = Rashtriya Uchchatar Shiksha Abhiyan
HECI = Higher Education Commission of India
GER = Gross Enrolment Ratio
CABE = Central Advisory Board of Education
DOI = Digital Object Identifier
ISSN = International Standard Serial Number
ISBN = International Standard Book Number
IPR = Intellectual Property Rights
UNFCCC = United Nations Framework Convention on Climate Change
IPCC = Intergovernmental Panel on Climate Change
NDMA = National Disaster Management Authority
NGT = National Green Tribunal
AQI = Air Quality Index
BOD = Biochemical Oxygen Demand
COD = Chemical Oxygen Demand
CFC = Chlorofluorocarbon
UNEP = United Nations Environment Programme
ISA = International Solar Alliance
`);
P('p1-env-year', 'P9', 'Convention / law / event', 'Year', 'In which year was the {L} adopted/held?', 'Which of these belongs to {R}?', `
Ramsar Convention = 1971
Stockholm Conference = 1972
Wildlife Protection Act = 1972
CITES = 1973
Water (Prevention and Control of Pollution) Act = 1974
Forest Conservation Act = 1980
Air (Prevention and Control of Pollution) Act = 1981
Bhopal gas tragedy = 1984
Vienna Convention for the Protection of the Ozone Layer = 1985
Environment Protection Act = 1986
Chernobyl disaster = 1986
Montreal Protocol = 1987
Brundtland Report = 1987
Basel Convention = 1989
Rio Earth Summit = 1992
Kyoto Protocol = 1997
Millennium Development Goals = 2000
Cartagena Protocol = 2000
Stockholm Convention on POPs = 2001
Biological Diversity Act = 2002
Disaster Management Act = 2005
Copenhagen Summit (COP15) = 2009
Nagoya Protocol = 2010
National Green Tribunal Act = 2010
Minamata Convention = 2013
Paris Agreement = 2015
Sendai Framework = 2015
Sustainable Development Goals = 2015
Kigali Amendment = 2016
`, { year: true });
P('p1-env-subject', 'P9', 'Convention', 'Subject', 'The {L} deals with:', 'Which agreement deals with {R}?', `
Ramsar Convention = Wetlands
CITES = Trade in endangered species
Montreal Protocol = Ozone-depleting substances
Kigali Amendment = Hydrofluorocarbons (HFCs)
Basel Convention = Hazardous waste movement
Rotterdam Convention = Prior informed consent for hazardous chemicals
Stockholm Convention = Persistent organic pollutants
Cartagena Protocol = Biosafety (living modified organisms)
Nagoya Protocol = Access and benefit sharing of genetic resources
Minamata Convention = Mercury
Kyoto Protocol = Binding emission targets for developed countries
Paris Agreement = Nationally determined contributions on climate
Sendai Framework = Disaster risk reduction
Bonn Convention = Migratory species
UNCCD = Desertification
`);
P('p1-he-year', 'P10', 'Body / policy', 'Year', 'In which year was the {L} established/adopted?', 'Which of these belongs to {R}?', `
Universities of Calcutta, Bombay and Madras = 1857
Indian Universities Act = 1904
Sadler (Calcutta University) Commission = 1917
University Education (Radhakrishnan) Commission = 1948
UGC inaugurated = 1953
UGC made statutory = 1956
Secondary Education (Mudaliar) Commission = 1952
Kothari Commission set up = 1964
First National Policy on Education = 1968
IGNOU = 1985
Second National Policy on Education = 1986
AICTE made statutory = 1987
Programme of Action = 1992
NAAC = 1994
National Knowledge Commission = 2005
Yash Pal Committee report = 2009
RUSA = 2013
NIRF = 2015
SWAYAM launched = 2017
National Testing Agency = 2017
National Education Policy = 2020
`, { year: true });
P('p1-theory', 'P4', 'Model / theory', 'Proponent', 'Who proposed the {L}?', 'Which idea is associated with {R}?', `
SMCR model of communication = David Berlo
Mathematical model of communication = Shannon and Weaver
Lasswell’s formula = Harold Lasswell
Circular model of communication = Osgood and Schramm
Helical model of communication = Frank Dance
Linear model of persuasive speech = Aristotle
Two-step flow theory = Paul Lazarsfeld
Agenda-setting theory = McCombs and Shaw
Cultivation theory = George Gerbner
Spiral of silence = Elisabeth Noelle-Neumann
“The medium is the message” = Marshall McLuhan
Uses and gratifications theory = Katz, Blumler and Gurevitch
High-context and low-context cultures = Edward T. Hall
`);
P('p1-learning', 'P1', 'Idea / method', 'Proponent', 'Who is associated with the {L}?', 'Which idea is associated with {R}?', `
Memory level of teaching = Herbart
Understanding level of teaching = Morrison
Reflective level of teaching = Hunt
Andragogy = Malcolm Knowles
Taxonomy of educational objectives = Benjamin Bloom
Mastery learning = Benjamin Bloom
Multiple intelligences = Howard Gardner
Zone of proximal development = Lev Vygotsky
Stages of cognitive development = Jean Piaget
Operant conditioning = B.F. Skinner
Programmed instruction = B.F. Skinner
Classical conditioning = Ivan Pavlov
Hierarchy of needs = Abraham Maslow
Project method = W.H. Kilpatrick
Action research in education = Stephen Corey
Discovery learning = Jerome Bruner
Advance organisers = David Ausubel
Experiential learning cycle = David Kolb
Social learning theory = Albert Bandura
Trial-and-error learning = E.L. Thorndike
Insight learning = Wolfgang Köhler
Micro-teaching = Dwight Allen
Dalton Plan = Helen Parkhurst
Heuristic method = H.E. Armstrong
Kindergarten = Friedrich Froebel
Montessori method = Maria Montessori
Brainstorming = Alex Osborn
Emotional intelligence (popularised) = Daniel Goleman
`);
P('p1-teach-terms', 'P1', 'Term', 'Meaning', 'In teaching, “{L}” means:', 'Which term means “{R}”?', `
Formative evaluation = Assessment during instruction to improve learning
Summative evaluation = Assessment at the end of a course to grade achievement
Diagnostic evaluation = Assessment to find specific learning difficulties
Placement evaluation = Assessment to decide entry level or grouping
Norm-referenced test = Compares a learner with other learners
Criterion-referenced test = Measures a learner against a fixed standard
Validity = A test measures what it intends to measure
Reliability = A test gives consistent results
Objectivity = Scoring is free from the examiner’s bias
Flipped classroom = Content is studied at home and class time is used for activities
Blended learning = Mix of face-to-face and online learning
Scaffolding = Temporary support withdrawn as the learner becomes able
Heutagogy = Self-determined learning
Pedagogy = Art and science of teaching children
Rubric = Scoring guide with criteria and levels
Portfolio assessment = Evaluation based on a collection of a learner’s work
Team teaching = Two or more teachers jointly plan and teach a group
Peer teaching = Learners teach one another
Choice Based Credit System = Students choose courses and earn credits
Continuous and comprehensive evaluation = Regular assessment of scholastic and co-scholastic areas
`);
P('p1-res-terms', 'P2', 'Research term', 'Meaning', 'In research, “{L}” refers to:', 'Which research term means “{R}”?', `
Action research = Practitioner research to solve an immediate problem
Ex post facto research = Studying causes after the effect has occurred
Ethnography = Study of a culture through immersion and observation
Case study = In-depth study of a single unit
Longitudinal study = Studies the same subjects over a long period
Cross-sectional study = Studies different groups at one point in time
Pilot study = Small trial run before the main study
Null hypothesis = Statement of no relationship or difference
Directional hypothesis = Predicts the direction of a relationship
Type I error = Rejecting a true null hypothesis
Type II error = Accepting a false null hypothesis
Triangulation = Using multiple methods or sources to cross-check findings
Simple random sampling = Every unit has an equal chance of selection
Stratified sampling = Population divided into subgroups, then sampled
Systematic sampling = Every k-th unit is selected
Cluster sampling = Whole groups are selected at random
Purposive sampling = Units chosen deliberately by judgement
Snowball sampling = Respondents refer further respondents
Quota sampling = Fixed numbers chosen from each category without randomness
Convenience sampling = Units chosen because they are easy to reach
Likert scale = Agree-disagree rating scale for attitudes
Nominal scale = Categories without order
Ordinal scale = Categories with rank order
Interval scale = Equal intervals without a true zero
Ratio scale = Equal intervals with a true zero
Abstract = Brief summary of a research work
Annotated bibliography = List of sources with short descriptions
Impact factor = Average citations per article of a journal
h-index = Measure combining a researcher’s productivity and citations
Peer review = Evaluation of research by experts in the field
Informed consent = Participants agree after understanding the study
Delphi technique = Consensus from experts through repeated rounds
Grounded theory = Building theory from data
Phenomenology = Study of lived experience
Hermeneutics = Theory and method of interpretation of texts
Content analysis = Systematic analysis of communication content
Focus group = Guided discussion with a small group
Meta-analysis = Statistical combination of results of many studies
Sociometry = Measuring social relationships within a group
`);
P('p1-logic', 'P6', 'Term (Indian logic)', 'Meaning', 'In Indian logic, “{L}” means:', 'Which term means “{R}”?', `
Pratyaksha = Perception
Anumana = Inference
Upamana = Comparison
Shabda = Verbal testimony
Arthapatti = Postulation (presumption)
Anupalabdhi = Non-apprehension
Paksha = Subject (minor term)
Sadhya = What is to be proved (major term)
Hetu = Reason (middle term)
Vyapti = Invariable concomitance
Pratijna = Statement of the thesis
Udaharana = Example with the universal rule
Upanaya = Application to the case
Nigamana = Conclusion
Savyabhichara = Irregular (inconclusive) reason
Viruddha = Contradictory reason
Satpratipaksha = Counter-balanced reason
Asiddha = Unproved reason
Badhita = Reason contradicted by other evidence
`);
})(window.JRF);


(function (J) {
var P = J.P;
P('med-admin', 'H5', 'Term', 'Meaning', 'What was meant by “{L}” in medieval India?', 'Which term meant “{R}”?', `
Iqta = Revenue assignment given in place of salary (Sultanate)
Muqti = Holder of an iqta; provincial governor (Sultanate)
Khalisa = Crown land whose revenue went straight to the treasury
Kharaj = Land tax
Jizya = Tax on non-Muslims
Khams = One-fifth share of war booty for the state
Zakat = Religious tax (alms) paid by Muslims
Diwan-i-Wizarat = Finance department of the Sultanate
Diwan-i-Arz = Military department
Diwan-i-Insha = Department of royal correspondence
Diwan-i-Mustakhraj = Department to recover arrears of revenue
Diwan-i-Amir-Kohi = Department of agriculture
Diwan-i-Khairat = Department of charity
Diwan-i-Bandagan = Department of slaves
Diwan-i-Istihqaq = Department of pensions
Barid = Intelligence officer and news reporter
Muhtasib = Censor of public morals
Shahna-i-Mandi = Superintendent of the market
Ariz-i-Mumalik = Head of the military department (Sultanate)
Sadr-us-Sudur = Head of religious affairs and grants
Qazi-ul-Quzat = Chief judge
Kotwal = Head of town police
Shiqdar = Officer in charge of a shiq or pargana
Amil = Revenue collector
Qanungo = Keeper of revenue records at pargana level
Patwari = Village accountant
Muqaddam = Village headman
Chaudhuri = Hereditary headman of a pargana
Mansab = Rank in the Mughal service
Zat = Personal rank and salary of a mansabdar
Sawar = Number of cavalrymen a mansabdar had to maintain
Du-aspa sih-aspa = Rank in which troopers kept two or three horses each
Jagir = Assignment of land revenue in place of salary (Mughal)
Watan jagir = Hereditary jagir in a chief’s homeland
Madad-i-maash = Revenue-free grant to learned and pious persons
Zabt = System of measuring land and fixing cash rates
Dahsala = Ten-year average of produce and prices
Batai = Crop-sharing between peasant and state
Kankut = Estimating the crop standing in the field
Nasaq = Assessment based on past revenue records
Polaj = Land cultivated every year
Parauti = Land left fallow for a year or two
Chachar = Land left fallow for three or four years
Banjar = Land uncultivated for five years or more
Taqavi = Agricultural loan given by the state
Hundi = Bill of exchange
Sarraf = Money-changer and banker
Dam = Mughal copper coin
Mohur = Mughal gold coin
Tanka = Silver coin of the Delhi Sultanate
Jital = Copper coin of the Delhi Sultanate
Dagh = Branding of horses
Huliya = Descriptive roll of a soldier
Patta = Title deed given to the peasant
Qabuliyat = Deed of agreement signed by the peasant
Faujdar = Military commander of a sarkar
Amalguzar = Revenue collector of a sarkar
Waqia-navis = News writer
Mir Bakhshi = Head of the Mughal military department and paymaster
Mir Saman = Officer in charge of the royal household and karkhanas
Diwan-i-Kul = Chief finance minister of the Mughals
Karkhana = Royal workshop
Peshkash = Tribute paid by subordinate chiefs
Mahzar = Declaration of 1579 making Akbar the arbiter in religious disputes
Amara-nayaka = Military commander given territory to govern (Vijayanagara)
Ayagar = System of hereditary village servants (Vijayanagara)
Chauth = One-fourth of revenue claimed by the Marathas
Sardeshmukhi = Additional one-tenth claimed by the Marathas
Saranjam = Maratha revenue assignment for military service
Deshmukh = Hereditary revenue official of a pargana (Deccan)
`, { st: '“{L}” meant: {R}.' });
P('med-reform', 'H5', 'Measure', 'Introduced by', 'Who introduced “{L}”?', 'Which measure was introduced by {R}?', `
Turkan-i-Chahalgani (the Forty) = Iltutmish
Silver tanka and copper jital = Iltutmish
Sijda and paibos = Balban
Diwan-i-Arz = Balban
Market control and price regulation = Alauddin Khalji
Dagh and huliya = Alauddin Khalji
Diwan-i-Mustakhraj = Alauddin Khalji
Token currency = Muhammad bin Tughlaq
Diwan-i-Amir-Kohi = Muhammad bin Tughlaq
Transfer of capital to Daulatabad = Muhammad bin Tughlaq
Diwan-i-Khairat = Firoz Shah Tughlaq
Diwan-i-Bandagan = Firoz Shah Tughlaq
Patta and qabuliyat = Sher Shah Suri
Silver rupiya = Sher Shah Suri
Dahsala system = Akbar
Mansabdari system = Akbar
Mahzar = Akbar
Abolition of jizya (1564) = Akbar
Du-aspa sih-aspa rank = Jahangir
Chain of justice = Jahangir
Month-scale (mahana) jagirs = Shah Jahan
Reimposition of jizya (1679) = Aurangzeb
Ashta Pradhan = Shivaji
Revenue settlement in Ahmadnagar = Malik Ambar
Zabt extended to the Deccan = Murshid Quli Khan
`, { st: '{L} was introduced by {R}.' });
P('factories', 'H5', 'Settlement', 'European company', '“{L}” was a settlement of the:', 'Which of these was a settlement of the {R}?', `
Goa = Portuguese
Daman = Portuguese
Diu = Portuguese
Bassein = Portuguese
Pulicat = Dutch
Chinsura = Dutch
Nagapattinam (from 1658) = Dutch
Sadras = Dutch
Bimlipatnam = Dutch
Tranquebar = Danes
Serampore = Danes
Pondicherry = French
Chandernagore = French
Mahe = French
Karaikal = French
Yanam = French
Fort St George (Madras) = English
Fort William (Calcutta) = English
Bombay (from 1668) = English
Fort St David = English
Banki Bazar = Ostend Company
`, { st: '{L} was a settlement of the {R}.' });
P('anc-terms', 'H2', 'Term', 'Meaning', 'In ancient Indian administration, “{L}” was:', 'Which term means “{R}”?', `
Samaharta = Chief collector of revenue (Arthashastra)
Sannidhata = Treasurer and keeper of stores (Arthashastra)
Sitadhyaksha = Superintendent of crown agriculture
Panyadhyaksha = Superintendent of trade
Sulkadhyaksha = Superintendent of customs and tolls
Pautavadhyaksha = Superintendent of weights and measures
Lakshanadhyaksha = Superintendent of the mint
Akaradhyaksha = Superintendent of mines
Navadhyaksha = Superintendent of ships
Ganikadhyaksha = Superintendent of courtesans
Nagaraka = Officer in charge of a city
Rajuka = Rural officer with judicial and land-measurement duties (Ashoka)
Pradeshika = District officer in Ashoka’s edicts
Yukta = Junior officer keeping accounts
Dhamma-mahamatta = Officer appointed by Ashoka to spread dhamma
Bhaga = King’s share of the produce
Bali = Tax or tribute
Pindakara = Tax assessed on a village as a whole
Hiranya = Tax paid in cash
Uparika = Governor of a bhukti (Gupta)
Bhukti = Province (Gupta)
Vishaya = District (Gupta)
Vishayapati = Head of a district (Gupta)
Kumaramatya = High-ranking Gupta officer
Sandhivigrahika = Minister for peace and war
Mahadandanayaka = High military and judicial officer
Nagarashreshthi = Chief of a town’s merchants
Sarthavaha = Leader of a merchant caravan
Kulika = Head of artisans
Prathamakayastha = Chief scribe
Vendar = Crowned kings of the Sangam age
Velir = Chiefs of the Sangam age
`, { st: '“{L}” meant: {R}.' });
P('early-terms', 'H3', 'Term', 'Meaning', 'In early medieval India, “{L}” meant:', 'Which term means “{R}”?', `
Brahmadeya = Tax-free land granted to brahmanas
Devadana = Land granted to temples
Ur = Assembly of a non-brahmana village (Chola)
Sabha = Assembly of a brahmadeya village (Chola)
Nagaram = Assembly of merchants in a town (Chola)
Nadu = Locality made up of a group of villages
Valanadu = Group of nadus
Mandalam = Province (Chola)
Variyam = Executive committee of a sabha
Kudavolai = Pot-ticket method of choosing committee members
Vellanvagai = Village of non-brahmana peasant proprietors
Eripatti = Land whose revenue maintained a village tank
Taniyur = Large brahmadeya village separate from the nadu
Manigramam = Merchant guild of south India
Ainnurruvar = Merchant guild “The Five Hundred” of Aihole
Nanadesi = Guild of merchants from many lands
Ghatika = Centre of learning attached to a temple (Pallava)
Samanta = Subordinate chief or feudatory
Mahasamanta = Great feudatory
Tevaram = Hymns of the Nayanars
Nalayira Divya Prabandham = Hymns of the Alvars
Periya Puranam = Lives of the 63 Nayanars by Sekkilar
Mahattara = Village elder
Pattakila = Village headman
Rajaguru = Royal preceptor
Mandapika = Small market centre
Hatta = Village market
`, { st: '“{L}” meant: {R}.' });
P('edicts', 'H2', 'Ashokan edict', 'Content', 'What is the main content of {L}?', 'Which Ashokan edict deals with: {R}?', `
Major Rock Edict I = Ban on animal sacrifice and festive gatherings
Major Rock Edict II = Medical care for people and animals; names Cholas, Pandyas, Satiyaputras and Keralaputras
Major Rock Edict III = Officials to tour every five years to teach dhamma
Major Rock Edict IV = Sound of dhamma replaces the sound of war drums
Major Rock Edict V = Appointment of dhamma-mahamattas
Major Rock Edict VI = King ready to hear public business at any time
Major Rock Edict VII = All sects may live everywhere in peace
Major Rock Edict VIII = Dhamma tours replace pleasure tours
Major Rock Edict IX = Criticises useless ceremonies; praises dhamma ceremonies
Major Rock Edict X = True glory comes only through dhamma
Major Rock Edict XI = Explains dhamma as the best gift
Major Rock Edict XII = Restraint in speech and respect for other sects
Major Rock Edict XIII = Kalinga war, remorse and conquest by dhamma; names Greek kings
Rummindei pillar = Lumbini exempted from bali; bhaga reduced to one-eighth
Bhabru (Bairat) edict = Ashoka’s faith in the Buddha, Dhamma and Sangha
Maski edict = Uses the personal name “Asoka”
Queen’s edict (Allahabad) = Donations of queen Karuvaki
Kandahar bilingual edict = Written in Greek and Aramaic
Pillar Edict VII = Summary of Ashoka’s work for dhamma
Schism edict = Warns monks and nuns against splitting the Sangha
Separate Kalinga edicts (Dhauli, Jaugada) = “All men are my children”
`, { st: '{L}: {R}.' });
P('councils', 'H1', 'Council', 'Presided over by', 'Who presided over the {L}?', 'Which council was presided over by {R}?', `
First Buddhist Council (Rajagriha) = Mahakassapa
Second Buddhist Council (Vaishali) = Sabakami
Third Buddhist Council (Pataliputra) = Moggaliputta Tissa
Fourth Buddhist Council (Kashmir) = Vasumitra
First Jain Council (Pataliputra) = Sthulabhadra
Second Jain Council (Vallabhi) = Devardhi Kshamashramana
`, { st: 'The {L} was presided over by {R}.' });
P('council-kings', 'H1', 'Buddhist council', 'Royal patron', 'Under which king was the {L} held?', 'Which council was held under {R}?', `
First Buddhist Council (Rajagriha) = Ajatashatru
Second Buddhist Council (Vaishali) = Kalashoka
Third Buddhist Council (Pataliputra) = Ashoka
Fourth Buddhist Council (Kashmir) = Kanishka
`, { st: 'The {L} was held under {R}.' });
P('tirthankara', 'H1', 'Tirthankara', 'Symbol (lanchhana)', 'What is the symbol of {L}?', 'Which Tirthankara has the symbol: {R}?', `
Rishabhanatha = Bull
Ajitanatha = Elephant
Neminatha = Conch
Parshvanatha = Snake
Mahavira = Lion
`, { st: 'The symbol of {L} is the {R}.' });
P('darshana', 'H1', 'School of philosophy', 'Traditional founder', 'Who is the traditional founder of the {L} school?', 'Which school is traditionally ascribed to {R}?', `
Nyaya = Gautama (Akshapada)
Vaisheshika = Kanada
Samkhya = Kapila
Yoga = Patanjali
Purva Mimamsa = Jaimini
Uttara Mimamsa (Vedanta) = Badarayana
Charvaka (Lokayata) = Brihaspati
`, { st: 'The {L} school is ascribed to {R}.' });
P('tinai', 'H2', 'Tinai (Sangam landscape)', 'Type of land', 'In Sangam poetry, the {L} tinai refers to:', 'Which tinai stands for: {R}?', `
Kurinji = Hills
Mullai = Pastoral forest
Marutam = Agricultural plains
Neytal = Seacoast
Palai = Dry, parched land
`, { st: 'The {L} tinai stands for {R}.' });
P('temple-dyn', 'H3', 'Temple / monument', 'Dynasty', 'The {L} was built under which dynasty?', 'Which of these was built under the {R}?', `
Kailasanatha temple (Kanchipuram) = Pallavas
Vaikuntha Perumal temple (Kanchipuram) = Pallavas
Varaha cave (Mahabalipuram) = Pallavas
Airavatesvara temple (Darasuram) = Cholas
Koranganatha temple (Srinivasanallur) = Cholas
Lad Khan temple (Aihole) = Chalukyas of Badami
Durga temple (Aihole) = Chalukyas of Badami
Papanatha temple (Pattadakal) = Chalukyas of Badami
Badami cave temples = Chalukyas of Badami
Mahadeva temple (Itagi) = Chalukyas of Kalyani
Kasivisvesvara temple (Lakkundi) = Chalukyas of Kalyani
Hoysaleswara temple (Halebidu) = Hoysalas
Keshava temple (Somanathapura) = Hoysalas
Ramappa temple (Palampet) = Kakatiyas
Thousand Pillar temple (Hanamkonda) = Kakatiyas
Dashavatara temple (Deogarh) = Guptas
Bhitargaon brick temple = Guptas
Teli ka Mandir (Gwalior) = Gurjara-Pratiharas
Sas-Bahu temples (Gwalior) = Kachchhapaghatas
Martand Sun temple = Karkotas
Chausath Yogini temple (Bheraghat) = Kalachuris
Vishvanatha temple (Khajuraho) = Chandelas
Jain caves of Ellora = Rashtrakutas
Rani ki Vav (Patan) = Chaulukyas
Vimala Vasahi (Mount Abu) = Chaulukyas
Undavalli caves = Vishnukundinas
Lingaraja temple (Bhubaneswar) = Somavamshis
Mukteshvara temple (Bhubaneswar) = Somavamshis
`, { st: 'The {L} was built under the {R}.' });
P('treaties-year', 'H7', 'Treaty', 'Year', 'In which year was the {L} signed?', 'Which treaty was signed in {R}?', `
Treaty of Purandar (Shivaji-Jai Singh) = 1665
Treaty of Aix-la-Chapelle = 1748
Treaty of Pondicherry (Godeheu) = 1754
Treaty of Paris = 1763
Treaty of Allahabad = 1765
Treaty of Madras = 1769
Treaty of Surat = 1775
Treaty of Purandar (Marathas-English) = 1776
Convention of Wadgaon = 1779
Treaty of Salbai = 1782
Treaty of Mangalore = 1784
Treaty of Seringapatam = 1792
Treaty of Bassein = 1802
Treaty of Deogaon = 1803
Treaty of Surji-Anjangaon = 1803
Treaty of Rajpurghat = 1805
Treaty of Amritsar = 1809
Treaty of Sugauli = 1816
Treaty of Mandsaur = 1818
Treaty of Yandabo = 1826
Treaty of Lahore = 1846
Treaty of Bhyrowal = 1846
Treaty of Gandamak = 1879
`, { year: true, st: 'The {L} was signed in {R}.' });
P('treaty-war', 'H7', 'Treaty', 'War or conflict it ended', 'The {L} ended which conflict?', 'Which treaty ended the {R}?', `
Treaty of Aix-la-Chapelle = First Carnatic War
Treaty of Pondicherry (1754) = Second Carnatic War
Treaty of Paris (1763) = Third Carnatic War
Treaty of Allahabad = Buxar campaign
Treaty of Madras = First Anglo-Mysore War
Treaty of Mangalore = Second Anglo-Mysore War
Treaty of Seringapatam = Third Anglo-Mysore War
Treaty of Salbai = First Anglo-Maratha War
Treaty of Deogaon = Second Anglo-Maratha War (with the Bhonsle)
Treaty of Surji-Anjangaon = Second Anglo-Maratha War (with Sindhia)
Treaty of Mandsaur = Third Anglo-Maratha War (with Holkar)
Treaty of Lahore (1846) = First Anglo-Sikh War
Treaty of Yandabo = First Anglo-Burmese War
Treaty of Sugauli = Anglo-Nepal War
Treaty of Gandamak = Second Anglo-Afghan War
`, { st: 'The {L} ended the {R}.' });
P('mod-year', 'H7', 'Event', 'Year', 'In which year: {L}?', 'Which of these happened in {R}?', `
Black Hole incident = 1756
First Anglo-Mysore War begins = 1767
First Anglo-Maratha War begins = 1775
Second Anglo-Mysore War begins = 1780
Third Anglo-Mysore War begins = 1790
Hyderabad accepts the subsidiary alliance = 1798
Fall of Seringapatam; death of Tipu = 1799
Awadh cedes territory under the subsidiary alliance = 1801
Vellore mutiny = 1806
Third Anglo-Maratha War begins = 1817
Ryotwari settlement in Madras = 1820
Mahalwari settlement (Regulation VII) = 1822
Barrackpore mutiny = 1824
Annexation of Sindh = 1843
First Anglo-Sikh War begins = 1845
Satara annexed under the Doctrine of Lapse = 1848
Annexation of Punjab = 1849
Annexation of Lower Burma = 1852
Berar taken from the Nizam = 1853
Nagpur annexed = 1854
Annexation of Awadh = 1856
Third Anglo-Burmese War = 1885
`, { year: true, st: '{L}: {R}.' });
P('plans', 'H9', 'Plan', 'Focus / model', 'What was the main focus of the {L}?', 'Which plan had the focus: {R}?', `
First Five-Year Plan (1951 to 1956) = Agriculture; Harrod-Domar model
Second Five-Year Plan (1956 to 1961) = Heavy industry; Mahalanobis model
Third Five-Year Plan (1961 to 1966) = Self-reliance; hit by wars and drought
Plan holiday (1966 to 1969) = Three annual plans
Fourth Five-Year Plan (1969 to 1974) = Growth with stability; Gadgil formula
Fifth Five-Year Plan (1974 to 1979) = Garibi hatao; ended early in 1978
Rolling Plan (1978 to 1980) = Janata government’s plan renewed every year
Sixth Five-Year Plan (1980 to 1985) = Removal of poverty
Seventh Five-Year Plan (1985 to 1990) = Food, work and productivity
Eighth Five-Year Plan (1992 to 1997) = Human development after liberalisation
Ninth Five-Year Plan (1997 to 2002) = Growth with social justice and equity
Tenth Five-Year Plan (2002 to 2007) = 8% growth target with monitorable targets
Eleventh Five-Year Plan (2007 to 2012) = Faster and more inclusive growth
Twelfth Five-Year Plan (2012 to 2017) = Faster, more inclusive and sustainable growth
NITI Aayog = Replaced the Planning Commission in 2015
`, { st: '{L}: {R}.' });
P('post47-year', 'H9', 'Event', 'Year', 'In which year: {L}?', 'Which of these happened in {R}?', `
Constitution comes into force = 1950
First general election begins = 1951
Formation of Andhra State = 1953
Panchsheel Agreement = 1954
Hindu Marriage Act = 1955
Bandung Conference = 1955
States Reorganisation Act = 1956
Bombay State split into Maharashtra and Gujarat = 1960
First NAM summit (Belgrade) = 1961
Liberation of Goa = 1961
Sino-Indian War = 1962
Nagaland becomes a state = 1963
Tashkent Declaration = 1966
Haryana formed from Punjab = 1966
Bank nationalisation = 1969
Shimla Agreement = 1972
Pokhran I = 1974
Proclamation of the Emergency = 1975
Sikkim becomes a state = 1975
Mandal Commission report submitted = 1980
Operation Blue Star = 1984
Assam Accord = 1985
Anti-defection law (52nd Amendment) = 1985
New Economic Policy = 1991
73rd and 74th Amendments = 1992
Pokhran II = 1998
Right to Information Act = 2005
`, { year: true, st: '{L}: {R}.' });
P('ca-committees', 'H9', 'Constituent Assembly committee', 'Chairman', 'Who chaired the {L}?', 'Which committee was chaired by {R}?', `
Drafting Committee = B.R. Ambedkar
Union Powers Committee = Jawaharlal Nehru
Union Constitution Committee = Jawaharlal Nehru
States Committee = Jawaharlal Nehru
Provincial Constitution Committee = Vallabhbhai Patel
Advisory Committee on Fundamental Rights and Minorities = Vallabhbhai Patel
Rules of Procedure Committee = Rajendra Prasad
Steering Committee = Rajendra Prasad
Finance and Staff Committee = Rajendra Prasad
Ad hoc Committee on the National Flag = Rajendra Prasad
Fundamental Rights Sub-committee = J.B. Kripalani
Minorities Sub-committee = H.C. Mukherjee
North-East Frontier Tribal Areas Sub-committee = Gopinath Bardoloi
Excluded and Partially Excluded Areas Sub-committee = A.V. Thakkar
Credentials Committee = Alladi Krishnaswamy Ayyar
House Committee = B. Pattabhi Sitaramayya
Order of Business Committee = K.M. Munshi
`, { st: 'The {L} was chaired by {R}.' });
P('painters', 'H6', 'Painter', 'Known for', '{L} is known for:', 'Which painter is known for: {R}?', `
Mir Sayyid Ali = Persian master who began Akbar’s Hamzanama
Abd-us-Samad = Persian master titled Shirin Qalam
Daswanth = Akbar’s painter, son of a palanquin-bearer
Basawan = Akbar’s painter famed for portraits and depth
Manohar = Son of Basawan, painter at Jahangir’s court
Ustad Mansur = Jahangir’s painter of birds and animals (Nadir-ul-Asr)
Abul Hasan = Jahangir’s painter titled Nadir-uz-Zaman
Bishandas = Portraits of the Persian court for Jahangir
Nihal Chand = Bani Thani of Kishangarh
Nainsukh = Pahari painter of Guler and Jasrota
`, { st: '{L}: {R}.' });
P('music', 'H6', 'Musician / patron', 'Known for', '{L} is known for:', 'Who is known for: {R}?', `
Tansen = Musician among the Navratnas of Akbar’s court
Swami Haridas = Teacher of Tansen at Vrindavan
Raja Man Singh Tomar = Dhrupad at Gwalior; Man Kautuhal
Baz Bahadur = Musician-sultan of Malwa, lover of Rupmati
Ibrahim Adil Shah II = Kitab-i-Nauras; called Jagadguru
Sadarang (Niamat Khan) = Khayal compositions at Muhammad Shah’s court
Amir Khusrau = Qawwali and the Indo-Persian music tradition
Purandaradasa = Father of Carnatic music
Tyagaraja = Telugu kritis of the Carnatic trinity
Muthuswami Dikshitar = Sanskrit kritis of the Carnatic trinity
Syama Sastri = Carnatic trinity composer devoted to the goddess Kamakshi
`, { st: '{L}: {R}.' });
P('monuments2', 'H6', 'Monument', 'Builder / patron', 'Who built the {L}?', 'Which monument was built by {R}?', `
Moti Masjid (Agra Fort) = Shah Jahan
Moti Masjid (Red Fort, Delhi) = Aurangzeb
Shalimar Bagh (Lahore) = Shah Jahan
Panch Mahal (Fatehpur Sikri) = Akbar
Jahaz Mahal (Mandu) = Ghiyasuddin Khalji of Malwa
Jami Masjid (Ahmedabad) = Ahmad Shah I
Jami Masjid (Champaner) = Mahmud Begada
Hauz-i-Shamsi = Iltutmish
Khirki Masjid = Khan-i-Jahan Junan Shah
Jantar Mantar (Delhi) = Sawai Jai Singh II
Hawa Mahal = Sawai Pratap Singh
Kumbhalgarh fort = Rana Kumbha
Rumi Darwaza = Asaf-ud-Daula
Dariya Daulat Bagh = Tipu Sultan
Amber Fort (begun) = Raja Man Singh I
Harmandir Sahib (completed) = Guru Arjan
Akal Takht = Guru Hargobind
`, { st: 'The {L} was built by {R}.' });
P('rebels2', 'H8', 'Movement / event', 'Leader', 'Who led the {L}?', 'Which movement was led by {R}?', `
Faraizi movement = Haji Shariatullah
Kuka (Namdhari) movement = Baba Ram Singh
Pagal Panthi movement = Karam Shah and Tipu Shah
Koya revolt (1879 to 1880) = Tomma Sora
Ahom revolt (1828) = Gomdhar Konwar
Sambalpur revolt = Surendra Sai
Awadh Kisan Sabha = Baba Ramchandra
All India Kisan Sabha (first president) = Sahajanand Saraswati
Champaran satyagraha = M.K. Gandhi
Kheda satyagraha = M.K. Gandhi
Ahmedabad mill strike = M.K. Gandhi
Malabar rebellion (1921) = Variyankunnath Kunjahammed Haji and Ali Musaliyar
Ghadar Party = Lala Har Dayal and Sohan Singh Bhakna
First Indian National Army = Mohan Singh
`, { st: 'The {L} was led by {R}.' });
P('women', 'H8', 'Woman', 'Known for', '{L} is remembered for:', 'Who is remembered for: {R}?', `
Savitribai Phule = Opened a girls’ school in Pune with Jyotirao Phule (1848)
Pandita Ramabai = Sharada Sadan for widows
Tarabai Shinde = Stri Purush Tulana (1882)
Rassundari Devi = Amar Jiban, the first autobiography in Bengali
Rokeya Sakhawat Hossain = Sultana’s Dream (1905)
Anandibai Joshi = First Indian woman to qualify in Western medicine (1886)
Kadambini Ganguly = First woman to address the Congress (1890)
Annie Besant = First woman president of the Congress (1917)
Sarojini Naidu = First Indian woman president of the Congress (1925)
Aruna Asaf Ali = Hoisted the flag at Gowalia Tank (1942)
Usha Mehta = Secret Congress Radio (1942)
Matangini Hazra = Killed leading a Quit India march at Tamluk
Kanaklata Barua = Killed at Gohpur, Assam, in 1942
Lakshmi Sahgal = Rani of Jhansi Regiment of the INA
Pritilata Waddedar = Led the attack on the Pahartali European Club (1932)
Margaret Cousins = Helped found the All India Women’s Conference (1927)
Muthulakshmi Reddy = First woman legislator in British India (1927)
Kamaladevi Chattopadhyay = Handicrafts revival; first woman to contest a legislative election (1926)
Durgabai Deshmukh = Andhra Mahila Sabha (1937)
`, { st: '{L}: {R}.' });
P('p1-polity', 'P10', 'Provision', 'Subject', '{L} deals with:', 'Which provision deals with: {R}?', `
Article 21A = Right to education for children aged 6 to 14
Article 45 = Early childhood care and education below six years
Article 46 = Educational and economic interests of SCs, STs and weaker sections
Article 29 = Protection of the language, script and culture of minorities
Article 30 = Right of minorities to set up educational institutions
Article 350A = Instruction in the mother tongue at the primary stage
Article 351 = Development of the Hindi language
Article 343 = Hindi in Devanagari as the official language of the Union
Article 324 = Election Commission
Article 280 = Finance Commission
Article 315 = Public Service Commissions
Article 148 = Comptroller and Auditor General
Article 76 = Attorney General
Article 51A(k) = Duty of parents to provide education to children aged 6 to 14
Entry 66 of the Union List = Coordination and standards in higher education
42nd Amendment (1976) = Education moved to the Concurrent List
86th Amendment (2002) = Elementary education made a fundamental right
`, { st: '{L} deals with: {R}.' });
P('p1-pollution', 'P9', 'Disease / effect', 'Cause', '“{L}” is caused by:', 'What does {R} cause?', `
Minamata disease = Mercury
Itai-itai disease = Cadmium
Blue baby syndrome = Nitrates in drinking water
Fluorosis = Excess fluoride
Black foot disease = Arsenic
Plumbism = Lead
Asbestosis = Asbestos fibres
Silicosis = Silica dust
Byssinosis = Cotton dust
Black lung disease = Coal dust
Ozone hole = Chlorofluorocarbons (CFCs)
Acid rain = Sulphur dioxide and nitrogen oxides
Eutrophication = Excess nitrates and phosphates
Bhopal gas tragedy = Methyl isocyanate
London smog (1952) = Smoke and sulphur dioxide
`, { st: '{L} is caused by {R}.' });
P('p1-ict-terms', 'P8', 'ICT term', 'Meaning', 'What is “{L}”?', 'Which term means: {R}?', `
Phishing = Fake message posing as trustworthy to steal sensitive data
Firewall = System that filters network traffic to block unauthorised access
Cookie = Small file a website stores in the browser
Cache = Fast temporary storage of frequently used data
Bandwidth = Data-transfer capacity of a connection
Worm = Self-replicating malware that spreads without a host file
Virus = Malware that attaches itself to a host program
Trojan horse = Malware disguised as useful software
Ransomware = Malware that locks data and demands payment
Spyware = Software that secretly collects user information
Spam = Unsolicited bulk messages
Encryption = Converting data into a code to prevent unauthorised access
Compiler = Translates a whole program into machine code at once
Interpreter = Translates and runs a program line by line
Assembler = Converts assembly language into machine code
Open-source software = Software whose source code is free to view and modify
Cloud computing = Computing services delivered over the internet
Bit = A binary digit (0 or 1)
Nibble = Four bits
Byte = Eight bits
Booting = Starting a computer and loading the operating system
Operating system = Software that manages hardware and runs programs
`, { st: '“{L}” means: {R}.' });
var ST = {
'anc-books': '“{L}” was written by {R}.', 'med-books': '“{L}” was written by {R}.',
travellers: '{L} visited India during the reign of {R}.', 'hrp-excav': '{L} was excavated by {R}.',
inscriptions: 'The {L} is associated with {R}.', capitals: 'The capital of the {L} was {R}.',
monuments: 'The {L} was built by {R}.', 'sufi-place': '{L} is associated with {R}.',
'sufi-order': '{L} belonged to the {R} silsila.', 'bhakti-region': '{L} preached in {R}.',
doctrine: '{L} propounded {R}.', orgs: 'The {L} was founded by {R}.', papers: '{L} was founded or edited by {R}.',
rebels: 'The {L} was led by {R}.', rev1857: 'At {L}, the revolt of 1857 was led by {R}.',
inc: 'The {L} session of the Congress was presided over by {R}.', 'battles-who': 'The {L} was fought between {R}.',
concepts: '“{L}” means: {R}.', historians: '{L} wrote “{R}”.', 'ind-historians': '{L} wrote “{R}”.',
'p1-abbr': '{L} stands for {R}.', 'p1-env-subject': 'The {L} deals with: {R}.',
'p1-theory': '{L} is associated with {R}.', 'p1-learning': '{L} is associated with {R}.',
'p1-teach-terms': '“{L}” means: {R}.', 'p1-res-terms': '“{L}” means: {R}.', 'p1-logic': 'In Indian logic, “{L}” means {R}.'
};
var FULL = {
'hrp-river': '{L} stood on the {R}.', 'hrp-feature': '{L} is known for the following: {R}.', commissions: 'The {L} dealt with this subject: {R}.',
'acts-year': '“{L}” belongs to the year {R}.', 'p1-env-year': '“{L}” belongs to the year {R}.', 'p1-he-year': '“{L}” belongs to the year {R}.', 'mod-year': '“{L}” belongs to the year {R}.', 'post47-year': '“{L}” belongs to the year {R}.',
'battles-year': 'The {L} was fought in {R}.', edicts: 'The content of {L} may be summarised as follows: {R}.', plans: 'The following is recorded of the {L}: {R}.',
painters: 'The following is recorded of {L}: {R}.', music: 'The following is recorded of {L}: {R}.', women: '{L} is remembered for the following: {R}.'
};
var LOW = 'hrp-feature commissions concepts p1-env-subject p1-teach-terms p1-res-terms p1-logic med-admin anc-terms early-terms edicts tirthankara tinai plans painters music women p1-polity p1-pollution p1-ict-terms'.split(' ');
J.CAPITAL = /^(Akbar|Amar |Andhra|Ashoka|Attorney|Bani |Bengal|British|Buddhist|Calcutta|Carnatic|Cemetery R|Christian|Comptroller|Election Com|Finance Com|Gandhi|Garibi|Great Bath|Hindi|Indianisation|Islamic|Jahangir|Jain|Jallianwala|Janata|Kalinga|Kitab|Lumbini|Maratha|Mughal|Muslim|North |Pahari|Persian|Public Service Com|Rani |Sanskrit|Sharada|South |Stri |Sultana|Tamil|Telugu|Vedic|Wellesley|[^A-Z])/;
J.pairs.forEach(function (p) { p.st = FULL[p.id] || p.st || ST[p.id]; p.low = LOW.indexOf(p.id) >= 0; });
})(window.JRF);


(function (J) {
J.layers = [
{ id: 'pre', name: 'Prehistoric, Neolithic and Chalcolithic', unit: 'H1' },
{ id: 'hrp', name: 'Harappan sites', unit: 'H1' },
{ id: 'mjp', name: 'Mahajanapada capitals', unit: 'H1' },
{ id: 'ash', name: 'Ashokan inscriptions', unit: 'H2' },
{ id: 'bud', name: 'Buddhist, Jain and cave sites', unit: 'H2' },
{ id: 'port', name: 'Ports (ancient to colonial)', unit: 'H2' },
{ id: 'emed', name: 'Early medieval capitals and temples', unit: 'H3' },
{ id: 'med', name: 'Sultanate, Mughal, Deccan and Maratha', unit: 'H4' },
{ id: 'bat', name: 'Battles', unit: 'H4' },
{ id: 'eur', name: 'European settlements', unit: 'H7' },
{ id: 'r57', name: 'Revolt of 1857', unit: 'H7' },
{ id: 'move', name: 'Peasant and tribal movements', unit: 'H8' },
{ id: 'nat', name: 'National movement', unit: 'H9' }
];
var RAW = `
Bhimbetka|22.94|77.61|pre|Rock shelters and paintings (Wakankar 1957)|Madhya Pradesh
Attirampakkam|13.23|79.88|pre|Acheulian tools c. 1.5 million years|Tamil Nadu
Pallavaram|12.97|80.15|pre|First Palaeolithic tool found by Robert Bruce Foote (1863)|Tamil Nadu
Hathnora|22.87|77.80|pre|Narmada Man skull (Sonakia 1982)|Madhya Pradesh
Isampur|16.50|76.48|pre|Acheulian quarry-workshop|Karnataka
Bagor|25.37|74.38|pre|Largest Mesolithic site; early domestication|Rajasthan
Adamgarh|22.75|77.73|pre|Mesolithic; early domestication|Madhya Pradesh
Sarai Nahar Rai|25.92|81.96|pre|Mesolithic burials|Uttar Pradesh
Mehrgarh|29.39|67.61|pre|Earliest farming in South Asia (c. 7000 BCE)|Pakistan
Burzahom|34.17|74.88|pre|Neolithic pit-dwellings; dog burials|Jammu and Kashmir
Gufkral|33.93|75.07|pre|Neolithic “cave of the potter”|Jammu and Kashmir
Chirand|25.68|84.85|pre|Neolithic bone tools|Bihar
Koldihwa|24.92|82.02|pre|Early rice (dates debated)|Uttar Pradesh
Mahagara|24.95|82.06|pre|Neolithic cattle pen|Uttar Pradesh
Lahuradewa|26.77|83.03|pre|Very early rice|Uttar Pradesh
Brahmagiri|14.82|76.83|pre|Neolithic and megalithic site; Ashokan edict|Karnataka
Maski|15.96|76.65|pre|Neolithic; edict with name Ashoka|Karnataka
Sanganakallu|15.18|76.97|pre|Neolithic site near Bellary|Karnataka
Daojali Hading|25.45|93.05|pre|North-eastern Neolithic|Assam
Ahar|24.59|73.72|pre|Ahar-Banas Chalcolithic (Tambavati)|Rajasthan
Gilund|25.04|74.08|pre|Ahar-Banas Chalcolithic|Rajasthan
Kayatha|23.23|76.02|pre|Kayatha Chalcolithic culture|Madhya Pradesh
Navdatoli|22.18|75.59|pre|Malwa Chalcolithic|Madhya Pradesh
Inamgaon|18.62|74.53|pre|Jorwe Chalcolithic; urn burials|Maharashtra
Nevasa|19.55|74.93|pre|Middle Palaeolithic and Jorwe|Maharashtra
Adichanallur|8.63|77.87|pre|Megalithic urn burials|Tamil Nadu
Junapani|21.18|79.01|pre|Megalithic iron tools|Maharashtra
Harappa|30.63|72.86|hrp|On Ravi; Daya Ram Sahni 1921|Pakistan
Mohenjo-daro|27.33|68.14|hrp|On Indus; Great Bath; R.D. Banerji 1922|Pakistan
Dholavira|23.89|70.21|hrp|Three-part city; signboard; UNESCO 2021|Gujarat
Lothal|22.52|72.25|hrp|Dockyard on Bhogava; S.R. Rao|Gujarat
Kalibangan|29.47|74.13|hrp|Ploughed field; fire altars; on Ghaggar|Rajasthan
Rakhigarhi|29.29|76.11|hrp|Largest Harappan site in India|Haryana
Banawali|29.60|75.39|hrp|Terracotta plough model|Haryana
Bhirrana|29.55|75.55|hrp|Very early dates|Haryana
Ropar|30.97|76.53|hrp|On Sutlej; dog buried with man|Punjab
Chanhudaro|26.17|68.32|hrp|Bead-making; no citadel|Pakistan
Kot Diji|27.35|68.71|hrp|Early Harappan fortified site|Pakistan
Sutkagen-dor|25.50|61.95|hrp|Westernmost; Makran coast|Pakistan
Surkotada|23.62|70.84|hrp|Claimed horse remains|Gujarat
Rangpur|22.40|71.92|hrp|Late Harappan; on Bhadar|Gujarat
Alamgirpur|28.95|77.47|hrp|Easternmost; on Hindon|Uttar Pradesh
Manda|32.87|74.73|hrp|Northernmost; on Chenab|Jammu and Kashmir
Daimabad|19.52|74.70|hrp|Southernmost; bronze hoard|Maharashtra
Shortugai|37.33|69.52|hrp|Trading outpost on Amu Darya|Afghanistan
Champa|25.25|86.95|mjp|Capital of Anga|Bihar
Rajagriha|25.03|85.42|mjp|Capital of Magadha|Bihar
Varanasi|25.32|83.00|mjp|Capital of Kashi|Uttar Pradesh
Shravasti|27.51|82.05|mjp|Capital of Kosala|Uttar Pradesh
Vaishali|25.99|85.13|mjp|Capital of the Vajji confederacy|Bihar
Kushinagar|26.74|83.89|mjp|Malla capital; Buddha’s Mahaparinirvana|Uttar Pradesh
Kaushambi|25.34|81.39|mjp|Capital of Vatsa|Uttar Pradesh
Indraprastha|28.61|77.24|mjp|Capital of Kuru|Delhi
Ahichchhatra|28.37|79.13|mjp|Capital of (north) Panchala|Uttar Pradesh
Viratanagara (Bairat)|27.45|76.20|mjp|Capital of Matsya; Ashokan edict|Rajasthan
Mathura|27.49|77.67|mjp|Capital of Shurasena; Kushana art|Uttar Pradesh
Potana (Bodhan)|18.67|77.90|mjp|Capital of Ashmaka|Telangana
Ujjayini|23.18|75.78|mjp|Capital of Avanti|Madhya Pradesh
Taxila|33.75|72.82|mjp|Capital of Gandhara; centre of learning|Pakistan
Kapilavastu|27.54|83.06|mjp|Shakya republic; Buddha’s home|Nepal
Kalsi|30.53|77.85|ash|Major Rock Edicts|Uttarakhand
Girnar (Junagadh)|21.52|70.46|ash|Major Rock Edicts; Rudradaman inscription|Gujarat
Shahbazgarhi|34.22|72.17|ash|Major Rock Edicts in Kharoshthi|Pakistan
Mansehra|34.33|73.20|ash|Major Rock Edicts in Kharoshthi|Pakistan
Dhauli|20.19|85.84|ash|Separate Kalinga Edicts|Odisha
Jaugada|19.52|84.83|ash|Separate Kalinga Edicts|Odisha
Sopara|19.42|72.82|ash|Major Rock Edict; ancient port|Maharashtra
Erragudi|15.16|77.63|ash|Major and Minor Rock Edicts|Andhra Pradesh
Kandahar|31.61|65.71|ash|Greek-Aramaic edict|Afghanistan
Sannati|16.80|76.94|ash|Major Rock Edicts|Karnataka
Rupnath|23.65|80.05|ash|Minor Rock Edict|Madhya Pradesh
Sasaram|24.95|84.03|ash|Minor Rock Edict; Sher Shah’s tomb|Bihar
Rummindei (Lumbini)|27.47|83.28|ash|Pillar: Buddha’s birthplace; bali exempted|Nepal
Topra|30.12|77.15|ash|Original site of the Delhi-Topra pillar (PE VII)|Haryana
Rampurva|27.27|84.50|ash|Bull capital pillar|Bihar
Lauriya-Nandangarh|26.99|84.40|ash|Single-lion pillar|Bihar
Nigali Sagar|27.59|83.04|ash|Pillar: Konakamana stupa enlarged|Nepal
Bodh Gaya|24.70|84.99|bud|Buddha’s enlightenment|Bihar
Sarnath|25.38|83.02|bud|First sermon; lion capital|Uttar Pradesh
Nalanda|25.14|85.44|bud|Mahavihara (Kumaragupta I)|Bihar
Vikramashila|25.32|87.28|bud|Mahavihara (Dharmapala)|Bihar
Sanchi|23.48|77.74|bud|Stupa with Satavahana-era gateways|Madhya Pradesh
Bharhut|24.47|80.86|bud|Shunga stupa railing|Madhya Pradesh
Amaravati|16.57|80.36|bud|Stupa; Amaravati school|Andhra Pradesh
Nagarjunakonda|16.52|79.24|bud|Ikshvaku Buddhist centre|Andhra Pradesh
Ajanta|20.55|75.70|bud|Painted caves (Vakataka)|Maharashtra
Ellora|20.03|75.18|bud|Buddhist, Hindu and Jain caves; Kailasa|Maharashtra
Karle|18.78|73.47|bud|Largest chaitya|Maharashtra
Kanheri|19.21|72.91|bud|Buddhist caves|Maharashtra
Udayagiri-Khandagiri|20.26|85.78|bud|Jain caves; Hathigumpha|Odisha
Shravanabelagola|12.86|76.49|bud|Gommateshvara; Chandragupta Maurya’s sallekhana|Karnataka
Pavapuri|25.09|85.54|bud|Mahavira’s death|Bihar
Valabhi|21.89|71.88|bud|Maitraka capital; Jain council|Gujarat
Paharpur (Somapura)|25.03|88.98|bud|Somapura Mahavihara (Dharmapala)|Bangladesh
Barabar caves|25.00|85.06|bud|Ajivika caves (Lomas Rishi)|Bihar
Bharuch (Barygaza)|21.70|72.98|port|Barygaza of the Periplus|Gujarat
Muziris (Pattanam)|10.16|76.21|port|Chera port; Roman trade|Kerala
Arikamedu|11.90|79.82|port|Indo-Roman trade (Wheeler 1945)|Puducherry
Puhar (Kaveripattinam)|11.15|79.85|port|Chola port|Tamil Nadu
Korkai|8.63|78.07|port|Pandya port (pearls)|Tamil Nadu
Tamralipti (Tamluk)|22.30|87.92|port|Eastern port; Tamluk Jatiya Sarkar (1942)|West Bengal
Calicut|11.25|75.78|port|Vasco da Gama 1498; Zamorin|Kerala
Cambay (Khambhat)|22.31|72.62|port|Gujarat trade port|Gujarat
Surat|21.17|72.83|port|Mughal port; English factory 1613|Gujarat
Masulipatnam|16.17|81.13|port|Golconda port; Dutch and English factories|Andhra Pradesh
Hugli|22.90|88.39|port|Portuguese settlement (taken 1632)|West Bengal
Nagapattinam|10.77|79.84|port|Chola port; Dutch HQ later|Tamil Nadu
Goa|15.50|73.83|eur|Taken by Albuquerque 1510|Goa
Cochin|9.97|76.24|eur|Portuguese then Dutch (1663)|Kerala
Diu|20.71|70.98|eur|Portuguese (1535)|Daman and Diu
Pulicat|13.42|80.32|eur|Dutch HQ on Coromandel|Tamil Nadu
Chinsura|22.90|88.39|eur|Dutch settlement in Bengal|West Bengal
Tranquebar|11.03|79.85|eur|Danish settlement|Tamil Nadu
Serampore|22.75|88.34|eur|Danish; Serampore mission|West Bengal
Pondicherry|11.93|79.83|eur|French HQ (1674)|Puducherry
Chandernagore|22.87|88.37|eur|French settlement in Bengal|West Bengal
Mahe|11.70|75.54|eur|French settlement|Puducherry
Madras (Fort St George)|13.08|80.27|eur|English, 1639|Tamil Nadu
Bombay|18.94|72.84|eur|English from 1668|Maharashtra
Calcutta|22.57|88.36|eur|Job Charnock 1690; capital till 1911|West Bengal
Kanauj|27.05|79.92|emed|Harsha; Tripartite struggle|Uttar Pradesh
Thanesar|29.97|76.83|emed|Pushyabhuti capital|Haryana
Badami (Vatapi)|15.92|75.68|emed|Chalukya capital|Karnataka
Aihole|16.02|75.88|emed|Inscription of Pulakeshin II; early temples|Karnataka
Pattadakal|15.95|75.82|emed|Virupaksha temple; UNESCO|Karnataka
Kanchipuram|12.83|79.70|emed|Pallava capital; ghatika|Tamil Nadu
Mahabalipuram|12.62|80.19|emed|Rathas; Shore temple|Tamil Nadu
Thanjavur|10.79|79.14|emed|Brihadishvara temple|Tamil Nadu
Gangaikondacholapuram|11.21|79.45|emed|Rajendra I’s capital|Tamil Nadu
Madurai|9.93|78.12|emed|Pandya capital; Sangam|Tamil Nadu
Manyakheta|17.19|77.16|emed|Rashtrakuta capital|Karnataka
Kalyani|17.87|76.95|emed|Western Chalukya capital|Karnataka
Vengi|16.81|81.10|emed|Eastern Chalukya capital|Andhra Pradesh
Devagiri (Daulatabad)|19.94|75.21|emed|Yadava capital; MBT’s capital 1327|Maharashtra
Warangal|17.97|79.60|emed|Kakatiya capital|Telangana
Halebid (Dvarasamudra)|13.21|75.99|emed|Hoysala capital|Karnataka
Belur|13.16|75.86|emed|Chennakeshava temple|Karnataka
Talakad|12.18|77.03|emed|Western Ganga capital|Karnataka
Banavasi|14.53|75.02|emed|Kadamba capital|Karnataka
Dhar|22.60|75.30|emed|Paramara capital (Dhara)|Madhya Pradesh
Patan (Anahilapataka)|23.85|72.12|emed|Chaulukya capital; Rani-ki-Vav|Gujarat
Modhera|23.58|72.13|emed|Sun temple (Bhima I)|Gujarat
Somnath|20.89|70.40|emed|Sacked by Mahmud 1025|Gujarat
Tripuri|23.17|79.93|emed|Kalachuri capital|Madhya Pradesh
Khajuraho|24.85|79.92|emed|Chandela temples|Madhya Pradesh
Ajmer|26.45|74.64|emed|Chahamana capital; Muinuddin Chishti|Rajasthan
Gaur|24.87|88.13|emed|Capital of Bengal (Pala/Sena/Sultanate)|West Bengal
Nadia (Navadwip)|23.41|88.37|emed|Sena seat; Chaitanya; Navya Nyaya|West Bengal
Bhubaneswar|20.27|85.83|emed|Lingaraja; Mukteshvara|Odisha
Puri|19.81|85.83|emed|Jagannath temple|Odisha
Konark|19.89|86.09|emed|Sun temple (Narasimhadeva I)|Odisha
Guwahati (Pragjyotishpura)|26.14|91.74|emed|Varman capital; Kamakhya|Assam
Delhi|28.65|77.23|med|Sultanate and Mughal capital|Delhi
Agra|27.18|78.01|med|Founded by Sikandar Lodi (1504)|Uttar Pradesh
Fatehpur Sikri|27.09|77.66|med|Akbar’s capital (1571 to 1585)|Uttar Pradesh
Lahore|31.55|74.34|med|Ghaznavid, Mughal and Sikh capital|Pakistan
Jaunpur|25.75|82.68|med|Sharqi capital; “Shiraz of India”|Uttar Pradesh
Mandu|22.36|75.39|med|Malwa Sultanate|Madhya Pradesh
Ahmedabad|23.03|72.58|med|Founded by Ahmad Shah (1411)|Gujarat
Chittor|24.88|74.62|med|Mewar fort; Vijay Stambh|Rajasthan
Ranthambhor|26.02|76.46|med|Taken by Alauddin (1301)|Rajasthan
Kalinjar|25.00|80.49|med|Sher Shah died here (1545)|Uttar Pradesh
Hampi|15.33|76.46|med|Vijayanagara capital|Karnataka
Gulbarga|17.33|76.83|med|First Bahmani capital|Karnataka
Bidar|17.91|77.52|med|Later Bahmani capital; Gawan’s madrasa|Karnataka
Bijapur|16.83|75.71|med|Adil Shahi capital; Gol Gumbaz|Karnataka
Golconda|17.38|78.40|med|Qutb Shahi capital; diamonds|Telangana
Hyderabad|17.38|78.48|med|Founded 1591; Charminar|Telangana
Ahmadnagar|19.09|74.74|med|Nizam Shahi capital; Chand Bibi|Maharashtra
Burhanpur|21.31|76.23|med|Gateway to the Deccan|Madhya Pradesh
Asirgarh|21.47|76.29|med|Akbar’s last conquest (1601)|Madhya Pradesh
Raigad|18.23|73.44|med|Shivaji’s coronation (1674)|Maharashtra
Shivneri|19.20|73.86|med|Shivaji’s birthplace|Maharashtra
Pratapgad|17.93|73.58|med|Afzal Khan killed (1659)|Maharashtra
Sindhudurg|16.04|73.46|med|Shivaji’s sea fort|Maharashtra
Gingee|12.25|79.42|med|Rajaram’s refuge|Tamil Nadu
Pune|18.52|73.86|med|Peshwa capital|Maharashtra
Srirangapatna|12.42|76.69|med|Tipu’s capital|Karnataka
Murshidabad|24.18|88.27|med|Bengal Nawabs’ capital|West Bengal
Lucknow|26.85|80.95|med|Awadh capital from 1775|Uttar Pradesh
Amritsar|31.63|74.87|med|Harmandir Sahib; Jallianwala Bagh|Punjab
Anandpur Sahib|31.24|76.50|med|Khalsa founded (1699)|Punjab
Nanded|19.15|77.30|med|Guru Gobind Singh died (1708)|Maharashtra
Multan|30.20|71.47|med|Bahauddin Zakariya|Pakistan
Pakpattan (Ajodhan)|30.34|73.39|med|Baba Farid|Pakistan
Panipat|29.39|76.97|bat|Battles of 1526, 1556, 1761|Haryana
Tarain (Taraori)|29.80|76.92|bat|Battles of 1191 and 1192|Haryana
Khanwa|27.03|77.53|bat|Babur vs Rana Sanga (1527)|Rajasthan
Chanderi|24.72|78.13|bat|Babur vs Medini Rai (1528)|Madhya Pradesh
Chausa|25.53|83.90|bat|Sher Khan defeats Humayun (1539)|Bihar
Haldighati|24.89|73.70|bat|Akbar’s army vs Maharana Pratap (1576)|Rajasthan
Talikota|16.48|76.31|bat|Vijayanagara defeated (1565)|Karnataka
Samugarh|27.17|78.25|bat|Aurangzeb defeats Dara (1658)|Uttar Pradesh
Saraighat|26.17|91.68|bat|Ahoms defeat Mughals (1671)|Assam
Karnal|29.69|76.99|bat|Nadir Shah defeats Muhammad Shah (1739)|Haryana
Plassey|23.80|88.25|bat|Clive vs Siraj-ud-Daula (1757)|West Bengal
Buxar|25.56|83.98|bat|EIC vs combined forces (1764)|Bihar
Wandiwash|12.50|79.62|bat|English defeat French (1760)|Tamil Nadu
Arcot|12.91|79.32|bat|Clive seizes Arcot (1751)|Tamil Nadu
Colachel|8.18|77.25|bat|Travancore defeats Dutch (1741)|Tamil Nadu
Assaye|20.25|75.89|bat|Wellesley vs Sindhia-Bhonsle (1803)|Maharashtra
Koregaon|18.65|74.06|bat|EIC vs Peshwa (1818)|Maharashtra
Sobraon|31.18|74.85|bat|First Anglo-Sikh war (1846)|Punjab
Chillianwala|32.65|73.60|bat|Second Anglo-Sikh war (1849)|Pakistan
Barrackpore|22.76|88.37|r57|Mangal Pandey (29 March 1857)|West Bengal
Meerut|28.98|77.71|r57|Outbreak on 10 May 1857|Uttar Pradesh
Kanpur|26.45|80.33|r57|Nana Saheb, Tantia Tope|Uttar Pradesh
Jhansi|25.45|78.57|r57|Rani Lakshmibai|Uttar Pradesh
Bareilly|28.37|79.43|r57|Khan Bahadur Khan|Uttar Pradesh
Jagdishpur|25.47|84.42|r57|Kunwar Singh|Bihar
Faizabad|26.78|82.13|r57|Maulvi Ahmadullah|Uttar Pradesh
Allahabad|25.44|81.85|r57|Liyaqat Ali; Queen’s Proclamation 1858|Uttar Pradesh
Gwalior|26.22|78.18|r57|Rani Lakshmibai died nearby (1858)|Madhya Pradesh
Bhognadih|24.93|87.62|move|Santhal Hul (Sidhu and Kanhu, 1855)|Jharkhand
Khunti|23.07|85.28|move|Birsa Munda’s Ulgulan (1899 to 1900)|Jharkhand
Rampachodavaram|17.44|81.77|move|Rampa rebellion; Alluri Sitarama Raju|Andhra Pradesh
Pabna|24.00|89.24|move|Pabna agrarian league (1873)|Bangladesh
Krishnanagar (Nadia)|23.40|88.50|move|Indigo revolt (1859 to 1860)|West Bengal
Mangarh|23.20|74.00|move|Bhil massacre under Govind Guru (1913)|Rajasthan
Malappuram|11.07|76.07|move|Mappila (Moplah) rebellion (1921)|Kerala
Nalgonda|17.05|79.27|move|Telangana movement (1946 to 1951)|Telangana
Dinajpur|25.62|88.63|move|Tebhaga movement (1946 to 1947)|West Bengal
Jagdalpur|19.08|82.02|move|Bastar Bhumkal (1910)|Chhattisgarh
Gumla|23.04|84.54|move|Tana Bhagat movement|Jharkhand
Bijolia|25.16|75.33|move|Bijolia peasant movement|Rajasthan
Champaran (Motihari)|26.65|84.92|nat|Gandhi’s first satyagraha (1917)|Bihar
Kheda|22.75|72.68|nat|Kheda satyagraha (1918)|Gujarat
Sabarmati Ashram|23.06|72.58|nat|Start of the Dandi March|Gujarat
Dandi|20.89|72.80|nat|Salt law broken (6 April 1930)|Gujarat
Bardoli|21.12|73.11|nat|Bardoli satyagraha (1928)|Gujarat
Chauri Chaura|26.65|83.58|nat|Violence that ended NCM (1922)|Uttar Pradesh
Vedaranyam|10.37|79.85|nat|Rajagopalachari’s salt march|Tamil Nadu
Payyanur|12.10|75.20|nat|Kelappan’s salt satyagraha|Kerala
Peshawar|34.01|71.58|nat|Khudai Khidmatgars; Qissa Khwani (1930)|Pakistan
Chittagong|22.34|91.83|nat|Armoury raid (Surya Sen, 1930)|Bangladesh
Kakori|26.87|80.79|nat|Kakori train action (1925)|Uttar Pradesh
Ballia|25.76|84.15|nat|Parallel government (1942)|Uttar Pradesh
Satara|17.68|74.00|nat|Prati Sarkar (1943 to 1946)|Maharashtra
Vaikom|9.75|76.39|nat|Vaikom satyagraha (1924 to 1925)|Kerala
Mahad|18.08|73.42|nat|Ambedkar’s satyagraha (1927)|Maharashtra
Moirang|24.50|93.77|nat|INA flag hoisted (1944)|Manipur
Kohima|25.67|94.11|nat|Imphal-Kohima campaign (1944)|Nagaland
Wardha|20.74|78.60|nat|Gandhi’s Sevagram; Basic Education (1937)|Maharashtra
Belgaum|15.85|74.50|nat|Gandhi presided INC (1924); Tilak’s Home Rule League|Karnataka
Karachi|24.86|67.00|nat|INC 1931: Fundamental Rights resolution|Pakistan
Haripura|21.10|73.40|nat|INC 1938 (Bose); Nandalal Bose posters|Gujarat
`;
RAW.split('\n').forEach(function (line) {
line = line.trim(); if (!line) return;
var p = line.split('|');
J.places.push({ n: p[0], lat: +p[1], lon: +p[2], layer: p[3], note: p[4] || '', st: p[5] || '' });
});
J.rivers = {
Indus: [[34.16, 77.58], [35.3, 75.6], [35.75, 74.6], [34.9, 72.9], [33.9, 72.25], [32.96, 71.55], [31.83, 70.9], [28.95, 70.37], [27.7, 68.85], [27.33, 68.2], [25.38, 68.37], [24.75, 67.9], [24.0, 67.5]],
Jhelum: [[34.08, 74.8], [34.2, 74.35], [34.37, 73.47], [33.15, 73.64], [32.93, 73.73], [32.3, 72.35], [31.15, 72.15]],
Chenab: [[33.3, 75.77], [32.87, 74.73], [32.55, 74.05], [31.72, 72.98], [31.15, 72.15], [29.35, 71.0], [28.95, 70.37]],
Ravi: [[32.55, 76.13], [32.36, 75.6], [31.6, 74.3], [30.63, 72.86], [30.68, 71.75]],
Beas: [[32.24, 77.19], [31.7, 76.93], [31.97, 75.95], [31.16, 74.95]],
Sutlej: [[31.8, 78.75], [31.45, 77.63], [31.41, 76.43], [30.97, 76.53], [30.98, 75.85], [31.16, 74.95], [30.92, 74.6], [29.4, 71.68], [29.35, 71.0]],
'Ghaggar-Hakra': [[30.7, 76.86], [30.2, 76.2], [29.53, 75.03], [29.47, 74.13], [29.19, 73.2], [29.19, 72.86]],
Yamuna: [[31.01, 78.45], [30.44, 77.63], [30.13, 77.28], [28.61, 77.25], [27.49, 77.67], [27.18, 78.02], [26.78, 79.02], [25.42, 81.88]],
Ganga: [[30.99, 78.94], [30.1, 78.3], [29.95, 78.16], [29.37, 78.13], [28.2, 78.38], [27.05, 79.92], [26.45, 80.33], [25.42, 81.88], [25.15, 82.57], [25.32, 83.01], [25.58, 83.57], [25.6, 85.1], [25.38, 86.47], [25.25, 87.0], [25.25, 87.65], [24.81, 87.92], [24.37, 88.6], [23.8, 89.75], [23.22, 90.65], [22.5, 90.7]],
Hooghly: [[24.47, 88.07], [24.18, 88.27], [23.41, 88.37], [22.57, 88.35], [22.19, 88.19], [21.65, 88.05]],
Son: [[22.67, 81.75], [23.3, 81.4], [24.4, 81.9], [24.9, 84.18], [25.65, 84.88]],
Gandak: [[27.45, 83.92], [26.47, 84.44], [25.69, 85.21]],
Ghaghra: [[27.57, 81.6], [26.8, 82.2], [26.27, 83.5], [25.75, 84.7]],
Chambal: [[22.55, 75.76], [24.7, 75.55], [25.18, 75.83], [26.7, 77.9], [26.48, 79.3]],
Betwa: [[23.0, 77.4], [23.52, 77.81], [25.35, 78.64], [25.95, 80.15]],
Narmada: [[22.67, 81.75], [22.6, 80.37], [23.13, 79.88], [22.75, 77.72], [22.24, 76.15], [22.18, 75.59], [21.83, 73.75], [21.7, 72.98], [21.65, 72.6]],
Tapti: [[21.77, 78.25], [21.31, 76.23], [21.05, 75.78], [21.17, 72.83], [21.1, 72.65]],
Mahi: [[22.65, 74.9], [23.55, 74.43], [22.65, 73.3], [22.25, 72.75]],
Sabarmati: [[24.5, 73.5], [23.03, 72.58], [22.3, 72.5]],
Godavari: [[19.93, 73.53], [19.48, 75.38], [19.15, 77.3], [18.8, 79.4], [17.67, 80.89], [17.0, 81.78], [16.6, 82.3]],
Krishna: [[17.92, 73.66], [16.85, 74.57], [16.33, 75.88], [16.08, 78.87], [16.57, 79.31], [16.57, 80.36], [16.5, 80.62], [15.75, 80.95]],
Tungabhadra: [[13.93, 75.57], [15.33, 76.46], [15.83, 78.04], [15.9, 78.2]],
Kaveri: [[12.38, 75.49], [12.46, 75.96], [12.42, 76.69], [12.12, 77.78], [11.8, 77.8], [11.35, 77.72], [10.85, 78.69], [10.95, 79.13], [11.14, 79.85]],
Mahanadi: [[20.3, 81.88], [21.2, 82.3], [21.47, 83.97], [20.47, 85.88], [20.27, 86.67]],
Brahmaputra: [[29.3, 85.0], [29.3, 88.9], [29.3, 91.1], [29.45, 94.35], [28.3, 95.4], [27.48, 94.91], [26.76, 94.2], [26.62, 92.8], [26.18, 91.74], [26.02, 89.98], [25.15, 89.7], [23.8, 89.75]],
Damodar: [[23.8, 85.1], [23.8, 86.43], [23.5, 87.3], [23.15, 87.85], [22.3, 88.1]]
};
})(window.JRF);


(function (J) {
'use strict';
var C = (J.CLASS = {});
C.pairs = {
'anc-books': 'h2-gupc', 'med-books': 'h4-src', travellers: 'h4-src', 'hrp-river': 'h1-hrp', 'hrp-feature': 'h1-hrp', 'hrp-excav': 'h1-hrp', councils: 'h1-het', 'council-kings': 'h1-het', tirthankara: 'h1-het', darshana: 'h1-het',
edicts: 'h2-ash', tinai: 'h2-sang', 'early-terms': 'h3-econ', 'temple-dyn': 'h3-rel', capitals: 'h3-char',
'med-admin': 'h5-madm', 'med-reform': 'h5-madm', factories: 'h5-trade', monuments: 'h6-arch', monuments2: 'h6-arch', 'sufi-place': 'h6-sufi', 'sufi-order': 'h6-sufi', 'bhakti-region': 'h6-bhak', doctrine: 'h6-bhak', painters: 'h6-paint', music: 'h6-paint',
'acts-year': 'h7-adm', rev1857: 'h7-1857', 'treaties-year': 'h7-bri', 'treaty-war': 'h7-bri', 'mod-year': 'h7-bri',
orgs: 'h8-soc', papers: 'h8-wom', rebels: 'h8-move', rebels2: 'h8-move', women: 'h8-wom',
inc: 'h9-inc', plans: 'h9-post', 'post47-year': 'h9-post', 'ca-committees': 'h9-post', 'ind-historians': 'h10-ind',
'p1-abbr': 'p1-ict', 'p1-ict-terms': 'p1-ict', 'p1-env-year': 'p1-env', 'p1-env-subject': 'p1-env', 'p1-pollution': 'p1-env', 'p1-he-year': 'p1-he', 'p1-polity': 'p1-he', 'p1-theory': 'p1-comm', 'p1-learning': 'p1-teach', 'p1-teach-terms': 'p1-teach', 'p1-res-terms': 'p1-res', 'p1-logic': 'p1-logic'
};
C.dyn = {};
var D = {
'h2-mag': 'haryanka shishunaga nanda', 'h2-mau': 'maurya', 'h2-pm': 'shunga kanva indogreek shaka kushana', 'h2-sat': 'satavahana', 'h2-gup': 'gupta vakataka', 'h2-har': 'pushyabhuti',
'h3-dec1': 'badami vengi rashtrakuta kalyani kadamba westernganga', 'h3-dec2': 'hoysala yadava kakatiya', 'h3-south': 'pallava chola pandya', 'h3-east': 'pala sena varman', 'h3-wn': 'pratihara paramara chandela chahamana gahadavala kalachuri chaulukya maitraka', 'h3-arab': 'ghaznavid hindushahi',
'h4-ds1': 'mamluk', 'h4-ds2': 'khalji', 'h4-ds3': 'tughlaq sayyid lodi', 'h4-mug1': 'sur', 'h4-mug2': 'mughal', 'h4-vij': 'easternganga gajapati vijayanagara bahmani adilshahi qutbshahi nizamshahi', 'h4-mar': 'chhatrapati peshwa',
'h5-front': 'safavid', 'h6-sikh': 'sikhguru', 'h7-bri': 'bengalnawab awadh nizam mysore sikhempire durrani', 'h7-adm': 'governorgeneral', 'h9-post': 'primeminister'
};
Object.keys(D).forEach(function (t) { D[t].split(' ').forEach(function (d) { C.dyn[d] = t; }); });
C.layers = { pre: 'h1-neo', hrp: 'h1-hrp', mjp: 'h1-mjp', ash: 'h2-ash', bud: 'h2-art', port: 'h2-trade', emed: 'h3-char', eur: 'h7-eur', r57: 'h7-1857', move: 'h8-move', nat: 'h9-gan' };
var EV = {
H1: [[/Rajatarangini/, 'h1-lit'], [/Prinsep/, 'h1-src'], [/Meluhha|Decline/, 'h1-hrp2'], [-7000, 'h1-neo'], [-1900, 'h1-hrp'], [-1380, 'h1-ved'], [-1000, 'h1-lved'], [-600, 'h1-mjp'], [9999, 'h1-het']],
H2: [[/Aryabhat|Brahmagupta/, 'h2-gupc'], [/monsoon/, 'h2-trade'], [/Satakarni/, 'h2-sat'], [-323, 'h2-mag'], [-305, 'h2-mau'], [-250, 'h2-ash'], [150, 'h2-pm'], [532, 'h2-gup'], [9999, 'h2-har']],
H3: [[/Mahmud|Ghazn|Sindh|Sulaiman|Alberuni|Subuktigin/, 'h3-arab'], [/Bengal/, 'h3-east'], [/Shankara/, 'h3-rel'], [/Pratihara/, 'h3-wn'], [/Chola|Uttaramerur|Takkolam|Brihadishvara|Vatapi|Kulottunga/, 'h3-south'], [/Chennakeshava/, 'h3-dec2'], [9999, 'h3-dec1']],
H4: [[/Vijayanagara|Bahmani|Gawan|Krishnadevaraya|Talikota|Charminar/, 'h4-vij'], [/Shivaji|Purandar|Sambhaji|Peshwa|Maratha|Palkhed|Third Battle of Panipat/, 'h4-mar'], [1266, 'h4-ds1'], [1311, 'h4-ds2'], [1504, 'h4-ds3'], [1545, 'h4-mug1'], [1707, 'h4-mug2'], [9999, 'h4-mug3']],
H5: [[/Dahsala/, 'h5-madm'], [9999, 'h5-front']],
H6: [[/Alai|Fatehpur|Taj/, 'h6-arch'], [/Tulsidas/, 'h6-bhak'], [9999, 'h6-sikh']],
H7: [[/Regulating|Charter Act|Pitt|Hastings|Proclamation|Durbar|self-government/, 'h7-adm'], [/Councils Act|Minto|1935/, 'h7-const'], [/Vellore|Revolt of 1857/, 'h7-1857'], [/Nizam/, 'h7-bri'], [1751, 'h7-eur'], [/Wandiwash/, 'h7-eur'], [9999, 'h7-bri']],
H8: [[/famine;|famine$/, 'h8-urb'], [/Gazette|Press Act|sati|Consent/, 'h8-wom'], [/Settlement|Ryotwari|Mahalwari/, 'h8-land'], [/Kol|Santhal|Indigo|Ulgulan|Moplah|Kisan/, 'h8-move'], [/railway|Factory/, 'h8-ind'], [/Naoroji/, 'h8-econ'], [9999, 'h8-soc']],
H9: [[/Kakori|Communal Award|Socialist|Muslim League/, 'h9-left'], [/Champaran|Kheda|Gandhi returns/, 'h9-gan'], [1885, 'h9-inc'], [1918, 'h9-swad'], [1934, 'h9-gan'], [1947, 'h9-ind'], [9999, 'h9-post']],
H10: [[/Subaltern/, 'h10-ind'], [1377, 'h10-anc'], [1824, 'h10-ren'], [9999, 'h10-phil']]
};
C.event = function (e) { var l = EV[e.u] || []; for (var i = 0; i < l.length; i++) if (typeof l[i][0] === 'number' ? e.y <= l[i][0] : l[i][0].test(e.t)) return l[i][1]; return ''; };
var S = {};
[['h10-anc', 'greek chinese church islamic'], ['h10-ren', 'renaissance erudite enlight romantic rankean positivist whig'], ['h10-phil', 'speculative marxist idealist analytic relativist annales micro cultural postmodern postcolonial gender global quant']].forEach(function (x) { x[1].split(' ').forEach(function (s) { S[s] = x[0]; }); });
function of(x) { return !x ? '' : x.r === 'I' ? 'h10-ind' : /^(vico|hegel|herder)$/.test(x.id) ? 'h10-ren' : S[x.s[0]] || ''; }
C.extra = {};
[['h1-hrp', 0, 1, 2], ['h1-pre', 3], ['h1-het', 4], ['h1-mjp', 5, 6], ['h1-ved', 7], ['h1-neo', 8], ['h2-mau', 9], ['h2-ash', 10, 11], ['h2-sat', 12, 13], ['h2-gupc', 14], ['h2-pm', 15], ['h2-gup', 16, 17], ['h2-trade', 18], ['h2-har', 19],
['h3-dec1', 20, 21], ['h3-south', 22], ['h3-char', 23, 24, 25], ['h3-rel', 26, 27], ['h3-arab', 28], ['h4-mug2', 29], ['h4-ds3', 30], ['h4-vij', 31, 32], ['h4-mar', 33, 36, 37], ['h4-src', 34], ['h4-mug1', 35], ['h5-sadm', 38, 40], ['h5-econ', 39], ['h5-madm', 41, 42, 43], ['h5-dadm', 44], ['h5-trade', 45, 46],
['h6-sufi', 47, 48, 49, 53], ['h6-arch', 50, 51], ['h6-paint', 52], ['h6-bhak', 54], ['h7-bri', 55, 56], ['h7-adm', 57, 58, 59], ['h8-land', 60, 65], ['h8-econ', 61], ['h8-soc', 62, 64], ['h8-move', 63], ['h9-gan', 66, 71], ['h9-inc', 67], ['h9-post', 68, 69], ['h9-ind', 70],
['h10-meth', 72], ['h10-phil', 73, 74, 75], ['h10-ind', 76], ['p1-teach', 77], ['p1-res', 78], ['p1-comm', 79], ['p1-logic', 80], ['p1-ict', 81, 82], ['p1-env', 83], ['p1-he', 84]].forEach(function (x) { x.slice(1).forEach(function (i) { C.extra[i] = x[0]; }); });
C.historian = of;
C.histo = function (p) {
var H = J.H, x = null; if (!H) return '';
if (p[0] === 'rw') x = (H.works[+p[1]] || {}).h; else if (p[0] === 'ry') x = (H.exact[+p[1]] || {}).h; else if (p[0] === 'ra' || p[0] === 'rs') x = H.byId[p[1]];
else if (p[0] === 'rk' || p[0] === 'rkm') x = H.byId[(J.hConcepts[+p[1]] || {}).h]; else if (p[0] === 'rq') x = (H.quotes[+p[1]] || {}).h;
else if (p[0] === 'rn') return (H.school[p[1]] || {}).r === 'I' ? 'h10-ind' : S[p[1]] || '';
else if (p[0] === 'rc' || p[0] === 'rt') return p[1] === 'I' ? 'h10-ind' : ''; else if (p[0] === 'rm') return /I$/.test(p[1]) ? 'h10-ind' : '';
return of(x);
};
})(window.JRF);


window.JRF = window.JRF || {}; window.JRF.QMASK = {"sum":"y3z155.87820","keep":"////////////////////////////////////////////////////////////////////////////////9//////////////////+/////z8wMDAwMDAwMDAwMLC6uro6MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAw8P//////////////99///+/////7///7/f+//////u///97///////3+//1+vj/9b9+3////////////////////////////////////////////////////////////////////PzAwMLC6uro6MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDDw////9v/v/7/////////v16////+3/7//f7+/z9/F//e3/z/r/3/+/v///////////////////////////////////////////////////wMDAwMDAwMDAwMDAwMDAwMDq6urq6urq4urq6ur/////7/3du9ffnVr78h24P+e3Cqowv///////////////////////////z8wMDAwMDAwMDAwMNCb63RBEYAAAPT///f//////z0wMDAwMDAwMDAwMDAwMDCw9zW3SWEUAZhAhFTw//////////////8/MDAwMDAwMDAwMDAwMPB+rW35syACJIAI//9//////////z8wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDDw/+//vbvX+v6WmWNjdlYNinUH/v//////9////////v///////wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP////////t/fv////3ff/Wf/7/67f7/p/n+++e/L/37v//////////////////////////////////////////PzAwMDAwMDAwMDAwMDAwsLo6MDCwuro6MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMPDf/f///+/////+/+////7//////9/ef///f+v/X1/f3/s3/+v/f7/+////////////////////////////////////////////////////////AwMDAwMDAwMDAwMDAwNv7K/LgMggDAAI8P////////////+rK4sDAwMDA6urCwMDA/95KDMggJgAggjw///////////n/wMDAwMDAwMDA6uri6ujK6sDq6urAwMD+//9fd+mp8rSJeJHMBceNi78//v//////////////////z8wMDAwMDAwMDAwMDAwMDAw8O7h7vwhQ7r5LGWUYPz///////////////8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP/////3/n9///u///////9z////////+3/P////n9/////7/73/79/f+7/9/////////////////////////////////////////////////////////////8DAwMDAwOrq6urAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD///////////////r/e3e//3m+nZ/fPet8v1f2f/+////////////////////////////////////////AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD//////7f39/TX+37/d/+l7fm/e/f/3Tt9950////////////////////////////////////AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP/////97/97/c//8vnv/enZJPWBTfH////////////////////////////PzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAw8P//9f//+G/3/56Ot/tO5P//vmHms9517/////////////////////////////////8DAwMDAwMDAwMDAwP3kVUgeaEABAL//v///////+8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA//+//3P/+e///1rf/Z2/nfz796/bd/ab////////////////////////////////wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCAwMDAwP/////+/9v/31/3X///3YntfR71fbLt6z8yt32////////////////////////////////////PzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDDw/9+////r1dH/K5cCemlLf8/mNP////////////////////////8/MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAw8P////f//////////////////////////////////f/+93/////////f/v////799/////7//f////9ff/n/2///////////////////////////////////////////////////////////////////////////////////////////PzAwMDAwMDAwMDAwMDAwMDAwMDAQMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDDw///+7//3/3///////+/v7///b//3/f/f/7/339vvn97e9z9+j/////////////////////////////////////////////////8/MDAwMDAwMDAwMDAwEDAQEDAwEBAwMDAwMBAwMDAwMDAwMDAwMDAwMDAwMPD//+/////7//0/////97/339//v//vxt72f9c//fP2P/b/////////////////////////////////////9////z8wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAw8P//7//////v//37//7/z//97//////+ve7979/bzv/ffn/+Pf77f/r//9////////////////////////////////////////////////////////////8DAwMDAwMDAwOrq6urAwMDAwMDAwMDAwMDq6urA//v8/7f/+d6//1nve/frPxv6TZgb+z///////////////////////////8/MDAwMDAwMDAwMDAwMDDwfxjoOmA1MEAAQ+T////////////v/wMDAwMDAwMDAwMrqwMDAwMDqwMDA//bvrNuvG+C7UcT3yiUQsz///////////////////8/MDAwMDAwMDAwMDAwMF89jhK0mAgQgPz/v/////////8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD/////7u34u837/bfldvzF6ryawdf/////+//////////////////////AwMDAwMDAwMDAwMDAwMDAwMDAwP/f5+93wxm5lgmpQZGIIz///////////////////8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP////ff3/////73972fXX/f3/7//m/fbebXv5h8/7/////////////////////////////////////PzAwMDAwMDAwMDAwMDAwMDAwMPB/z9+jb24DbMTJBvAC6v//3///////////////AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA/////////////v///////////////7+f//////3///99v/9//v//////7//+3/3e3/3/P/7/////////////////////////////////////////////////////////////////////wMDAgOLq6urq6sDAwMDq6uriwMDAwMDAwP/X7v9375rW/1e/vyBpm7sRRjI////////////////////////vzi4uji6OrKyMjCwuLq6sLK6uro68L+zlok50AmCwoCg+lqKEf7///f7//////////////8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA/////b/f+Z1/vu59v7u/96b4Y7d6YoPU////////////////////////////////wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA///v9/3vff//9vHro9vOQx7tr9Z///////////////+///9//////8/MDAwMDAwMDAwMDAwMDAwMDAwMDDw//t+/90t6ismRxOIpDkB/v///////////////////wMDAwMDA2EAAADw5//v/gMDAwMDAwMDAwEAAMCP//8/MDAwMDAwcEAAAADA//////8DAwMDAwEAAMC/7/+/uLo6MLC6urI6MDAwMDAwMDAwMDAwMDAwMDAw8O/9f3+r+/v5j/sbn/P9a1Z8TrUK/f//////////////////////////PzAwMDAwMDAwMDAwMDAwMDAwMDAwMDDw/25vN+k/Oqae6Xjj3mpRlen//////////////////+///wMDAwMDAwMDAwMDAwMDA1+zJ/JJFMAEQCNA/P9///////////8/MDAwMDAwMDAwMDAwMDAwMDAwMDAw8Pf//3fu/LlxOqUBPcbHhjX/////////////3//////fPzAwMDAwMDAwMDAwMDAw8P1zMH5coAglKQDA//////////////8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP/7/+1n3fXv/dzTsZ7x6/yKxBo5Pz/////////////////////////P7C6ujgwsLq6MjowMDAwMDDwnX7VHJT+UM0sciCA/f//X/7///////3//gMDAwMDAwMDAwOfhYADFAAA8P////////8DAwMDAwMDAwMDA5+mYhgABIGA/P////////6/OrC6OjAwMDAAMDAwMDAwMPDr7XaTxqAh2IgVBBX8////////////////AwMDAwMDAwOriyMDAwP/Zy1jNEMSABAS8P//f//////v//8DAwMDAwMDAwMDAwMDAwMDAwMDf9/9/4OOeglu+qFAhAD8/////////////////z8wMDAwMDAwMDAwMDAwMDAw8O/9tpgnpXrgUqgggfz///////////////8CAwMDAwMDAwMDAwMDAwN/b2FU5jVRCJAsAvz/9///////////PzAwMDAwMDAwMDAwMDAwMDAwMDAwMPD/fvX+/Ne39hc+UIVIqAZP//////////9//////////58kZQABAHBy8p8kyae5WQEAAJIkacLCAAAAf5JUAQQAQJIk7w/CBQCAQJLkLUACAAAkSd4hMAAAQJIkX/ZACQAIwP8nSZIk/73/fw4AABCTJNkVMZ8AAAA+SQD8/ydJkuT/H9pVCUAgQJIDhAAASJIkSf7//zalggsCJElyDw4WAwAAJEmS5P23/ZpCQBBAkiRJ8v/ff3UdgAgwSYYBAgAgSfJQlzMAAAAkyURAAAAkSfLfH/MCQEAASVIIFAAASZL3gAgAAJAkLQABAJAkRwABAJAkAJIk+XpySAAQAJIEQJIASBIASXIIEAAASXIBEAAASdIIEAAASQIgSQAkCYD//0+SJEny/1d/64YJAuA/SXJ6BgEAAD5JxgACAOBPsgEQAACfJACSnAAEAMD///9JkiRJkvz/f/+7pIsZSJIkSZK8/z+//0QdWEmSZPtJYAAQAEiyBBAAAEmSTwQIAACQJPkChAAAAP/3EBAAAOD//7/3chEIQADw////8r9mG0USgP9PkiRfxbUPCBAAkCTJLTdFARAAkCRFAgEAcJIkgwIBAPD////////////////////f////3/fYDwiSpIEgAACSZAkgAACSJI9IEAAAIEkyAgIA4P/////////////////////////////////////////////////////////////9//////////////////////////////////////dPSPAjDBAxAAgAEAQAAAAIASUYIBAAAAAggAAAAAAAAgIAAAAAAABAAAAAAIAAAAAAAAAAQAAAAAAAAAAAAAAAAECAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAgAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//1999d9f1X1dfV93111/fdV1ddXX3X11Vd9d1VVVd1XV1d1dVVdVVVVVVfXVVVVUVVVVdVVVVVVXVF3VV1VVV1X1VVV1VVdVVdV///3/7/+3/3v///njv9u156n//uM1KfWr9p5I9W52CQdlwtS/XD7lqRiYnOwaCmiYDCn0yPO+J9oIGjjqJijuIUg3BQAtTkOU1mAWheaAoDGnvIEhAgQFUQ6hwIpINKEAmlGglQCXLAOQAicQGAwAQQQKKgRMFhiMpJICABEBECQgCAjYECAgAQAQGIMAJQAwACABiFQQMJAKBBAAiQIgICCFgACRAEIAFCQBAkAAAJEgIEACgEUwQAgQRAAIAAgoAAIAABgAAIgUIAAEQChIJkAAQMQiMRQMgBAAAIhCACAGgAAkAuABMAAEGgAAAEAIIRIAAEAAAAGB//////3///////////////9////f/f3199///f////3/f9ff///f/9///ff/V/////3/1f/9f93/d//33/99f/9//9f1//f939////+7v7/fsqr/DieFUgDUqAYdCXyiAfQYRCKJVCCGAoIJxABQEQgAUIsEBAgIMAEARAQJAAgAlCA8AAQBAMCgIIoCACBAAAyGQAAAAFGAwAEIQwQAAIEQESCEAUAAAIAAYAAAIAAAFABBQAQBAAAABJQABAAEAIAIAAAAAAAAAAAAgQAAACIAAQAAABEAAAAAAAAABAIAAAAAAAQBQSAACAAAAAEAACAAAAAAAAAAAAAAAIAAAAASAAAAQAEIEABCAAAgAAIAAAAEAQAAARAAAAgAAAAAEAAgAAgAAEAAAIAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAABgP//9/////ffd/3ff/f/f/9/9f///f/39399fd/ff/fX/9/911dfVf/99dX91//319/311fV31dXd31d1dX99Vd3df99d1XV1V1d1f/////////////////v/////7/3////////33/////dv77/z///6//t+//f/9////d+7fv////7+7f////7//097/9/3vv/99/A/29////+73f+93/f9/9v9/8f/7/v/97417x/+f5u+79Z/9//f3a/9f/vv3S17/299v/fnf1P//92835v/fu9/qf/zv1d/8jP/+Zb/f59nu/M9197Hve//Wjd+7M6/0yyf/vv3bg2//dd/tW7+f/vzJ49/NXeZz/08eO/uS38ceKc/9wmXf/sGV/hsvvKu7tfVfXPVpTt55Otf/+rv/c++b59fx2tl9RxLbrorYXm99v///////////////////////////////////////9f///////////////////////9////////////////f///3/////////f//3f3dtrf1+/vt93/l/3v/eXvX//xl/r/39G1/0rv/4/vvn6/7/239/1ve353zPv9+71rfPf/+O7+/7usLe+r/P7t/3X+b77+ff7/55/9rQubHx2fNB/1//mfLn//D/eX+85s/zY//f38f+yp62/9dvvS71e9/XVf5//N5c/9r/HS97p79euzvwrv+675Pb5Ou9b73Xafst5i2NdXtG/Wnm9R7hyp72fi5Vr9LfZX2vsqmlh/+/rJ41GO3z/9V9t/2m/+Pqe6x3++1Jn7s3bf9/3mv527/dO+e49PXXcXnPOTn/4/v6c0Ztep7/b31cOzdryX+z/5/50keXPn////9////////////////////////////////////////////////////////9///////d///9/3////////9////////////X/9mQM0AAAiAAAAAAAAIAAEBAIAEAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHd/f19dVVX1VV93V11VVVVV1VXdV1dVVVVVVV1VFFVf1VVVUVVVVVddXVVVVVVVRVVRVVXVVV1dVVVRRXVVVVVVVVVXVRVVVVFV1f////3/////////+v3tP///////v19/9/+579+f/er/v9/3//4q3730//lv583v//37V++2+v/6vn/sepfP/8X1t+5dPrD/Vxuzxze2n/SP3t6gdx/NvfSiB7+//KgfPMP5fOkYqWPZdaXz7fBrYMb4GVF0gotm17z2+GLCMS2j0vfHDG3e+HmPqNw7nObs/kidzVnxIFzZzpXxZkcf0j9mVc0BEBJZx2TkX2bvwmfi2MNwSEJhdfAOxQumgHkAEloLJrEhKowWpFFxQLBiMkryFQETlanm8Ug+ZgSSlgjUVMiAVBZzeAWCfM0EdoOsE6ywBCigDaBuHor//////////////////////9////////f////99///f///f//////////9//39/33/////3//////f/9/////9///d//////9///////7/v/9Y/91+vu7O//T/N35xwb7wdMR/k7mpBH2sn6oPQHyYU6k4AEyZWFfnQBWAbzFecjfAA5DerrCagqwSIwIPADv+IKLssAghT2CAQAYB1lQOIMwfkBFBTDggCAACJAYAGAMYJAYAFgIAgAgGhAEKAEk0+FCANIAkAIRSBCANAAAABAMjBFEAgAIAAEFAERIEAQAQATEIGQgAkBChChiAAAAAESgAAABB0AAUgUAIAAAAABABgABhAaAAAgQsBECAAGgAAAYEAAAEQBAASAAAAAAAFAACAAIQRKABAgEAAAQQQIEAgAEoAAEIQAAAEQCAAAAAiBKA//////////////3//f////9//3f/9/99///3/3/333/3d339f///V////39//3/3f3//93//f133///3f3/f3/393f/ff3///V3/////////////7/////99/////+///9/////7+797//33b3//1+/+//7//f++e++/7/v7/v//9f//273/9e96/53f/X5fvd/0r/y/+++5bfj/f+98/3v79t5/9/5i6X12894H+fn+3v9m16v+z096fvfW5GNb+5Y357Oj47jt853u8bm93p3/5W+39uvq+DFhLw///b/I9hW2rKA03vKl/fyKIIj0LLHe4xaJT9/65O9VX/e1/Pe0BNR7nqu8NxZiy7kuy75xg8sn3lp9zIcW7xprfravSN9FfvlZ2rfVHUl30N0bk++eclyX6++WQkEmjNcO1wSUDD5hhP////////////////////////////////////3////////////////////f////f///////////f//////9//////9///3/////////2f/dlt4wtW4V0QEiHFlBYwSI5iESnkECIgBIAIRABhAJIQACCmAIAACUAAIAGEAAAAAQAQAEAgAADKCAAAUAgABAAAgAEAAAQAEEAAIAAgAAAAAAAIQQCAQAMAAAAACBAgIAAAAAAAgAgAAACAABAAAhAIAAICAAQAAIAAAEAIEAgAAAAAAAACAAAAAAAAAAEAAAAEAAAAAAAAAAAAAoAABADAEAAAAAAAAAAAAAAAAAAAACAAAAAAAAIAAAAAIAAAQAAAAACACAAAAAQAAAAAAAAAAACABAAAAAgAAACAAAAEAAEAAAAIAAAAAAAAAAAAgAAAAAAID//////////f/3f/V9Xd/93X/f9/X//1f31df11ffd//1//dd/X1/V/VX93VdX1VVV1dVffX1d1f3Vd1VV11Vd1199X1VXX33XVfX////////3//////v//////////7//6//////////////v/9////////7/////////////////7////////v////3///////////////////v3///////////////+//////f////7/3//3/v//////////////////9///////////79/+////9////v9////////v///+/////////////////////+///////9/7/////////+9v//9T5IkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZLk/779vstx/vys/Lz8Pri8vHy8nPx4vDisqMw8GDw0vDws6Aw4MLw8JDhcDLwMqCwsNDy0IKA0rKQsKLQkCDwggCw4KIysvCw0OCzw///////9q///bdv1/d+3/9vHffu+bf8+edv+v5q3bdv3epu2bfquL4ppedi+ZdOuhci2bYfUD5ryaX+0LZGGbBMSIVs2DcOUbNL2/9/vf/+++27vHv2r7a60b+l7+Kquu5Kz8/KsqZQ5qKiIjp2qp4wjICk8KiIG9xsJCg6AoooMoiYAAKiiioLCOKIIAgaIgCCgi7Lg///+vv/v66+/r+66r6/qqq/arrqr7Lqprq6qqqqjirqqqjmiqIoKqiKIiKKOCqqqjigqqoqqIKiqqqKiqiqgqiqqKqgiqqooKiro//////////////////f//////////////////////////7///////////////////////7//////v////////////////3///////VdVV1JVVREVVUBFVQVVFRUFFBEBFFAFUQRFFREUARVBABRAAABQBEUBFQAQEQABQFAAEAEAUVRUABAAABQAABUFBAABARAAQEHk/////////////////7/v////////7b/P8///f3v/vrs6/+/bt/ezf/f+32//e7//v/+79fvre//dr293+1//r+n7f/63/X7d/+f/zyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////9v///////////9/////38///////v/b//7/b/5/9/23/////3ff//2f3/98z/vf/7/fXnv//////f339fv3v8/3+5f//////5z/VX5OyRO1ABAMCAREAAIgAAAAAABEAEAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////////////////////////////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////z9JkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAgBIkCRBkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ8v///////////////////////////////////////////////////////19VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//////////////////////////////////////////////////////////////////f//////////////////v//////////9////////////////7////v/////////////////////////////v9///////////+//v/////////9///7//////////f7///////////7/v/////////7/7//////////n///////////f///////////f////////////////////9//////////v///7///7//9///////f///v/////v///////97///////////f3v//////////f/v//////7v9/////////6/9/////3////+///7f////3/f//////3////////////7///////////v/9///////v///f////+//+///////////////////9VVVVVVVVVVVV1VVVVVVVVVVVVVVVVVVVVVXVVXXVVVVVVVVVVVVVVVVVVVXVdVVVVVVVVVVVVVVVVVf////u////vvr77rqq7++vq//+/v+qqqr++r+r////+/6ur6//v/+//u6rqqqqrqv7/////r6r6+/+q/ru+/uu/iurv++76+/u7q/+/rur////////+vq///////////////////7//v+/+7r/+v/76////u///v7/7//uru/6ruvr/v6rq/76q//q+qppSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUpIkSZIkSZIk/////////////////////////////////////////////////////////////7///////////3//////9//////////+///////7//////3/////////////////////9//////////3///////////////////////////////9/////////3///////9//////////////////////////////////////7////////////////////////////////9/////////////////////9e///////9/////////////9//v////////u7f//3////vf//+//+//v//d/+//////f//////////////////////////////////////////////////v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3/////////////////Dw=="};


(function (J) {
'use strict';
var G = (J.G = {});
var Q = J.Q, rng = J.rng, hash = J.hash, shuffle = J.shuffle;
function fmtYear(y) { y = +y; if (y < 0) return (-y) + ' BCE'; if (y < 1000) return y + ' CE'; return String(y); }
G.fmtYear = fmtYear;
function sent(t) { t = String(t || '').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1).replace(/[.;]?$/, '.') : ''; }
var COMMON = {}, NAMED = {}, seen = null;
'moneylenders bill child university reliable action traps counting recurring interpretive collective domination reading despotic recent tracing prison description transfer shaping intensive temporarily treating why nationalist nationalism retired supported shifted assassinated infant lenient puppet rival matrimonial two-thirds scholar-king maharaja son-in-law'.split(' ').forEach(function (w) { COMMON[w] = 1; }); 'major minor pillar rock'.split(' ').forEach(function (w) { NAMED[w] = 1; });
function census() {
seen = {}; J.topics.forEach(function (t) { t.p.forEach(function (x) { var re = /(^|[.!?:;("“]\s*)?([A-Za-z\u00C0-\u024F][\w\u00C0-\u024F’'-]*)/g, m, k; x = x.replace(/\*/g, ''); while ((m = re.exec(x))) { k = m[2].toLowerCase(); if (m[2] === k) seen[k] = (seen[k] || 0) + 1; else if (m[1] === undefined) seen[k] = (seen[k] || 0) - 1; } }); });
}
function inner(t) {
var w = /^([A-Z][\w\u00C0-\u024F’'-]*)(?![.\w])/.exec(t), k; if (!w || /[A-Z]/.test(w[1].slice(1)) || (w[1].length === 1 && w[1] !== 'A')) return t; k = w[1].toLowerCase(); if (!seen) census();
return !NAMED[k] && (COMMON[k] || seen[k] > 0) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
}
J.UI_list = J.UI_list || function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };
G.sent = sent;
function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
function pick(arr, n, r) { return shuffle(arr, r).slice(0, n); }
var pairById = {}; J.pairs.forEach(function (p) { pairById[p.id] = p; });
var dynById = {}; J.dyn.forEach(function (d) { dynById[d.id] = d; });
G.topic = J.topic; G.unit = J.unit;
G.dynasty = function (id) { return dynById[id]; };
G.pairCat = function (id) { return pairById[id]; };
function disp(p, v) { return p.year ? fmtYear(v) : v; }
var KIND_NAME = { mcq: 'Single answer', mt: 'Matching lists', ch: 'Chronology', st: 'Multiple statements', s2: 'Statement I and II', ar: 'Assertion and Reason', math: 'Calculation', di: 'Data interpretation', cp: 'Comprehension' };
G.KIND_NAME = KIND_NAME;
function right(p, v) { var R = disp(p, v); return p.low && !J.CAPITAL.test(R) ? R.charAt(0).toLowerCase() + R.slice(1) : R; }
function fact(p, it) { var R = right(p, it[1]); return p.st ? tidy(p.st.replace('{L}', it[0]).replace('{R}', R)) : it[0] + ': ' + R + '.'; }
function tidy(t) { return t.replace(/\b(T|t)he (CITES|NITI Aayog)\b/, '$2'); }
function pairText(p, L, R) { return L + ': ' + disp(p, R); }
function tableName(p) { return 'Fact table: ' + p.lh + ' and ' + p.rh.charAt(0).toLowerCase() + p.rh.slice(1); }
G.inner = inner; G.fact = fact; G.right = right; G.disp = disp; G.tableName = tableName;
function yearPool(p, R, r) {
var yr = +R;
var others = uniq(p.items.map(function (x) { return x[1]; }).filter(function (x) { return x !== R; }));
others.sort(function (a, b) { return Math.abs(+a - yr) - Math.abs(+b - yr); });
var near = others.slice(0, 8);
[1, 2, 3, 5, 7, 10, -1, -2, -3, -5, -7, -10].forEach(function (d) { var c = String(yr + d); if (near.indexOf(c) < 0) near.push(c); });
return shuffle(near, r);
}
function genPF(cat, i, v) {
var p = pairById[cat], it = p.items[i], R = it[1];
var r = rng(hash('pf|' + cat + '|' + i + '|' + v));
var pool = p.year ? yearPool(p, R, r) : shuffle(uniq(p.items.filter(function (x) { return x[1] !== R; }).map(function (x) { return x[1]; })), r);
var po = J.placeOptions(disp(p, R), pool.slice(0, 6).map(function (x) { return disp(p, x); }), r);
return { k: 'mcq', q: p.fq.replace('{L}', it[0]), o: po.o, a: po.a, ex: fact(p, it), u: p.u, src: tableName(p) };
}
function genPR(cat, i, v) {
var p = pairById[cat], it = p.items[i], R = it[1];
var r = rng(hash('pr|' + cat + '|' + i + '|' + v));
var pool = shuffle(uniq(p.items.filter(function (x) { return x[1] !== R; }).map(function (x) { return x[0]; })), r);
var po = J.placeOptions(it[0], pool.slice(0, 6), r);
return { k: 'mcq', q: p.rq.replace('{R}', disp(p, R)), o: po.o, a: po.a, ex: fact(p, it), u: p.u, src: tableName(p) };
}
function pick4distinct(p, r) {
var idx = shuffle(range(p.items.length), r), out = [], L = {}, R = {};
for (var k = 0; k < idx.length && out.length < 4; k++) {
var it = p.items[idx[k]];
if (L[it[0]] || R[it[1]]) continue;
L[it[0]] = R[it[1]] = 1; out.push(idx[k]);
}
return out;
}
function genPM(cat, seed) {
var p = pairById[cat], r = rng(hash('pm|' + cat + '|' + seed));
var ix = pick4distinct(p, r);
var left = ix.map(function (i) { return p.items[i][0]; }), right = ix.map(function (i) { return disp(p, p.items[i][1]); });
var q = Q.mt('Match List I with List II:', left, right, ix.map(function (i) { return fact(p, p.items[i]); }).join(' '), [p.lh, p.rh]);
q.u = p.u; q.src = tableName(p); q.ix = ix; return q;
}
function genPS(cat, seed) {
var p = pairById[cat], r = rng(hash('ps|' + cat + '|' + seed));
var ix = pick4distinct(p, r);
var truth = ix.map(function () { return r() < 0.55; });
if (truth.every(Boolean)) truth[Math.floor(r() * 4)] = false;
if (!truth.some(Boolean)) truth[Math.floor(r() * 4)] = true;
var stm = [], ex = [];
ix.forEach(function (i, k) {
var it = p.items[i], R = it[1];
if (truth[k]) { stm.push(pairText(p, it[0], R)); }
else {
var wrong = shuffle(p.items.filter(function (x) {
return x[1] !== R && !p.items.some(function (y) { return y[0] === it[0] && y[1] === x[1]; });
}), r)[0];
if (!wrong) { truth[k] = true; stm.push(pairText(p, it[0], R)); }
else stm.push(pairText(p, it[0], wrong[1]));
}
ex.push(fact(p, it));
});
var q = Q.st('Which of the following pairs (' + p.lh + ' and ' + p.rh + ') are correctly matched?', stm, truth, ex.join(' '));
q.u = p.u; q.src = tableName(p); q.ix = ix; return q;
}
function wrongFor(p, it, r) {
var c = p.items.filter(function (x) {
return x[1] !== it[1] && !p.items.some(function (y) { return y[0] === it[0] && y[1] === x[1]; });
});
if (p.year) {
var y = +it[1];
c = uniq(c.map(function (x) { return x[1]; })).sort(function (a, b) { return Math.abs(+a - y) - Math.abs(+b - y); }).slice(0, 5).map(function (v) { return [it[0], v]; });
}
return shuffle(c, r)[0];
}
function genPN(cat, seed) {
var p = pairById[cat], r = rng(hash('pn|' + cat + '|' + seed));
var ix = pick4distinct(p, r), odd = (seed % 2 === 1), k0 = Math.floor(r() * 4), opts = [], ex = [];
ix.forEach(function (i, k) {
var it = p.items[i], flip = odd ? (k !== k0) : (k === k0), w = flip ? wrongFor(p, it, r) : null;
opts.push(pairText(p, it[0], w ? w[1] : it[1]));
ex.push(fact(p, it));
});
var q = odd ? 'Which ONE of the following pairs (' + p.lh + ' and ' + p.rh + ') is correctly matched?' : 'Which ONE of the following pairs (' + p.lh + ' and ' + p.rh + ') is NOT correctly matched?';
return { k: 'mcq', q: q, o: opts, a: k0, ex: ex.join(' '), u: p.u, src: tableName(p), ix: ix };
}
function pairSentence(p, L, R) { return p.st ? tidy(p.st.replace('{L}', L).replace('{R}', right(p, R))) : L + ' is matched with ' + disp(p, R) + ' (' + p.lh + ' and ' + p.rh + ').'; }
function genP2(cat, seed) {
var p = pairById[cat], r = rng(hash('p2|' + cat + '|' + seed));
var ix = pick4distinct(p, r).slice(0, 2), t = [r() < 0.5, r() < 0.5], st = [], ex = [];
ix.forEach(function (i, k) {
var it = p.items[i], w = t[k] ? null : wrongFor(p, it, r);
if (!t[k] && !w) t[k] = true;
st.push(pairSentence(p, it[0], w ? w[1] : it[1]));
ex.push(fact(p, it));
});
var q = Q.s2(st[0], st[1], t[0], t[1], ex.join(' '));
q.u = p.u; q.src = tableName(p); q.ix = ix; return q;
}
var ROLE = {
governorgeneral: { who: 'Governor-General or Viceroy', all: 'Governors-General and Viceroys' },
primeminister: { who: 'Prime Minister of India', all: 'Prime Ministers of India' },
sikhguru: { who: 'Sikh Guru', all: 'Sikh Gurus' },
peshwa: { who: 'Peshwa', all: 'Peshwas' },
chhatrapati: { who: 'Maratha Chhatrapati', all: 'Maratha Chhatrapatis' }
}, HOUSE = { haryanka: 'the Haryanka dynasty of Magadha', shishunaga: 'the Shishunaga dynasty of Magadha', nanda: 'the Nanda dynasty of Magadha', mamluk: 'the Mamluk (Ilbari or Slave) dynasty', vijayanagara: 'Vijayanagara', mysore: 'Mysore', bahmani: 'the Bahmani kingdom', sikhempire: 'the Sikh Empire' };
function house(d) { return HOUSE[d.id] || 'the ' + d.name; }
function belongs(d) { return 'belonged to ' + (/^(vijayanagara|mysore|bahmani|sikhempire)$/.test(d.id) ? 'the rulers of ' : '') + house(d); }
G.house = house; G.belongs = belongs;
var nameDyn = {};
J.dyn.forEach(function (d) { d.live = d.kings.map(function (k, i) { return { k: k, i: i }; }).filter(function (x) { return !x.k.skip; }); d.kings.forEach(function (k) { (nameDyn[k.n] = nameDyn[k.n] || []).push(d.id); }); });
function roleOf(d) { return ROLE[d.id] ? ROLE[d.id].who : 'ruler of ' + house(d); }
function genDS(did, k, prev) {
var d = dynById[did], a = d.kings[k], b = d.kings[prev ? k - 1 : k + 1];
var r = rng(hash((prev ? 'dp|' : 'ds|') + did + '|' + k));
var others = d.live.filter(function (x) { return x.k.n !== a.n && x.k.n !== b.n; }).map(function (x) { return x.k.n; });
var near = d.live.filter(function (x) { return Math.abs(x.i - k) <= 3 && x.k.n !== a.n && x.k.n !== b.n; }).map(function (x) { return x.k.n; });
var pool = uniq(shuffle(near, r).concat(shuffle(others, r)));
if (pool.length < 3) eraPeers(d).forEach(function (x) { x.live.forEach(function (y) { if (y.k.n !== a.n && y.k.n !== b.n) pool.push(y.k.n); }); });
pool = uniq(pool);
var po = J.placeOptions(b.n, pool.slice(0, 5), r);
var q = prev ? 'Who immediately preceded ' + a.n + ' as ' + roleOf(d) + '?' : 'Who immediately succeeded ' + a.n + ' as ' + roleOf(d) + '?';
return { k: 'mcq', q: q, o: po.o, a: po.a, ex: (prev ? b.n + ' (' + b.r + ') preceded ' + a.n + ' (' + a.r + ')' : a.n + ' (' + a.r + ') was followed by ' + b.n + ' (' + b.r + ')') + '.', u: d.u, src: 'Dynasty: ' + d.name, dyn: d.id };
}
function eraPeers(d) { return J.dyn.filter(function (x) { return x.id !== d.id && x.era === d.era && !ROLE[x.id]; }); }
function genDM(did, k, v) {
var d = dynById[did], a = d.kings[k], r = rng(hash('dm|' + did + '|' + k + '|' + v));
var peers = shuffle(eraPeers(d).map(function (x) { return x.name; }), r);
var po = J.placeOptions(d.name, peers.slice(0, 5), r);
return { k: 'mcq', q: a.n + ' (' + a.r + ') belonged to which dynasty?', o: po.o, a: po.a, ex: a.n + ' (' + a.r + ') ' + belongs(d) + (/dynasty/.test(house(d)) ? ', which' : ', who') + ' ruled from ' + (d.capital || d.region) + '. ' + sent(a.f), u: d.u, src: 'Dynasty: ' + d.name, dyn: d.id };
}
function genDN(did, seed) {
var d = dynById[did], r = rng(hash('dn|' + did + '|' + seed));
var ins = pick(d.live, 3, r).map(function (x) { return x.k.n; });
var names = {}; d.kings.forEach(function (k) { names[k.n] = 1; });
var outPool = [];
eraPeers(d).forEach(function (x) { x.live.forEach(function (y) { if (!names[y.k.n]) outPool.push(y.k.n + '|' + x.id); }); });
var out = shuffle(outPool, r)[0].split('|');
var opts = shuffle(ins.concat([out[0]]), r);
var role = ROLE[d.id] ? ROLE[d.id].all : 'rulers of ' + house(d);
return { k: 'mcq', q: 'Which of the following was NOT among the ' + role + '?', o: opts, a: opts.indexOf(out[0]), ex: out[0] + ' ' + belongs(dynById[out[1]]) + '.', u: d.u, src: 'Dynasty: ' + d.name, dyn: d.id };
}
function genDC(did, seed) {
var d = dynById[did], r = rng(hash('dc|' + did + '|' + seed));
var pool = d.live.filter(function (x) { return x.k.n.indexOf('(2nd') < 0 && x.k.n.indexOf('2nd term') < 0; });
var ch = pick(pool, 4, r).sort(function (a, b) { return a.i - b.i; });
var role = ROLE[d.id] ? ROLE[d.id].all : 'rulers of ' + house(d);
var q = Q.ch('Arrange the following ' + role + ' in chronological order:', ch.map(function (x) { return x.k.n; }), 'The order is ' + J.UI_list(ch.map(function (x) { return x.k.n + ' (' + x.k.r + ')'; })) + '.');
q.u = d.u; q.src = 'Dynasty: ' + d.name; q.dyn = d.id; return q;
}
var GENERIC = /\b(king|Later [A-Z]\w+|Short reign|Weak|Puppet|Displaced)\b/;
var dfList = [];
J.dyn.forEach(function (d) {
d.live.forEach(function (x) {
(x.k.f || '').split(';').map(function (s) { return s.trim(); }).forEach(function (f, fi) {
if (!f || f.length < 6 || GENERIC.test(f)) return;
var first = x.k.n.split(' ')[0];
if (f.indexOf(first) >= 0 && first.length > 3) return;
dfList.push([d.id, x.i, fi, f]);
});
});
});
function genDF(n) {
var e = dfList[n], d = dynById[e[0]], a = d.kings[e[1]], f = e[3];
var r = rng(hash('df|' + n));
var pool = d.live.filter(function (x) { return x.i !== e[1]; }).map(function (x) { return x.k.n; });
if (pool.length < 3) eraPeers(d).forEach(function (x) { x.live.forEach(function (y) { pool.push(y.k.n); }); });
pool = uniq(shuffle(pool, r)).filter(function (n2) { return n2 !== a.n; });
var po = J.placeOptions(a.n, pool.slice(0, 5), r), q;
if (/^Founder/.test(f)) q = 'Who founded ' + (ROLE[d.id] ? 'the line of the ' + ROLE[d.id].all : (/^the .*(dynasty|kingdom|Empire)|^[VM]/.test(house(d)) ? '' : 'the line of ') + house(d)) + '?';
else if (/^Last\b/.test(f)) q = 'Who was the last ' + roleOf(d) + '?';
else q = 'Which ' + roleOf(d) + ' is associated with: “' + f.replace(/“/g, '‘').replace(/”/g, '’') + '”?';
return { k: 'mcq', q: q, o: po.o, a: po.a, ex: a.n + ' (' + a.r + ') is remembered for the following: ' + inner(a.f).replace(/\.$/, '') + '.', u: d.u, src: 'Dynasty: ' + d.name, dyn: d.id };
}
var evByUnit = {};
J.events.forEach(function (e, i) { e.i = i; (evByUnit[e.u] = evByUnit[e.u] || []).push(e); });
function evPool(u) {
if (u === 'ALL') return J.events;
var p = evByUnit[u] || [];
if (p.length >= 8) return p;
var order = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10'], i = order.indexOf(u), out = p.slice();
[i - 1, i + 1].forEach(function (j) { if (order[j] && order[j] !== 'H10') out = out.concat(evByUnit[order[j]] || []); });
return out;
}
function okSet(set, minGap) {
for (var a = 0; a < set.length; a++) for (var b = a + 1; b < set.length; b++) {
var g = Math.abs(set[a].y - set[b].y), need = (set[a].approx || set[b].approx) ? Math.max(minGap, 80) : minGap;
if (g < need) return false;
}
return true;
}
function pickEvents(u, n, key, minGap) {
var pool = evPool(u), r = rng(hash(key));
for (var t = 0; t < 60; t++) {
var s = pick(pool, n, r);
if (s.length === n && okSet(s, minGap)) return s.sort(function (a, b) { return a.y - b.y; });
}
var s2 = pool.slice().sort(function (a, b) { return a.y - b.y; });
var step = Math.floor(s2.length / n), out = [];
for (var k = 0; k < n; k++) out.push(s2[Math.min(s2.length - 1, k * step + Math.floor(r() * step))]);
return out;
}
function yLabel(e) { return (e.approx ? 'c. ' : '') + fmtYear(e.y); }
function genEC(u, seed) {
var s = pickEvents(u, 4, 'ec|' + u + '|' + seed, u === 'ALL' ? 10 : 1);
var q = Q.ch('Arrange the following events in chronological order:', s.map(function (e) { return e.t; }), 'The order is ' + J.UI_list(s.map(function (e) { return e.t + ' (' + yLabel(e) + ')'; })) + '.');
q.u = u === 'ALL' ? s[0].u : u; q.src = 'Timeline of dated events'; q.ev = s.map(function (e) { return e.i; }); return q;
}
function genEF(u, seed) {
var s = pickEvents(u, 4, 'ef|' + u + '|' + seed, 1), r = rng(hash('ef2|' + u + '|' + seed));
var last = seed % 2 === 1, ans = last ? s[3] : s[0];
var opts = shuffle(s.map(function (e) { return e.t; }), r);
return { k: 'mcq', q: 'Which of the following happened ' + (last ? 'LAST (most recently)' : 'FIRST (earliest)') + '?', o: opts, a: opts.indexOf(ans.t), ex: 'In order of date: ' + J.UI_list(s.map(function (e) { return e.t + ' (' + yLabel(e) + ')'; })) + '.', u: u, src: 'Timeline of dated events', ev: s.map(function (e) { return e.i; }) };
}
function genE2(u, seed) {
var s = pickEvents(u, 4, 'e2|' + u + '|' + seed, 1), r = rng(hash('e2b|' + u + '|' + seed));
var sh = shuffle(s, r), a = sh[0], b = sh[1], c = sh[2], d = sh[3];
var t1 = a.y < b.y, t2 = c.y > d.y;
var q = Q.s2('“' + a.t + '” took place before “' + b.t + '”.', '“' + c.t + '” took place after “' + d.t + '”.', t1, t2,
'The dates are ' + J.UI_list([a, b, c, d].map(function (e) { return yLabel(e) + ' (' + e.t + ')'; })) + '.');
q.u = u; q.src = 'Timeline of dated events'; q.ev = [a.i, b.i, c.i, d.i]; return q;
}
var exactEv = J.events.filter(function (e) { return !e.approx; });
function genEY(i, v) {
var e = exactEv[i], r = rng(hash('ey|' + i + '|' + v));
var cands = [];
[1, 2, 3, 4, 5, 6, 8, 10, 12, 15].forEach(function (d) { cands.push(e.y + d, e.y - d); });
cands = shuffle(cands.filter(function (y) { return y !== e.y && y !== 0; }), r);
var po = J.placeOptions(fmtYear(e.y), cands.slice(0, 5).map(fmtYear), r);
return { k: 'mcq', q: 'In which year did the following take place: “' + e.t + '”?', o: po.o, a: po.a, ex: 'The accepted date is ' + fmtYear(e.y) + ' (' + e.t + ').', u: e.u, src: 'Timeline of dated events', ev: [e.i] };
}
var stPlaces = J.places.filter(function (p) { return p.st; });
var allStates = uniq(stPlaces.map(function (p) { return p.st; }));
var layerUnit = {}; (J.layers || []).forEach(function (l) { layerUnit[l.id] = l.unit; });
function genMZ(i, v) {
var p = stPlaces[i], r = rng(hash('mz|' + i + '|' + v));
var pool = shuffle(allStates.filter(function (s) { return s !== p.st; }), r);
var po = J.placeOptions(p.st, pool.slice(0, 5), r);
return { k: 'mcq', q: '“' + p.n + '” is located in present-day:', o: po.o, a: po.a, ex: p.n + ' lies in present-day ' + p.st + '. ' + sent(p.note), u: layerUnit[p.layer] || 'H1', src: 'Atlas data', pl: p };
}
function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
function numOpts(ans, r, spread) {
var c = [], s = spread || Math.max(2, Math.round(Math.abs(ans) * 0.12));
[1, 2, 3, -1, -2, -3].forEach(function (k) { c.push(ans + k * Math.max(1, Math.round(s / 2))); });
c = uniq(c.filter(function (x) { return x !== ans; }).map(String));
return J.placeOptions(String(ans), shuffle(c, r), r);
}
var ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
var WORDS = ['CAT', 'DOG', 'BOOK', 'MILK', 'RIVER', 'STONE', 'HEART', 'PLANT', 'TEACH', 'LEARN', 'WATER', 'LIGHT', 'NOBLE', 'GRACE', 'MIND', 'PEACE', 'FORT', 'COIN', 'KING', 'QUEEN', 'SWORD', 'TEMPLE', 'MAPLE', 'CLOUD'];
function shiftWord(w, k) { return w.split('').map(function (ch) { return ALPHA[(ALPHA.indexOf(ch) + k + 26) % 26]; }).join(''); }
var MATH = {
series: function (r, seed) {
var t = seed % 8, seq = [], ans, rule;
if (t === 0) { var a = ri(r, 2, 30), d = ri(r, 3, 15); for (var i = 0; i < 6; i++) seq.push(a + i * d); rule = 'add ' + d + ' to the previous term'; }
else if (t === 1) { var a1 = ri(r, 1, 5), q1 = ri(r, 2, 4); for (var j = 0; j < 6; j++) seq.push(a1 * Math.pow(q1, j)); rule = 'multiply the previous term by ' + q1; }
else if (t === 2) { var k = ri(r, -3, 5), s0 = ri(r, 1, 6); for (var j2 = 0; j2 < 6; j2++) seq.push((s0 + j2) * (s0 + j2) + k); rule = 'the squares of successive whole numbers' + (k > 0 ? ', each increased by ' + k : k < 0 ? ', each reduced by ' + (-k) : ''); }
else if (t === 3) { var s1 = ri(r, 1, 4); for (var j3 = 0; j3 < 6; j3++) seq.push((s1 + j3) * (s1 + j3) * (s1 + j3) - 1); rule = 'the cubes of successive whole numbers, each reduced by 1'; }
else if (t === 4) { var s2 = ri(r, 1, 6); for (var j4 = 0; j4 < 6; j4++) seq.push((s2 + j4) * (s2 + j4 + 1)); rule = 'each term is the product of two consecutive whole numbers'; }
else if (t === 5) { var a5 = ri(r, 1, 9), b5 = ri(r, 1, 9); seq = [a5, b5]; for (var j5 = 2; j5 < 6; j5++) seq.push(seq[j5 - 1] + seq[j5 - 2]); rule = 'each term is the sum of the two before it'; }
else if (t === 6) { var a6 = ri(r, 2, 20), d6 = ri(r, 1, 4), dd = ri(r, 1, 3); seq = [a6]; for (var j6 = 1; j6 < 6; j6++) seq.push(seq[j6 - 1] + d6 + (j6 - 1) * dd); rule = 'the difference between terms increases by ' + dd + ' each time'; }
else { var a7 = ri(r, 2, 9), m7 = ri(r, 2, 3), p7 = ri(r, 1, 4); seq = [a7]; for (var j7 = 1; j7 < 6; j7++) seq.push(seq[j7 - 1] * m7 + p7); rule = 'multiply by ' + m7 + ' and add ' + p7; }
ans = seq.pop();
var po = numOpts(ans, r);
return { q: 'Find the next term in the series: ' + seq.join(', ') + ', ?', o: po.o, a: po.a, ex: 'The rule is: ' + rule + '. Applying it to ' + seq[seq.length - 1] + ' gives ' + ans + '.' };
},
pct: function (r, seed) {
var t = seed % 3;
if (t === 0) { var x = ri(r, 2, 19) * 5, y = ri(r, 2, 40) * 20, ans = x * y / 100; var po = numOpts(ans, r); return { q: 'What is ' + x + '% of ' + y + '?', o: po.o, a: po.a, ex: 'A percentage of a quantity is found by multiplying and dividing by 100: ' + x + ' × ' + y + ' ÷ 100 = ' + ans + '.' }; }
if (t === 1) { var a = ri(r, 1, 6) * 5, b = ri(r, 1, 6) * 5, up = r() < 0.5; var net = up ? a - b - a * b / 100 : a + b + a * b / 100; net = Math.round(net * 100) / 100;
var opts = J.placeOptions(net + '%', uniq([(net + 1) + '%', (net - 1) + '%', (a - b) + '%', (a + b) + '%', (net + 2) + '%']).filter(function (o) { return o !== net + '%'; }), r);
return { q: 'A price first ' + (up ? 'rises by ' + a + '% and then falls by ' + b + '%' : 'rises by ' + a + '% and then rises again by ' + b + '%') + '. The net change is:', o: opts.o, a: opts.a, ex: 'Successive percentage changes of a and b combine as a + b + ab/100, with a fall entered as a negative number. Here ' + a + (up ? ' - ' : ' + ') + b + (up ? ' - ' : ' + ') + a * b / 100 + ' = ' + net + ', so the net change is ' + net + '%. Adding the two rates directly ignores the change in the base.' }; }
var from = ri(r, 4, 40) * 10, pct = ri(r, 1, 9) * 5, to = from + from * pct / 100; var po2 = numOpts(pct, r, 5);
return { q: 'A value increases from ' + from + ' to ' + to + '. The percentage increase is:', o: po2.o.map(function (x) { return x + '%'; }), a: po2.a, ex: 'The increase is measured against the original value: (' + to + ' - ' + from + ') ÷ ' + from + ' × 100 = ' + pct + '%.' };
},
pl: function (r, seed) {
var t = seed % 2;
if (t === 0) { var cp = ri(r, 4, 40) * 25, p = ri(r, 1, 8) * 5, sp = cp + cp * p / 100; var po = numOpts(p, r, 5);
return { q: 'An article bought for Rs ' + cp + ' is sold for Rs ' + sp + '. Profit percent is:', o: po.o.map(function (x) { return x + '%'; }), a: po.a, ex: 'Profit per cent is calculated on the cost price: (' + sp + ' - ' + cp + ') ÷ ' + cp + ' × 100 = ' + p + '%.' }; }
var mp = ri(r, 4, 20) * 100, d = ri(r, 1, 6) * 5, sp2 = mp - mp * d / 100; var po2 = numOpts(sp2, r);
return { q: 'The marked price is Rs ' + mp + ' and a discount of ' + d + '% is given. Selling price is:', o: po2.o.map(function (x) { return 'Rs ' + x; }), a: po2.a, ex: 'Discount is calculated on the marked price: ' + mp + ' × (100 - ' + d + ') ÷ 100 = Rs ' + sp2 + '.' };
},
interest: function (r, seed) {
var P = ri(r, 2, 20) * 500, R = ri(r, 2, 12), T = ri(r, 2, 5);
if (seed % 2 === 0) { var si = P * R * T / 100; var po = numOpts(si, r); return { q: 'Simple interest on Rs ' + P + ' at ' + R + '% per annum for ' + T + ' years is:', o: po.o.map(function (x) { return 'Rs ' + x; }), a: po.a, ex: 'Simple interest is principal × rate × time ÷ 100: ' + P + ' × ' + R + ' × ' + T + ' ÷ 100 = Rs ' + si + '.' }; }
var R2 = [5, 10, 20][ri(r, 0, 2)], diff = P * (R2 / 100) * (R2 / 100); diff = Math.round(diff * 100) / 100; var po2 = numOpts(diff, r, Math.max(2, Math.round(diff * 0.3)));
return { q: 'The difference between compound and simple interest on Rs ' + P + ' for 2 years at ' + R2 + '% per annum is:', o: po2.o.map(function (x) { return 'Rs ' + x; }), a: po2.a, ex: 'Over two years the two differ only by the interest earned on the first year\u2019s interest, which is P(R/100)²: ' + P + ' × (' + R2 + '/100)² = Rs ' + diff + '.' };
},
avg: function (r) {
var n = ri(r, 4, 7), nums = [], s = 0; for (var i = 0; i < n; i++) { var x = ri(r, 10, 99); nums.push(x); s += x; }
if (Number.isInteger(s / n)) { var po = numOpts(s / n, r); return { q: 'Find the average of: ' + nums.join(', ') + '.', o: po.o, a: po.a, ex: 'The total is ' + s + ' and there are ' + n + ' numbers, so the average is ' + s + ' ÷ ' + n + ' = ' + s / n + '.' }; }
var avg = ri(r, 30, 70), k = ri(r, 4, 9), newV = ri(r, 10, 99), ans = Math.round((avg * k + newV) / (k + 1) * 100) / 100;
var opts = J.placeOptions(String(ans), uniq([ans + 1, ans - 1, ans + 2, avg, Math.round((avg + newV) / 2)].map(String)).filter(function (x) { return x !== String(ans); }), r);
return { q: 'The average of ' + k + ' numbers is ' + avg + '. If ' + newV + ' is added, the new average is:', o: opts.o, a: opts.a, ex: 'The original total is ' + avg + ' × ' + k + ' = ' + avg * k + '. Adding ' + newV + ' and dividing by ' + (k + 1) + ' gives ' + ans + '.' };
},
speed: function (r, seed) {
if (seed % 2 === 0) { var pairs = [[40, 60, 48], [30, 60, 40], [60, 90, 72], [20, 30, 24], [45, 90, 60], [36, 45, 40], [50, 75, 60], [12, 24, 16]], p = pairs[ri(r, 0, pairs.length - 1)];
var po = numOpts(p[2], r, 4); return { q: 'A person goes at ' + p[0] + ' km/h and returns the same distance at ' + p[1] + ' km/h. Average speed (km/h)?', o: po.o, a: po.a, ex: 'For equal distances the average speed is the harmonic mean, 2xy ÷ (x + y): 2 × ' + p[0] + ' × ' + p[1] + ' ÷ ' + (p[0] + p[1]) + ' = ' + p[2] + ' km/h. The simple average is wrong because more time is spent at the lower speed.' }; }
var len = ri(r, 10, 40) * 10, kmh = [36, 54, 72, 90, 108][ri(r, 0, 4)], ms = kmh * 5 / 18, t = len / ms; t = Math.round(t * 10) / 10;
var po2 = numOpts(t, r, Math.max(2, Math.round(t * 0.3)));
return { q: 'A train ' + len + ' m long runs at ' + kmh + ' km/h. Time taken to cross a pole (seconds)?', o: po2.o, a: po2.a, ex: 'To cross a pole the train covers its own length. ' + kmh + ' km/h is ' + ms + ' metres per second (multiply by 5/18), and ' + len + ' ÷ ' + ms + ' = ' + t + ' seconds.' };
},
ratio: function (r) {
var a = ri(r, 1, 7), b = ri(r, 1, 7); if (a === b) b++;
var tot = (a + b) * ri(r, 5, 60), share = tot * a / (a + b); var po = numOpts(share, r);
return { q: 'Rs ' + tot + ' is divided between A and B in the ratio ' + a + ':' + b + '. A’s share is:', o: po.o.map(function (x) { return 'Rs ' + x; }), a: po.a, ex: 'The ratio has ' + (a + b) + ' parts in all, of which A receives ' + a + ': ' + tot + ' × ' + a + ' ÷ ' + (a + b) + ' = Rs ' + share + '.' };
},
work: function (r) {
var pairs = [[10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 12, 4], [15, 30, 10], [18, 36, 12], [10, 40, 8], [24, 40, 15], [30, 60, 20], [8, 24, 6]], p = pairs[ri(r, 0, pairs.length - 1)];
var po = numOpts(p[2], r, 3);
return { q: 'A can finish a work in ' + p[0] + ' days and B in ' + p[1] + ' days. Working together they finish it in (days):', o: po.o, a: po.a, ex: 'In one day A completes 1/' + p[0] + ' and B 1/' + p[1] + ' of the work. The time together is ab ÷ (a + b): ' + p[0] + ' × ' + p[1] + ' ÷ ' + (p[0] + p[1]) + ' = ' + p[2] + ' days.' };
},
code: function (r) {
var k = [1, 2, 3, -1, -2][ri(r, 0, 4)], w1 = WORDS[ri(r, 0, WORDS.length - 1)], w2 = WORDS[ri(r, 0, WORDS.length - 1)];
if (w1 === w2) w2 = WORDS[(WORDS.indexOf(w1) + 3) % WORDS.length];
var ans = shiftWord(w2, k), opts = uniq([shiftWord(w2, k + 1), shiftWord(w2, k - 1), shiftWord(w2, -k), w2.split('').reverse().join('')]).filter(function (x) { return x !== ans; });
var po = J.placeOptions(ans, opts, r);
return { q: 'If ' + w1 + ' is written as ' + shiftWord(w1, k) + ', how is ' + w2 + ' written in that code?', o: po.o, a: po.a, ex: 'Each letter of ' + w1 + ' moves ' + Math.abs(k) + (Math.abs(k) === 1 ? ' place ' : ' places ') + (k > 0 ? 'forward' : 'back') + ' in the alphabet. The same shift turns ' + w2 + ' into ' + ans + '.' };
},
letters: function (r) {
var start = ri(r, 0, 6), d = ri(r, 1, 4), dd = ri(r, 0, 1), s = [], p = start, step = d;
for (var i = 0; i < 5; i++) { s.push(ALPHA[p % 26]); p += step; step += dd; }
var ans = s.pop(), opts = uniq([ALPHA[(ALPHA.indexOf(ans) + 1) % 26], ALPHA[(ALPHA.indexOf(ans) + 25) % 26], ALPHA[(ALPHA.indexOf(ans) + 2) % 26], ALPHA[(ALPHA.indexOf(ans) + 24) % 26]]);
var po = J.placeOptions(ans, opts, r);
return { q: 'Find the next letter: ' + s.join(', ') + ', ?', o: po.o, a: po.a, ex: 'The letters advance by ' + d + (d === 1 ? ' place' : ' places') + (dd ? ', and the gap widens by one each time' : ' each time') + ', which leads to ' + ans + '.' };
}
};
var MATH_KINDS = Object.keys(MATH);
function genMath(kind, seed) {
var r = rng(hash('m|' + kind + '|' + seed)), x = MATH[kind](r, seed);
x.k = 'mcq'; x.u = 'P5'; x.src = 'Paper 1 generator (' + kind + ')'; x.math = true; return x;
}
var NOUNS = [['students', 'readers'], ['historians', 'writers'], ['kings', 'warriors'], ['coins', 'metals'], ['poets', 'scholars'], ['teachers', 'learners'], ['rivers', 'sacred places'], ['forts', 'monuments'], ['monks', 'travellers'], ['scientists', 'thinkers']];
var SQ = { A: 'All {S} are {P}', E: 'No {S} are {P}', I: 'Some {S} are {P}', O: 'Some {S} are not {P}' };
var SQT = {
A1: { E: 'False', I: 'True', O: 'False' }, A0: { E: 'Undetermined', I: 'Undetermined', O: 'True' },
E1: { A: 'False', I: 'False', O: 'True' }, E0: { A: 'Undetermined', I: 'True', O: 'Undetermined' },
I1: { A: 'Undetermined', E: 'False', O: 'Undetermined' }, I0: { A: 'False', E: 'True', O: 'True' },
O1: { A: 'False', E: 'Undetermined', I: 'Undetermined' }, O0: { A: 'True', E: 'False', I: 'True' }
};
var OPP = { AE: 'contraries', EA: 'contraries', IO: 'subcontraries', OI: 'subcontraries', AO: 'contradictories', OA: 'contradictories', EI: 'contradictories', IE: 'contradictories', AI: 'subalterns', IA: 'subalterns', EO: 'subalterns', OE: 'subalterns' };
var RULE = { contraries: 'cannot both be true but may both be false', subcontraries: 'cannot both be false but may both be true', contradictories: 'always have opposite truth values', subalterns: 'pass truth downward from the universal to the particular and falsity upward' };
G.squareNote = function (g, tv, t, ans) { var rel = OPP[g + t]; return 'On the traditional square of opposition the ' + g + ' and ' + t + ' forms with the same subject and predicate are ' + rel + ', which ' + RULE[rel] + '. Since the ' + g + ' proposition is ' + (tv ? 'true' : 'false') + ', the ' + t + ' proposition is ' + ans.toLowerCase() + '.'; };
function genLogic(seed) {
var r = rng(hash('lg|' + seed)), forms = ['A', 'E', 'I', 'O'], g = forms[seed % 4], tv = Math.floor(seed / 4) % 2, keyForms = Object.keys(SQT[g + tv]);
var t = keyForms[Math.floor(seed / 8) % 3], nn = NOUNS[Math.floor(seed / 24) % NOUNS.length];
var f = function (x) { return SQ[x].replace('{S}', nn[0]).replace('{P}', nn[1]); };
var ans = SQT[g + tv][t], opts = ['True', 'False', 'Undetermined', 'Both true and false'];
return { k: 'mcq', q: 'If the proposition “' + f(g) + '” is ' + (tv ? 'TRUE' : 'FALSE') + ', then “' + f(t) + '” is:', o: opts, a: opts.indexOf(ans), ex: G.squareNote(g, tv, t, ans), u: 'P6', src: 'Paper 1 generator (square of opposition)' };
}
var DI_CATS = [['Wheat', 'Rice', 'Pulses'], ['Laptops', 'Phones', 'Tablets'], ['Arts', 'Science', 'Commerce'], ['Cotton', 'Jute', 'Silk'], ['Books', 'Journals', 'E-books']];
function diData(set) {
var r = rng(hash('di|' + set)), cats = DI_CATS[set % DI_CATS.length], y0 = 2016 + (set % 5), rows = [];
for (var i = 0; i < 5; i++) rows.push([y0 + i].concat(cats.map(function () { return ri(r, 4, 30) * 10; })));
return { cats: cats, rows: rows, unit: set % 2 ? 'thousand tonnes' : 'thousand units' };
}
function genDI(set, qi) {
var d = diData(set), r = rng(hash('dq|' + set + '|' + qi)), rows = d.rows, cats = d.cats, ci = qi % 3, q, ans, ex;
var col = rows.map(function (x) { return x[ci + 1]; });
if (qi === 0) { ans = col.reduce(function (a, b) { return a + b; }, 0); q = 'What is the total of ' + cats[ci] + ' over the five years?'; ex = 'Reading down the column for ' + cats[ci] + ': ' + col.join(' + ') + ' = ' + ans + '.'; }
else if (qi === 1) { var a = col[0], b = col[4]; ans = Math.round((b - a) / a * 1000) / 10; q = 'What is the percentage change in ' + cats[ci] + ' from ' + rows[0][0] + ' to ' + rows[4][0] + ' (approx.)?'; ex = 'The change is measured against the first year: (' + b + ' - ' + a + ') ÷ ' + a + ' × 100 is about ' + ans + '%.'; ans = ans + '%'; }
else if (qi === 2) { ans = Math.round(col.reduce(function (x, y) { return x + y; }, 0) / 5 * 10) / 10; q = 'What is the average annual figure for ' + cats[ci] + '?'; ex = 'The five figures add up to ' + col.reduce(function (x, y) { return x + y; }, 0) + ', and dividing by five gives ' + ans + '.'; }
else if (qi === 3) { var tots = rows.map(function (x) { return x[1] + x[2] + x[3]; }), mx = Math.max.apply(null, tots); ans = String(rows[tots.indexOf(mx)][0]); q = 'In which year was the combined total of all three categories the highest?'; ex = 'The combined totals are ' + J.UI_list(rows.map(function (x, k) { return tots[k] + ' in ' + x[0]; })) + ', so ' + ans + ' is the highest.'; var yrs = rows.map(function (x) { return String(x[0]); }); var po0 = J.placeOptions(ans, yrs.filter(function (y) { return y !== ans; }), r); return diPack(d, q, po0, ex, set); }
else { var y = ri(r, 0, 4), c1 = rows[y][1], c2 = rows[y][2], gcd = function (a2, b2) { return b2 ? gcd(b2, a2 % b2) : a2; }, g = gcd(c1, c2); ans = (c1 / g) + ':' + (c2 / g); q = 'In ' + rows[y][0] + ', what is the ratio of ' + cats[0] + ' to ' + cats[1] + '?'; ex = 'The figures are ' + c1 + ' and ' + c2 + '. Dividing both by their highest common factor, ' + g + ', gives ' + ans + '.'; var alt = uniq([(c2 / g) + ':' + (c1 / g), (c1 / g + 1) + ':' + (c2 / g), (c1 / g) + ':' + (c2 / g + 1), (c1 / g + 1) + ':' + (c2 / g + 1)]).filter(function (x) { return x !== ans; }); return diPack(d, q, J.placeOptions(ans, alt, r), ex, set); }
var po;
if (typeof ans === 'string' && ans.slice(-1) === '%') { var nv = parseFloat(ans); po = J.placeOptions(ans, uniq([(nv + 5) + '%', (nv - 5) + '%', (Math.round(nv / 2 * 10) / 10) + '%', (nv + 10) + '%']).filter(function (x) { return x !== ans; }), r); }
else po = numOpts(ans, r);
return diPack(d, q, po, ex, set);
}
function diPack(d, q, po, ex, set) {
return { k: 'mcq', q: 'Study the table (figures in ' + d.unit + ') and answer: ' + q, o: po.o, a: po.a, ex: ex, u: 'P7', src: 'Paper 1 data set ' + (set + 1), grid: { head: ['Year'].concat(d.cats), rows: d.rows }, di: true };
}
var BANK = null, RAW = null;
function build() {
var B = [];
function add(id, u, k) { B.push([id, u, k]); }
J.topics.forEach(function (t) { (t.q || []).forEach(function (q, i) { add('h|' + t.id + '|' + i, t.u, q.k); }); });
(J.extraQ || []).forEach(function (q, i) { add('x|' + i, q.u, q.k); });
(J.passages || []).forEach(function (p, pi) { p.q.forEach(function (q, qi) { add('cp|' + pi + '|' + qi, 'P3', 'cp'); }); });
J.pairs.forEach(function (p) {
var n = p.items.length;
p.items.forEach(function (it, i) { for (var v = 0; v < 4; v++) { add('pf|' + p.id + '|' + i + '|' + v, p.u, 'mcq'); add('pr|' + p.id + '|' + i + '|' + v, p.u, 'mcq'); } });
if (n >= 5) { for (var s = 0; s < n * 6; s++) add('pm|' + p.id + '|' + s, p.u, 'mt'); for (var s2 = 0; s2 < n * 2; s2++) add('ps|' + p.id + '|' + s2, p.u, 'st'); for (var s3 = 0; s3 < n * 2; s3++) { add('pn|' + p.id + '|' + s3, p.u, 'mcq'); add('p2|' + p.id + '|' + s3, p.u, 's2'); } }
});
J.dyn.forEach(function (d) {
if (d.full) d.kings.forEach(function (k, i) {
if (k.skip) return;
if (i < d.kings.length - 1 && !d.kings[i + 1].skip) add('ds|' + d.id + '|' + i, d.u, 'mcq');
if (i > 0 && !d.kings[i - 1].skip) add('dp|' + d.id + '|' + i, d.u, 'mcq');
});
if (!ROLE[d.id] && eraPeers(d).length >= 3) d.live.forEach(function (x) { if ((nameDyn[x.k.n] || []).length === 1) for (var v = 0; v < 3; v++) add('dm|' + d.id + '|' + x.i + '|' + v, d.u, 'mcq'); });
if (d.live.length >= 3 && eraPeers(d).length) for (var s = 0; s < Math.min(25, d.live.length * 4); s++) add('dn|' + d.id + '|' + s, d.u, 'mcq');
if (d.live.length >= 4) for (var c = 0; c < Math.min(40, d.live.length * 5); c++) add('dc|' + d.id + '|' + c, d.u, 'ch');
});
dfList.forEach(function (e, n) { add('df|' + n, dynById[e[0]].u, 'mcq'); });
['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10'].forEach(function (u) {
if (!evPool(u).length) return;
for (var s = 0; s < 2000; s++) add('ec|' + u + '|' + s, u, 'ch');
for (var s2 = 0; s2 < 300; s2++) { add('ef|' + u + '|' + s2, u, 'mcq'); add('e2|' + u + '|' + s2, u, 's2'); }
});
for (var sa = 0; sa < 1500; sa++) add('ec|ALL|' + sa, 'H9', 'ch');
exactEv.forEach(function (e, i) { for (var v = 0; v < 3; v++) add('ey|' + i + '|' + v, e.u, 'mcq'); });
stPlaces.forEach(function (p, i) { for (var v = 0; v < 3; v++) add('mz|' + i + '|' + v, layerUnit[p.layer] || 'H1', 'mcq'); });
MATH_KINDS.forEach(function (k) { for (var s = 0; s < 600; s++) add('m|' + k + '|' + s, 'P5', 'math'); });
for (var l = 0; l < 480; l++) add('lg|' + l, 'P6', 'mcq');
for (var d = 0; d < 800; d++) for (var qi = 0; qi < 5; qi++) add('di|' + d + '|' + qi, 'P7', 'di');
G.sources.forEach(function (fn) { try { fn(add); } catch (e) { console.error('source failed', e); } });
RAW = B; G.rawCount = B.length;
BANK = applyMask(B);
return BANK;
}
function bankSum(B) { var s = ''; for (var i = 0; i < B.length; i++) s += B[i][0] + ','; return J.hash(s).toString(36) + '.' + B.length; }
G.bankSum = bankSum;
function nrm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[“”"'’‘`]/g, '').replace(/[\s ]+/g, ' ').replace(/[.:;?!]+$/, '').trim(); }
function itemsOf(q) {
if (q.k === 'mt' && q.table) return q.table.l.map(function (x, i) { return nrm(x.slice(3)); });
if (q.k === 'ch' || q.k === 'st') return q.q.split('\n').filter(function (l) { return /^[A-F]\. /.test(l); }).map(function (l) { return nrm(l.slice(3)); });
return null;
}
G.dedupe = function (B) {
var keep = new Uint8Array(B.length), info = new Array(B.length), answers = {};
for (var i = 0; i < B.length; i++) {
var q = make(B[i][0]);
if (!q) { info[i] = null; continue; }
var extra = (q.table ? '|' + q.table.h.join('/') + '|' + q.table.l.map(nrm).join(';') + '|' + q.table.r.map(function (x) { return nrm(x.slice(x.indexOf('.') + 1)); }).sort().join(';') : '') + (q.grid ? '|' + JSON.stringify(q.grid.rows) : '') + (q.passage ? '|' + q.passage.t : '');
var stem = nrm(q.q) + extra, ans = nrm(q.o[q.a]);
var fam = q.k + '|' + nrm(q.q.split('\n')[0]) + (q.table ? '|' + q.table.h.join('/') : '');
info[i] = { stem: stem, ans: ans, opts: q.o.map(nrm).sort().join(';'), items: itemsOf(q), optArr: q.o.map(nrm), fam: fam, gen: !/^(h|x|cp)$/.test(B[i][0].split('|')[0]) };
var a = answers[stem] || (answers[stem] = {}); a[ans] = 1;
}
var seen = {}, tri = {};
function subsetsFree(fam, arr, mark) {
if (!arr || arr.length < 4) return true;
var s = arr.slice().sort(), keys = [];
for (var x = 0; x < s.length; x++) keys.push(fam + '#' + s.filter(function (v, y) { return y !== x; }).join('§'));
if (!mark) { for (var k = 0; k < keys.length; k++) if (tri[keys[k]]) return false; return true; }
keys.forEach(function (k2) { tri[k2] = 1; }); return true;
}
for (var j = 0; j < B.length; j++) {
var f = info[j]; if (!f) continue;
var generic = Object.keys(answers[f.stem]).length >= 3;
var key = generic ? f.stem + '#' + f.opts : f.stem + '=>' + f.ans;
if (seen[key]) continue;
var set = f.items || (generic ? f.optArr : null);
if (f.gen && !subsetsFree(f.fam, set, false)) continue;
seen[key] = 1; subsetsFree(f.fam, set, true); keep[j] = 1;
}
return keep;
};
G.packMask = function (keep) { var bytes = new Uint8Array(Math.ceil(keep.length / 8)); for (var i = 0; i < keep.length; i++) if (keep[i]) bytes[i >> 3] |= 1 << (i & 7); var s = ''; for (var b = 0; b < bytes.length; b++) s += String.fromCharCode(bytes[b]); return btoa(s); };
function unpackMask(b64, n) { var s = atob(b64), keep = new Uint8Array(n); for (var i = 0; i < n; i++) keep[i] = (s.charCodeAt(i >> 3) >> (i & 7)) & 1; return keep; }
function applyMask(B) {
var keep, M = J.QMASK;
if (M && M.sum === bankSum(B)) keep = unpackMask(M.keep, B.length);
else { if (typeof console !== 'undefined') console.warn('Question mask is out of date: run node tools/build.mjs. Removing repeats now.'); keep = G.dedupe(B); }
var out = []; for (var i = 0; i < B.length; i++) if (keep[i]) out.push(B[i]);
return out;
}
G.sources = [];
G.ext = {};
G.bank = function () { return BANK || build(); };
G.rawBank = function () { if (!RAW) build(); return RAW; };
var cache = {};
G.get = function (id) {
if (cache[id]) return cache[id];
var q = make(id);
if (q) cache[id] = q;
return q;
};
function make(id) {
var p = id.split('|'), q;
try {
switch (p[0]) {
case 'h': var t = J.topic(p[1]), hq = t.q[+p[2]]; q = Object.assign({}, hq, { u: t.u, topic: t.id, src: t.t }); break;
case 'x': q = Object.assign({}, J.extraQ[+p[1]]); q.topic = q.topic || q.tp; q.src = q.src || (q.topic && J.topic(q.topic) || {}).t || J.unitLabel(q.u, 1); break;
case 'cp': var ps = J.passages[+p[1]], pq = ps.q[+p[2]]; q = Object.assign({}, pq, { u: 'P3', topic: 'p1-comp', passage: ps, src: 'Comprehension passage: ' + ps.t }); break;
case 'pf': q = genPF(p[1], +p[2], +p[3]); break;
case 'pr': q = genPR(p[1], +p[2], +p[3]); break;
case 'pm': q = genPM(p[1], +p[2]); break;
case 'ps': q = genPS(p[1], +p[2]); break;
case 'pn': q = genPN(p[1], +p[2]); break;
case 'p2': q = genP2(p[1], +p[2]); break;
case 'ds': q = genDS(p[1], +p[2], false); break;
case 'dp': q = genDS(p[1], +p[2], true); break;
case 'dm': q = genDM(p[1], +p[2], +p[3]); break;
case 'dn': q = genDN(p[1], +p[2]); break;
case 'dc': q = genDC(p[1], +p[2]); break;
case 'df': q = genDF(+p[1]); break;
case 'ec': q = genEC(p[1], +p[2]); break;
case 'ef': q = genEF(p[1], +p[2]); break;
case 'e2': q = genE2(p[1], +p[2]); break;
case 'ey': q = genEY(+p[1], +p[2]); break;
case 'mz': q = genMZ(+p[1], +p[2]); break;
case 'm': q = genMath(p[1], +p[2]); break;
case 'lg': q = genLogic(+p[1]); break;
case 'di': q = genDI(+p[1], +p[2]); break;
default: if (G.ext[p[0]]) q = G.ext[p[0]](p);
}
} catch (e) { console.error('gen failed', id, e); q = null; }
if (!q) return null;
q.id = id;
if (!q.topic) q.topic = G.topicOf(id) || (q.ev && J.CLASS && J.CLASS.event ? q.ev.map(function (i) { return J.CLASS.event(J.events[i]); }).reduce(function (a, b) { return a === b ? a : ''; }) : '');
q.gen = p[0] !== 'h' && p[0] !== 'x' && p[0] !== 'cp';
return q;
}
G.pool = function (f) {
var S = J.S(), B = G.bank(), out = [];
var us = f.units && f.units.length ? f.units : null, ks = f.kinds && f.kinds.length ? f.kinds : null;
var learnedUnits = null;
if (f.src === 'learned') { learnedUnits = {}; J.topics.forEach(function (t) { if ((S.topics[t.id] || {}).st >= 2) learnedUnits[t.u] = 1; }); }
for (var i = 0; i < B.length; i++) {
var b = B[i];
if (us ? us.indexOf(b[1]) < 0 : (J.unit(b[1]) || {}).extra) continue;
if (ks && ks.indexOf(b[2]) < 0) continue;
if (f.src === 'hand' && !(b[0].charAt(0) === 'h' || b[0].charAt(0) === 'x' || b[0].slice(0, 2) === 'cp')) continue;
if (f.src === 'unseen' && S.q[b[0]]) continue;
if (f.src === 'mistakes' && !(S.q[b[0]] && S.q[b[0]][0] > S.q[b[0]][1])) continue;
if (learnedUnits && !learnedUnits[b[1]]) continue;
out.push(b[0]);
}
if (f.src === 'mistakes') {
var inBank = {}; out.forEach(function (id) { inBank[id] = 1; });
Object.keys(S.q).forEach(function (id) {
var r = S.q[id]; if (inBank[id] || !(r[0] > r[1]) || id.charAt(0) === 'b' || id.charAt(0) === 'y') return;
var q = G.get(id); if (!q || (us && us.indexOf(q.u) < 0)) return; out.push(id);
});
}
return out;
};
G.keptBank = function () { return G.bank().map(function (b) { return { id: b[0], u: b[1], k: b[2], src: G.provenance(b[0]) }; }); };
G.provenance = function (id) { var p = id.split('|')[0]; return p === 'y' ? 'official' : /^(h|x|cp|sd)$/.test(p) ? 'editorial' : p === 'b' ? 'own' : 'generated'; };
G.PROV = { official: 'Previous-year question', editorial: 'Editorial question', generated: 'Generated practice', own: 'From your own book' };
var topicMemo = {};
G.topicOf = function (id) {
if (topicMemo[id] !== undefined) return topicMemo[id];
var p = id.split('|'), C = J.CLASS || {}, t = '', e;
if (p[0] === 'h') t = p[1];
else if (p[0] === 'x') { e = J.extraQ[+p[1]] || {}; t = e.topic || e.tp || (C.extra || {})[p[1]] || ''; }
else if (p[0] === 'cp') t = 'p1-comp';
else if (/^(pf|pr|pm|ps|pn|p2)$/.test(p[0])) t = (C.pairs || {})[p[1]] || '';
else if (/^(ds|dp|dm|dn|dc)$/.test(p[0])) t = (C.dyn || {})[p[1]] || '';
else if (p[0] === 'df') { e = dfList[+p[1]]; t = e ? (C.dyn || {})[e[0]] || '' : ''; }
else if (p[0] === 'ey') { e = exactEv[+p[1]]; t = e && C.event ? C.event(e) : ''; }
else if (p[0] === 'mz') { e = stPlaces[+p[1]]; t = e ? (C.layers || {})[e.layer] || '' : ''; }
else if (p[0] === 'm') t = 'p1-math'; else if (p[0] === 'lg') t = 'p1-logic'; else if (p[0] === 'di') t = 'p1-di';
else if (p[0].charAt(0) === 'r' && C.histo) t = C.histo(p) || '';
if (t && !J.topic(t)) t = '';
return (topicMemo[id] = t);
};
G.related = function (id, n, skip) {
var p = id.split('|'), t = G.topicOf(id), u = G.unitOf(id) || (G.get(id) || {}).u, same = [], near = [];
G.bank().forEach(function (b) { if (b[0] === id || (skip && skip[b[0]]) || b[1] !== u) return; var q = b[0].split('|'); if (p[0] !== 'h' && p[0] !== 'x' && p.length > 2 && q[1] === p[1] && q[0].charAt(0) === p[0].charAt(0)) same.push(b[0]); else if (t && G.topicOf(b[0]) === t) near.push(b[0]); });
var hand = near.filter(function (x) { return G.provenance(x) === 'editorial'; }), out = G.sample(p[0] === 'h' || p[0] === 'x' ? hand : same, n);
if (out.length < n) out = out.concat(G.sample(near.filter(function (x) { return out.indexOf(x) < 0; }), n - out.length)); return out.slice(0, n);
};
G.unitOf = function (id) { var B = G.bank(); for (var i = 0; i < B.length; i++) if (B[i][0] === id) return B[i][1]; return null; };
G.sample = function (ids, n, seed) {
var r = rng(hash('sample|' + (seed || Date.now())));
if (ids.length <= n) return shuffle(ids, r);
var byU = {};
ids.forEach(function (id) { var k = id.split('|')[0]; (byU[k] = byU[k] || []).push(id); });
var keys = shuffle(Object.keys(byU), r), out = [], guard = 0;
keys.forEach(function (k) { byU[k] = shuffle(byU[k], r); });
while (out.length < n && guard++ < n * 20) {
var k = keys[guard % keys.length], arr = byU[k];
if (arr.length) out.push(arr.pop());
}
return shuffle(out, r);
};
G.countBy = function () {
var B = G.bank(), u = {}, k = {}, hand = 0;
B.forEach(function (b) { u[b[1]] = (u[b[1]] || 0) + 1; k[b[2]] = (k[b[2]] || 0) + 1; if (b[0].charAt(0) === 'h' || b[0].charAt(0) === 'x' || b[0].slice(0, 2) === 'cp') hand++; });
return { total: B.length, units: u, kinds: k, hand: hand };
};
G.topicQuestions = function (tid, extra) {
var t = J.topic(tid), ids = (t.q || []).map(function (q, i) { return 'h|' + tid + '|' + i; });
if (extra) ids = ids.concat(G.sample(G.pool({ units: [t.u] }).filter(function (id) { return id.charAt(0) !== 'h'; }), extra, tid + J.date.today()));
return ids;
};
function cloze(text, idx) {
var n = -1, ans = '';
var front = text.replace(/\*\*(.+?)\*\*/g, function (m, g) { n++; if (n === idx) { ans = g; return '_____'; } return g; });
return { front: front, back: ans };
}
J.cardsForTopic = function (tid) {
var t = J.topic(tid), out = [];
if (!t) return out;
(t.p || []).forEach(function (pt, pi) {
var m = pt.match(/\*\*(.+?)\*\*/g) || [];
m.forEach(function (seg, bi) { if (seg.length > 6 && bi < 3) out.push({ id: 'c|' + tid + '|' + pi + '|' + bi }); });
});
(t.m || []).forEach(function (mm, mi) { out.push({ id: 'n|' + tid + '|' + mi }); });
return out;
};
J.cardsForUnit = function (u) {
var out = [];
J.pairs.forEach(function (p) { if (p.u === u) p.items.forEach(function (it, i) { out.push({ id: 'p|' + p.id + '|' + i }); }); });
J.dyn.forEach(function (d) { if (d.u === u) d.live.forEach(function (x) { out.push({ id: 'k|' + d.id + '|' + x.i }); }); });
return out;
};
J.getCard = function (id) {
var p = id.split('|');
try {
if (p[0] === 'q') { var own = (J.S().own || {})[id.slice(2)], qq = G.get(id.slice(2)); return own ? { front: own.f, back: own.b, src: 'Made from a question', u: own.u, tid: qq && qq.topic || '' } : null; }
if (p[0] === 'c') { var t = J.topic(p[1]), c = cloze(t.p[+p[2]], +p[3]); return { front: c.front, back: c.back, src: t.t, u: t.u, tid: t.id }; }
if (p[0] === 'n') { var t2 = J.topic(p[1]), mm = t2.m[+p[2]]; return { front: 'Memory aid: ' + mm[0], back: mm[1], src: t2.t, u: t2.u, tid: t2.id }; }
if (p[0] === 'p') { var pc = pairById[p[1]], it = pc.items[+p[2]]; return { front: it[0] + '\n' + pc.rh + '?', back: disp(pc, it[1]), src: pc.lh + ' and ' + pc.rh, u: pc.u }; }
if (p[0] === 'k') { var d = dynById[p[1]], k = d.kings[+p[2]]; return { front: d.name + ': who ruled ' + k.r + '?\nHint: ' + (k.f.split(';')[0] || ''), back: k.n + '\n' + k.f, src: d.name, u: d.u }; }
} catch (e) { return null; }
return null;
};
})(window.JRF);


(function (J) {
'use strict';
var G = J.G, Q = J.Q, rng = J.rng, hash = J.hash, shuffle = J.shuffle;
var HS = J.historians || [], SCH = J.hSchools || [];
var hById = {}, sById = {};
HS.forEach(function (x, i) { hById[x.id] = x; x.ix = i; });
SCH.forEach(function (s) { sById[s.id] = s; s.members = HS.filter(function (x) { return x.s.indexOf(s.id) >= 0; }); });
J.H = { byId: hById, school: sById };
function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
function fy(y) { return G.fmtYear(y); }
function yl(w) { return w.y === null ? '' : (w.approx ? 'c. ' : '') + fy(w.y); }
var TAG = /\s*\((Majumdar|Tara Chand|Afif|Tacitus|Niebuhr|Eusebius)\)$/;
function show(t) { return t.replace(TAG, ''); }
function norm(t) { return t.replace(/\s*\([^)]*\)/g, '').replace(/^(The|A|An)\s+/i, '').trim().toLowerCase(); }
function surname(n) { var p = n.replace(/\s+and\s+.*/, '').split(' '); return p[p.length - 1]; }
function names(x) { return x.n.split(/\s+and\s+/).map(function (s) { var p = s.trim().split(' '); return p[p.length - 1]; }); }
var WORKS = [];
HS.forEach(function (x) { x.w.forEach(function (w) { WORKS.push({ h: x, w: w, base: norm(w.t) }); }); });
var baseOwners = {};
WORKS.forEach(function (o) {
var own = baseOwners[o.base] = baseOwners[o.base] || [];
WORKS.forEach(function (z) { if (z.h !== o.h && z.base.length >= 8 && o.base.length >= 8 && (z.base.indexOf(o.base) === 0 || o.base.indexOf(z.base) === 0) && own.indexOf(z.h.id) < 0) own.push(z.h.id); });
if (own.indexOf(o.h.id) < 0) own.push(o.h.id);
});
var EXACT = WORKS.filter(function (o) { return o.w.y !== null && !o.w.approx; });
J.H.works = WORKS; J.H.exact = EXACT;
function verb(t) {
if (/^Decipherment of /.test(t)) return { v: 'deciphered', t: t.replace(/^Decipherment of /, ''), plain: true, bare: true };
if (/\((journal )?founded\)/.test(t)) return { v: 'founded', t: t.replace(/\s*\((journal )?founded\)/, ''), plain: true };
if (/\(founded with ([^)]+)\)/.test(t)) return { v: 'co-founded', t: t.replace(/\s*\(founded with [^)]+\)/, '') + ' (with ' + t.match(/\(founded with ([^)]+)\)/)[1] + ')', plain: true };
if (/\((general )?editor\)|\(ed\.\)/.test(t)) return { v: 'edited', t: t.replace(/\s*\((general )?editor\)|\s*\(ed\.\)/, '') };
if (/\(ed\. with ([^)]+)\)/.test(t)) return { v: 'edited', t: t.replace(/\s*\(ed\. with [^)]+\)/, '') + ' (with ' + t.match(/\(ed\. with ([^)]+)\)/)[1] + ')' };
if (/\(director\)/.test(t)) return { v: 'directed', t: t.replace(/\s*\(director\)/, ''), plain: true };
if (/\(planned\)/.test(t)) return { v: 'planned', t: t.replace(/\s*\(planned\)/, ''), plain: true };
if (/\(English translation\)/.test(t)) return { v: 'translated', t: t.replace(/\s*\(English translation\)/, '') + ' into English', plain: true };
return { v: 'wrote', t: show(t) };
}
function quoteT(t) { var m = t.match(/^(.*) (\(with [^)]+\))$/); return m ? '“' + m[1] + '” ' + m[2] : '“' + t + '”'; }
function wq(o) { var vb = verb(o.w.t); return (vb.plain ? (vb.bare ? '' : 'the ') + vb.t : quoteT(vb.t)) + (o.w.y !== null ? ' (' + yl(o.w) + ')' : ''); }
function wdisp(o) { var vb = verb(o.w.t); return (vb.v === 'wrote' ? '' : vb.v.charAt(0).toUpperCase() + vb.v.slice(1) + ': ') + vb.t; }
function phrase(o) { var vb = verb(o.w.t); return o.h.n + ' ' + vb.v + ' ' + (vb.plain ? (vb.bare ? '' : 'the ') + vb.t : quoteT(vb.t)); }
var REL = { 'marxist-i': ['aligarh'], aligarh: ['marxist-i'], subaltern: ['postcolonial'], postcolonial: ['subaltern', 'postmodern'], annales: ['cultural', 'micro'], cultural: ['annales', 'micro'], micro: ['cultural', 'annales'], marxist: ['global'], global: ['marxist'], speculative: ['romantic', 'idealist'], romantic: ['speculative', 'whig'], whig: ['romantic'], idealist: ['speculative', 'analytic', 'relativist'], analytic: ['idealist'], relativist: ['idealist'], rankean: ['positivist'], positivist: ['rankean'], postmodern: ['postcolonial', 'cultural'], gender: ['postmodern'] };
function related(sid) { return [sid].concat(REL[sid] || []); }
function isClose(x, y) {
return y.s.some(function (s) { return s !== 'other' && x.s.some(function (t) { return related(t).indexOf(s) >= 0; }); });
}
J.H.related = related;
function blocked(x, cand, extra) {
if (cand === x) return true;
if (extra && extra.some(function (e) { return e && cand.n.indexOf(e) >= 0; })) return true;
return false;
}
function peers(x, r, mode, o) {
o = o || {};
var reg = HS.filter(function (y) { return y.r === x.r && !blocked(x, y, o.ban); });
if (o.excludeIds) reg = reg.filter(function (y) { return o.excludeIds.indexOf(y.id) < 0; });
if (o.test) reg = reg.filter(function (y) { return !o.test(y); });
var share = function (y) { return y.s.some(function (s) { return s !== 'other' && x.s.indexOf(s) >= 0; }); };
var out;
if (mode === 'far') out = shuffle(reg.filter(function (y) { return !isClose(x, y); }), r);
else {
var same = shuffle(reg.filter(share), r), near = shuffle(reg.filter(function (y) { return !share(y) && Math.abs(y.ix - x.ix) <= 30; }), r), rest = shuffle(reg, r);
out = same.slice(0, 2).concat(near.slice(0, 3)).concat(rest);
}
var seen = {}, res = [];
out.forEach(function (y) { if (!seen[y.n]) { seen[y.n] = 1; res.push(y); } });
return res;
}
function banFor(o) {
var ban = [], t = o.w.t;
HS.forEach(function (y) { if (y !== o.h && names(y).some(function (s) { return s.length > 2 && new RegExp('\\b' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(t); })) ban.push(y.id); });
(baseOwners[o.base] || []).forEach(function (id) { if (id !== o.h.id) ban.push(id); });
return ban;
}
function exH(x) {
var s = x.s.filter(function (id) { return sById[id]; }).map(function (id) { return sById[id].n; });
var ws = x.w.slice(0, 3).map(function (w) { return '*' + show(w.t) + '*' + (w.y !== null ? ' (' + yl(w) + ')' : ''); });
return x.n + (x.life ? ' (' + x.life + ')' : '') + (s.length ? (/ and /.test(x.n) ? ' are' : ' is') + ' associated with ' + J.UI_list(s.map(art)) : '') + (ws.length ? (s.length ? '; the principal ' + (ws.length > 1 ? 'works are ' : 'work is ') : ' is known for ') + J.UI_list(ws) : '') + '.' + (x.i[0] ? ' ' + G.sent(x.i[0]) : '');
}
function art(n) { return /^(The|A|An) /.test(n) ? n.charAt(0).toLowerCase() + n.slice(1) : /(school|historiography|tradition|history|approach|movement|studies)$/i.test(n) && !/^(Marxist|Social|Cultural|Global|Gender|Oral|Economic|World|Women)/.test(n) ? 'the ' + n : n; }
J.H.about = exH; J.H.schoolName = art; J.H.show = show; J.H.wdisp = wdisp;
var SRC = 'Register of historians and works';
function mk(k, q, o, a, ex) { return { k: k, q: q, o: o, a: a, ex: ex, u: 'H10', src: SRC }; }
function genRW(k, v) {
var o = WORKS[k], r = rng(hash('rw|' + k + '|' + v)), vb = verb(o.w.t);
var d = peers(o.h, r, 'near', { excludeIds: banFor(o) }).map(function (y) { return y.n; });
var po = J.placeOptions(o.h.n, d.slice(0, 6), r);
var q = 'Who ' + vb.v + ' ' + wq(o) + '?';
return mk('mcq', q, po.o, po.a, exH(o.h));
}
function genRA(hid, v) {
var x = hById[hid], r = rng(hash('ra|' + hid + '|' + v)), mine = x.w[v % x.w.length];
var myBases = x.w.map(function (w) { return norm(w.t); }), sn = names(x);
var pool = shuffle(WORKS.filter(function (o) {
return o.h !== x && o.h.r === x.r && myBases.indexOf(o.base) < 0 && !sn.some(function (s) { return s.length > 2 && o.w.t.indexOf(s) >= 0; });
}), r);
var share = pool.filter(function (o) { return o.h.s.some(function (s) { return s !== 'other' && x.s.indexOf(s) >= 0; }); });
var cands = uniq(share.slice(0, 2).concat(pool).map(function (o) { return wdisp(o); }));
var right = wdisp({ h: x, w: mine });
var po = J.placeOptions(right, cands.slice(0, 6), r);
return mk('mcq', 'Which of the following is associated with ' + x.n + '?', po.o, po.a, exH(x));
}
function genRY(k, v) {
var o = EXACT[k], r = rng(hash('ry|' + k + '|' + v)), y = o.w.y, c = [];
[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].forEach(function (d) { c.push(y + d, y - d); });
c = shuffle(c.filter(function (z) { return z !== 0 && z !== y; }), r);
var po = J.placeOptions(fy(y), c.slice(0, 5).map(fy), r);
return mk('mcq', 'In which year: ' + phrase(o) + '?', po.o, po.a, phrase(o) + ' in ' + fy(y) + '.');
}
var POOLS = { W: EXACT.filter(function (o) { return o.h.r === 'W'; }), I: EXACT.filter(function (o) { return o.h.r === 'I'; }), ALL: EXACT };
function genRC(R, seed) {
var pool = POOLS[R], gap = R === 'I' ? 5 : R === 'W' ? 8 : 12, r = rng(hash('rc|' + R + '|' + seed)), pickd = null;
for (var t = 0; t < 80 && !pickd; t++) {
var s = shuffle(pool, r).slice(0, 4).sort(function (a, b) { return a.w.y - b.w.y; }), ok = true;
for (var i = 1; i < 4; i++) if (s[i].w.y - s[i - 1].w.y < gap || s[i].h === s[i - 1].h) ok = false;
if (ok) pickd = s;
}
if (!pickd) { var srt = pool.slice().sort(function (a, b) { return a.w.y - b.w.y; }), st = Math.floor(srt.length / 4); pickd = [0, 1, 2, 3].map(function (k) { return srt[k * st + Math.floor(r() * st)]; }); }
var q = Q.ch('Arrange the following works of history in chronological order:', pickd.map(function (o) { return wdisp(o) + ' (' + o.h.n + ')'; }), 'The order is ' + J.UI_list(pickd.map(function (o) { return '*' + show(o.w.t) + '* (' + fy(o.w.y) + ')'; })) + '.');
q.u = 'H10'; q.src = SRC; return q;
}
var SCHOOLED = HS.filter(function (x) { return x.s[0] !== 'other' && sById[x.s[0]]; });
function genRS(hid, v) {
var x = hById[hid], r = rng(hash('rs|' + hid + '|' + v)), right = sById[x.s[v % x.s.length]] || sById[x.s[0]];
var bad = []; x.s.forEach(function (z) { bad = bad.concat(related(z)); });
var other = shuffle(SCH.filter(function (s) { return s.r === x.r && bad.indexOf(s.id) < 0; }), r).map(function (s) { return s.n; });
var po = J.placeOptions(right.n, other.slice(0, 5), r);
return mk('mcq', 'With which school or trend of historiography is ' + x.n + ' associated?', po.o, po.a, exH(x));
}
var BIG = SCH.filter(function (s) { return s.members.length >= 3; });
function genRN(sid, seed) {
var s = sById[sid], r = rng(hash('rn|' + sid + '|' + seed)), odd = seed % 2 === 1;
var rel = related(sid);
var ins = shuffle(s.members, r), outs = shuffle(HS.filter(function (x) { return x.r === s.r && x.s[0] !== 'other' && !x.s.some(function (z) { return rel.indexOf(z) >= 0; }); }), r);
var pickIn = odd ? ins.slice(0, 1) : ins.slice(0, 3), pickOut = odd ? outs.slice(0, 3) : outs.slice(0, 1);
var right = odd ? pickIn[0] : pickOut[0];
var opts = shuffle(pickIn.concat(pickOut), r).map(function (x) { return x.n; });
var q = odd ? 'Which of the following historians belonged to the ' + s.n + '?' : 'Which of the following historians did NOT belong to the ' + s.n + '?';
var rs = right.s.filter(function (z) { return sById[z]; }).map(function (z) { return art(sById[z].n); });
return mk('mcq', q, opts, opts.indexOf(right.n), 'The historians placed under ' + art(s.n) + ' in this register are ' + J.UI_list(s.members.map(function (x) { return x.n; })) + '. ' + right.n + (rs.length ? ' is associated with ' + J.UI_list(rs) : ' is not placed in this school') + '.');
}
var CON = J.hConcepts || [];
function mentions(y, term) { var t = term.toLowerCase(); return (y.i.join(' ') + ' ' + y.c.map(function (c) { return c[0]; }).join(' ') + ' ' + y.q.join(' ')).toLowerCase().indexOf(t) >= 0; }
function genRK(ci, v) {
var c = CON[ci], x = hById[c.h], r = rng(hash('rk|' + ci + '|' + v));
var d = peers(x, r, 'far', { test: function (y) { return mentions(y, c.t); } }).map(function (y) { return y.n; });
var po = J.placeOptions(x.n, d.slice(0, 6), r);
return mk('mcq', 'The concept “' + c.t + '” is associated with:', po.o, po.a, x.n + ' is the scholar associated with “' + c.t + '”, that is, ' + low(c.m) + '.');
}
function genRKM(ci, v) {
var c = CON[ci], r = rng(hash('rkm|' + ci + '|' + v));
var d = shuffle(CON.filter(function (z) { return z.h !== c.h; }), r).map(function (z) { return z.t; });
var po = J.placeOptions(c.t, d.slice(0, 6), r);
return mk('mcq', 'Which concept means: “' + c.m + '”?', po.o, po.a, 'The term defined here is “' + c.t + '”, associated with ' + hById[c.h].n + '.');
}
function low(t) { t = String(t).replace(/\.$/, ''); return /^(The|A|An|Studying|Reading|History|Writing|Long|Short|Small|Every|All|Using|Past|How|Shared|Knowledge|Power|Rule|State|Growth) /.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }
var QUO = []; HS.forEach(function (x) { x.q.forEach(function (q) { QUO.push({ h: x, q: q }); }); }); J.H.quotes = QUO;
function genRQ(qi, v) {
var o = QUO[qi], r = rng(hash('rq|' + qi + '|' + v));
var d = peers(o.h, r, 'far').map(function (y) { return y.n; });
var po = J.placeOptions(o.h.n, d.slice(0, 6), r);
return mk('mcq', 'Who is known for the words: “' + o.q + '”?', po.o, po.a, 'The words are associated with ' + o.h.n + '. ' + exH(o.h));
}
function four(list, keyL, keyR, r) {
var out = [], L = {}, R = {};
shuffle(list, r).forEach(function (o) { var a = keyL(o), b = keyR(o); if (out.length < 4 && !L[a] && !R[b]) { L[a] = R[b] = 1; out.push(o); } });
return out;
}
function genRM(type, seed) {
var r = rng(hash('rm|' + type + '|' + seed)), rows, left, right, heads;
if (type === 'waW' || type === 'waI') {
var reg = type === 'waW' ? 'W' : 'I';
rows = four(WORKS.filter(function (o) { return o.h.r === reg && verb(o.w.t).v === 'wrote' && !/\(with /.test(o.w.t); }), function (o) { return o.base; }, function (o) { return o.h.n; }, r);
left = rows.map(function (o) { return show(o.w.t); }); right = rows.map(function (o) { return o.h.n; }); heads = ['Work', 'Author'];
} else if (type === 'hsW' || type === 'hsI') {
var rg = type === 'hsW' ? 'W' : 'I';
rows = four(SCHOOLED.filter(function (x) { return x.r === rg && x.s.length === 1; }), function (x) { return x.n; }, function (x) { return x.s[0]; }, r);
left = rows.map(function (x) { return x.n; }); right = rows.map(function (x) { return sById[x.s[0]].n; }); heads = ['Historian', 'School or trend'];
} else if (type === 'ck') {
rows = four(CON, function (c) { return c.t; }, function (c) { var s0 = hById[c.h].s[0]; return s0 === 'other' ? c.h : s0; }, r);
left = rows.map(function (c) { return c.t; }); right = rows.map(function (c) { return hById[c.h].n; }); heads = ['Concept', 'Thinker'];
} else {
rows = four(EXACT.filter(function (o) { return verb(o.w.t).v === 'wrote'; }), function (o) { return o.base; }, function (o) { return String(o.w.y); }, r);
left = rows.map(function (o) { return show(o.w.t) + ' (' + o.h.n + ')'; }); right = rows.map(function (o) { return fy(o.w.y); }); heads = ['Work', 'Year'];
}
var q = Q.mt('Match List I with List II:', left, right, 'The correct pairs are ' + J.UI_list(left.map(function (l, k) { return l + ' with ' + right[k]; })) + '.', heads);
q.u = 'H10'; q.src = SRC; return q;
}
function genRT(R, seed) {
var r = rng(hash('rt|' + R + '|' + seed));
var pool = WORKS.filter(function (o) { return o.h.r === R && verb(o.w.t).v === 'wrote' && !/\(with /.test(o.w.t); });
var pickd = four(pool, function (o) { return o.base; }, function (o) { return o.h.id; }, r), truth = [], st = [], ex = [];
pickd.forEach(function (o, k) {
var t = r() < 0.55;
if (!t) {
var ban = banFor(o), alt = shuffle(peers(o.h, r, 'near', { excludeIds: ban }), r)[0];
if (!alt) t = true; else { st.push(alt.n + ' wrote “' + show(o.w.t) + '”.'); }
}
if (t) st.push(o.h.n + ' wrote “' + show(o.w.t) + '”.');
truth.push(t); ex.push('*' + show(o.w.t) + '* was written by ' + o.h.n);
});
if (truth.every(Boolean)) { /* keep: "all four" is a valid key */ }
var q = Q.st('Which of the following statements are correct?', st, truth, ex.join('. ') + '.');
q.u = 'H10'; q.src = SRC; return q;
}
function stmt(r) {
if (r() < 0.5) {
var x = shuffle(SCHOOLED, r)[0], t = r() < 0.5, s = sById[x.s[0]];
if (!t) { var bad = []; x.s.forEach(function (z) { bad = bad.concat(related(z)); }); var wrong = shuffle(SCH.filter(function (z) { return z.r === x.r && bad.indexOf(z.id) < 0; }), r)[0]; if (wrong) s = wrong; else t = true; }
return { s: x.n + (/ and /.test(x.n) ? ' are' : ' is') + ' associated with “' + s.n + '”.', t: t, ex: x.n + ' is placed under ' + J.UI_list(x.s.filter(function (z) { return sById[z]; }).map(function (z) { return art(sById[z].n); })) };
}
var c = shuffle(CON, r)[0], hx = hById[c.h], tt = r() < 0.5, who = hx;
if (!tt) { var alt = peers(hx, r, 'far', { test: function (y) { return mentions(y, c.t); } })[0]; if (alt) who = alt; else tt = true; }
return { s: 'The concept of “' + c.t + '” is associated with ' + who.n + '.', t: tt, ex: 'the concept of “' + c.t + '” belongs to ' + hx.n };
}
function genR2(seed) {
var r = rng(hash('r2|' + seed)), a = stmt(r), b = stmt(r);
if (a.s === b.s) b = stmt(r);
var q = Q.s2(a.s, b.s, a.t, b.t, G.sent(a.ex) + ' ' + G.sent(b.ex));
q.u = 'H10'; q.src = SRC; return q;
}
G.sources.push(function (add) {
WORKS.forEach(function (o, k) { for (var v = 0; v < 3; v++) add('rw|' + k + '|' + v, 'H10', 'mcq'); });
HS.forEach(function (x) { var n = Math.min(3, Math.max(1, x.w.length)); for (var v = 0; v < n; v++) add('ra|' + x.id + '|' + v, 'H10', 'mcq'); });
EXACT.forEach(function (o, k) { for (var v = 0; v < 2; v++) add('ry|' + k + '|' + v, 'H10', 'mcq'); });
for (var s = 0; s < 1200; s++) { add('rc|W|' + s, 'H10', 'ch'); add('rc|I|' + s, 'H10', 'ch'); }
for (var s2 = 0; s2 < 400; s2++) add('rc|ALL|' + s2, 'H10', 'ch');
SCHOOLED.forEach(function (x) { for (var v = 0; v < 2; v++) add('rs|' + x.id + '|' + v, 'H10', 'mcq'); });
BIG.forEach(function (sc) { var n = Math.min(40, sc.members.length * 6); for (var v = 0; v < n; v++) add('rn|' + sc.id + '|' + v, 'H10', 'mcq'); });
CON.forEach(function (c, i) { for (var v = 0; v < 3; v++) add('rk|' + i + '|' + v, 'H10', 'mcq'); for (var v2 = 0; v2 < 2; v2++) add('rkm|' + i + '|' + v2, 'H10', 'mcq'); });
QUO.forEach(function (o, i) { for (var v = 0; v < 3; v++) add('rq|' + i + '|' + v, 'H10', 'mcq'); });
[['waW', 600], ['waI', 600], ['hsW', 300], ['hsI', 300], ['ck', 300], ['wy', 400]].forEach(function (t) { for (var v = 0; v < t[1]; v++) add('rm|' + t[0] + '|' + v, 'H10', 'mt'); });
for (var t = 0; t < 500; t++) { add('rt|W|' + t, 'H10', 'st'); add('rt|I|' + t, 'H10', 'st'); }
for (var t2 = 0; t2 < 800; t2++) add('r2|' + t2, 'H10', 's2');
});
G.ext.rw = function (p) { return genRW(+p[1], +p[2]); };
G.ext.ra = function (p) { return genRA(p[1], +p[2]); };
G.ext.ry = function (p) { return genRY(+p[1], +p[2]); };
G.ext.rc = function (p) { return genRC(p[1], +p[2]); };
G.ext.rs = function (p) { return genRS(p[1], +p[2]); };
G.ext.rn = function (p) { return genRN(p[1], +p[2]); };
G.ext.rk = function (p) { return genRK(+p[1], +p[2]); };
G.ext.rkm = function (p) { return genRKM(+p[1], +p[2]); };
G.ext.rq = function (p) { return genRQ(+p[1], +p[2]); };
G.ext.rm = function (p) { return genRM(p[1], +p[2]); };
G.ext.rt = function (p) { return genRT(p[1], +p[2]); };
G.ext.r2 = function (p) { return genR2(+p[1]); };
J.H.ids = function (kind, filter) {
var B = G.bank(), pre = { who: ['rw|', 'ra|'], year: ['ry|', 'rc|'], school: ['rs|', 'rn|'], concept: ['rk|', 'rkm|', 'rq|'], match: ['rm|', 'rt|', 'r2|'], all: ['r'] }[kind] || ['r'];
var out = [];
for (var i = 0; i < B.length; i++) { var id = B[i][0]; if (pre.some(function (p) { return id.indexOf(p) === 0; }) && (!filter || filter(id))) out.push(id); }
return out;
};
J.H.idsFor = function (hid) {
var x = hById[hid], ids = [];
WORKS.forEach(function (o, k) { if (o.h === x) ids.push('rw|' + k + '|0'); });
EXACT.forEach(function (o, k) { if (o.h === x) ids.push('ry|' + k + '|0'); });
for (var v = 0; v < Math.min(3, Math.max(1, x.w.length)); v++) ids.push('ra|' + hid + '|' + v);
if (SCHOOLED.indexOf(x) >= 0) ids.push('rs|' + hid + '|0');
CON.forEach(function (c, i) { if (c.h === hid) ids.push('rk|' + i + '|0', 'rkm|' + i + '|0'); });
QUO.forEach(function (o, i) { if (o.h === x) ids.push('rq|' + i + '|0'); });
return ids;
};
var baseCard = J.getCard;
J.getCard = function (id) {
var p = id.split('|');
if (p[0] === 'rch') {
var x = hById[p[1]]; if (!x) return null;
var sc = x.s.filter(function (z) { return sById[z]; }).map(function (z) { return sById[z].n; }).join(' and ');
return { front: x.n + (x.life ? ' (' + x.life + ')' : '') + '\nSchool, principal works and central idea?', back: (sc ? sc + '\n' : '') + x.w.slice(0, 4).map(function (w) { return '• ' + show(w.t) + (w.y !== null ? ' (' + yl(w) + ')' : ''); }).join('\n') + (x.i[0] ? '\n' + x.i[0] : '') + (x.hk ? '\nMemory aid: ' + x.hk : ''), src: 'Historiography', u: 'H10' };
}
if (p[0] === 'rcw') {
var o = WORKS[+p[1]]; if (!o) return null;
return { front: wdisp(o) + (o.w.y !== null ? ' (' + yl(o.w) + ')' : '') + '\nBy whom?', back: o.h.n + (o.h.s[0] && sById[o.h.s[0]] ? '\n' + sById[o.h.s[0]].n : ''), src: 'Historiography: works', u: 'H10' };
}
if (p[0] === 'rcc') {
var c = CON[+p[1]]; if (!c) return null;
return { front: '“' + c.t + '”\nMeaning and thinker?', back: c.m + '\n' + hById[c.h].n, src: 'Historiography: concepts', u: 'H10' };
}
return baseCard(id);
};
J.H.cardIds = function (what, filter) {
if (what === 'hist') return HS.filter(filter || function () { return true; }).map(function (x) { return 'rch|' + x.id; });
if (what === 'works') return WORKS.map(function (o, k) { return { o: o, id: 'rcw|' + k }; }).filter(function (z) { return !filter || filter(z.o); }).map(function (z) { return z.id; });
return CON.map(function (c, i) { return 'rcc|' + i; });
};
J.H.show = show; J.H.yl = yl; J.H.wdisp = wdisp;
})(window.JRF);


(function (J) {
'use strict';
var G = J.G, H = J.H || {}, L = J.LETTERS, R = J.ROMAN, dynByName = {}, kings = {}, evByText = {}, evByYear = {}, placeBySt = {}, hist = {}, works = {}, schools = {}, terms = {};
J.dyn.forEach(function (d) { dynByName[d.name] = d; d.kings.forEach(function (k) { (kings[k.n] = kings[k.n] || []).push({ d: d, k: k }); }); });
J.events.forEach(function (e) { evByText[e.t] = e; var y = G.fmtYear(e.y); (evByYear[y] = evByYear[y] || []).push(e); });
J.places.forEach(function (p) { if (p.st) (placeBySt[p.st] = placeBySt[p.st] || []).push(p); });
(J.historians || []).forEach(function (x) { hist[x.n] = x; });
((H.works) || []).forEach(function (o) { works[(H.wdisp ? H.wdisp(o) : o.w.t)] = o; works[o.w.t] = works[o.w.t] || o; });
(J.hSchools || []).forEach(function (s) { schools[s.n] = s; });
(J.hConcepts || []).forEach(function (c) { terms[c.t] = c; });
var lc = G.inner;
function kingLine(n, prefer) { var l = kings[n]; if (!l) return ''; var x = l.filter(function (y) { return y.d === prefer; })[0] || l[0]; return n + ' (' + x.k.r + ')' + (x.d === prefer ? '' : ' ' + G.belongs(x.d)) + (x.k.f ? (x.d === prefer ? ' is known for the following: ' : ' and is known for the following: ') + lc(x.k.f).replace(/\.$/, '') : '') + '.'; }
function yl(e) { return (e.approx ? 'c. ' : '') + G.fmtYear(e.y); }
function workLine(o) { return '*' + (H.show ? H.show(o.w.t) : o.w.t) + '* is by ' + o.h.n + (o.w.y !== null ? ' (' + (o.w.approx ? 'c. ' : '') + G.fmtYear(o.w.y) + ')' : '') + '.'; }
function codeReasons(q) {
if (q.k === 'st' && q.truth) return q.o.map(function (o, i) {
if (i === q.a) return null; var set = /^None/.test(o) ? [] : o.replace(' only', '').split(', '), bad = [], miss = [];
q.truth.forEach(function (t, k) { var inn = set.indexOf(L[k]) >= 0; if (inn && !t) bad.push(L[k]); if (!inn && t) miss.push(L[k]); });
return (bad.length ? 'It includes ' + list(bad) + ', which ' + (bad.length > 1 ? 'are' : 'is') + ' not correct' : '') + (miss.length ? (bad.length ? ', and leaves out ' : 'It leaves out ') + list(miss) + ', which ' + (miss.length > 1 ? 'are' : 'is') + ' correct' : '') + '.';
});
if (q.k === 's2' && q.truth) { var a = q.truth[0], b = q.truth[1], n = function (i, t) { return 'Statement ' + (i ? 'II' : 'I') + ' is ' + (t ? 'correct' : 'not correct'); };
return q.o.map(function (o, i) { if (i === q.a) return null; var c = i === 0 ? [1, 1] : i === 1 ? [0, 0] : i === 2 ? [1, 0] : [0, 1], w = []; if (!!c[0] !== a) w.push(n(0, a)); if (!!c[1] !== b) w.push(n(1, b)); return list(w) + '.'; }); }
if (q.k === 'ch' && q.letters && q.order) {
var pos = {}; q.letters.forEach(function (l, i) { pos[l] = i; }); var when = {};
q.order.forEach(function (t, i) { var e = evByText[t]; when[i] = e ? yl(e) : kings[t] ? kings[t][0].k.r : works[t] && works[t].w.y !== null ? G.fmtYear(works[t].w.y) : ''; });
return q.o.map(function (o, i) { if (i === q.a) return null; var s = o.split(', '), k; for (k = 0; k < s.length - 1; k++) if (pos[s[k]] > pos[s[k + 1]]) { var x = pos[s[k]], y = pos[s[k + 1]]; return 'It places ' + s[k] + (when[x] ? ' (' + when[x] + ')' : '') + ' before ' + s[k + 1] + (when[y] ? ' (' + when[y] + ')' : '') + ', which reverses their order.'; } return ''; });
}
if (q.k === 'mt' && q.pairs && q.codes) return q.o.map(function (o, i) {
if (i === q.a) return null; var wrong = []; o.split(', ').forEach(function (c, k) { var r = R.indexOf(c.split('-')[1]); if (r !== q.codes[k]) wrong.push(k); });
var k0 = wrong[0]; return 'It breaks ' + U_n(wrong.length) + ' of the pairs, beginning with ' + L[k0] + ' (' + q.pairs[k0][0] + '), which goes with ' + R[q.codes[k0]] + ' (' + q.pairs[k0][1] + ').';
});
if (q.k === 'ar' && q.parts) { var key = q.parts.key;
return q.o.map(function (o, i) { if (i === q.a) return null;
var At = key === 0 || key === 1 || key === 2, Rt = key === 0 || key === 1 || key === 3;
if (i === 0) return !At || !Rt ? 'The ' + (At ? 'reason' : Rt ? 'assertion' : 'assertion, like the reason,') + ' is not correct.' : 'Both statements are correct, but the reason does not account for the assertion.';
if (i === 1) return !At || !Rt ? 'The ' + (At ? 'reason' : Rt ? 'assertion' : 'assertion, like the reason,') + ' is not correct.' : 'The reason does explain the assertion.';
if (i === 2) return Rt ? 'The reason is correct' + (At ? '.' : ', and it is the assertion that fails.') : 'The assertion is not correct either.';
return /Both/.test(o) ? 'The ' + (At ? 'assertion' : 'reason') + ' is correct.' : At ? 'The assertion is correct' + (Rt ? '.' : ', and it is the reason that fails.') : 'The reason is not correct either.'; }); }
return null;
}
function U_n(n) { return ['no', 'one', 'two', 'three', 'four'][n] || n; }
function list(a) { return J.UI_list(a); }
function lineFor(o, q, p) {
var c = p[0], t;
if (c === 'pf' || c === 'pr') {
t = G.pairCat(p[1]); var side = c === 'pf' ? 1 : 0, own = t.items[+p[2]], hits = t.items.filter(function (x) { return (side ? G.disp(t, x[1]) : x[0]) === o; });
if (!hits.length) return t.year ? 'No entry of this table falls in ' + o + '; the year is offered because it lies close to the correct one.' : '';
return hits.slice(0, 2).map(function (x) { return G.fact(t, x); }).join(' ');
}
if (c === 'pn') { t = G.pairCat(p[1]); var k = q.o.indexOf(o), it = t.items[q.ix[k]], neg = /NOT/.test(q.q); return neg ? 'This pair is correct. ' + G.fact(t, it) : 'This pair is not correct. ' + G.fact(t, it); }
if (c === 'ds' || c === 'dp' || c === 'df' || c === 'dn') return kingLine(o, G.dynasty(c === 'df' ? '' : p[1]) || (kings[q.o[q.a]] || [{}])[0].d);
if (c === 'dm') { var d = dynByName[o]; return d ? 'The ' + d.name + (d.span ? ' (' + d.span + ')' : '') + ' ruled from ' + (d.capital || d.region) + '.' : ''; }
if (c === 'ef') { var e = evByText[o]; return e ? 'This is dated ' + yl(e) + '.' : ''; }
if (c === 'ey') { var l = evByYear[o]; return l ? 'To ' + o + ' belongs a different event: ' + l[0].t + '.' : ''; }
if (c === 'mz') { var ps = placeBySt[o]; return ps ? 'Places marked in ' + o + ' include ' + list(ps.slice(0, 3).map(function (x) { return x.n; })) + '.' : ''; }
if (/^r/.test(c)) {
if (hist[o]) return H.about ? H.about(hist[o]) : '';
if (works[o]) return workLine(works[o]);
if (schools[o]) return 'The register places ' + list(schools[o].members.slice(0, 3).map(function (x) { return x.n; })) + ' here.';
if (terms[o]) return 'This term, associated with ' + (H.byId[terms[o].h] || {}).n + ', means ' + lc(terms[o].m).replace(/\.$/, '') + '.';
if (c === 'ry') { var w = (H.works || []).filter(function (x) { return x.w.y !== null && G.fmtYear(x.w.y) === o; })[0]; return w ? 'To ' + o + ' belongs a different work. ' + workLine(w) : ''; }
}
return '';
}
function known(o) { if (hist[o]) return H.about ? H.about(hist[o]) : ''; if (kings[o]) return kingLine(o); if (works[o]) return workLine(works[o]); if (evByText[o]) return 'This is dated ' + yl(evByText[o]) + '.'; return ''; }
var memo = {};
J.why = function (q) {
if (memo[q.id]) return memo[q.id];
var x = J.X[q.id] || {}, p = q.id.split('|'), w = null, out;
if (x.w) w = x.w.slice(); else {
w = codeReasons(q);
if (!w && q.o.length === 4 && !q.math && !q.di && p[0] !== 'cp') w = q.o.map(function (o, i) { return i === q.a ? null : q.gen ? lineFor(o, q, p) : known(o); });
if (w && !w.some(Boolean)) w = null;
}
out = { ex: x.ex || q.ex || '', w: w, trap: x.trap || '', src: x.src || [], st: x.st || null, by: x.ex ? 'editorial' : q.gen ? 'derived' : 'short' };
if (p[0] === 'm' || p[0] === 'di') out.trap = 'The other figures lie close to the answer, so an arithmetic slip leads directly to one of them. Checking the working once is quicker than choosing by estimation.';
if (p[0] === 'lg') out.trap = 'A proposition cannot be both true and false, and \u201Cundetermined\u201D is correct only where the square of opposition leaves the value open.';
return (memo[q.id] = out);
};
})(window.JRF);
