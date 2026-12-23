/* Causal charts. J.chart(id, title, field, unit, topic, question, steps, links, more)
   step: [key, stage 0 to 4, label, explanation]   stages: older conditions, nearer causes, the event, first results, later results
   link: [from, to, kind, note]   kind: c contributed to it (default), s came earlier but did not cause it, d disputed
   more: { v: [[historian id or name, reading, [steps it stresses]]], x: [[from, to, why this link would be wrong]] } */
(function (J) {
  'use strict';
  J.CHARTS = {}; J.CHART_IDS = [];
  J.chart = function (id, t, f, u, tp, q, steps, links, more) {
    var n = {}; steps.forEach(function (s) { n[s[0]] = { k: s[0], g: s[1], t: s[2], d: s[3] }; });
    J.CHARTS[id] = { id: id, t: t, f: f, u: u, tp: tp, q: q, n: n, o: steps.map(function (s) { return s[0]; }), l: links.map(function (l) { return { a: l[0], b: l[1], k: l[2] || 'c', n: l[3] || '' }; }), v: (more && more.v) || [], x: (more && more.x) || [] }; J.CHART_IDS.push(id);
  };
  var C = J.chart;

  /* ================= Ancient ================= */
  C('harappan', 'The end of the Harappan cities', 'anc', 'H1', 'h1-hrp2', 'Did the cities collapse, or did their people move and change their way of life?', [
    ['arid', 0, 'A weaker monsoon', 'Lake sediments and stalagmites point to a drier phase from about 2200 BCE. How strongly it was felt in each region is still being studied.'],
    ['rivers', 0, 'Changes in the rivers', 'The Ghaggar-Hakra lost much of its flow, while the Indus shifted its bed and flooded repeatedly. Many settlements along the drying channel were given up.'],
    ['trade', 0, 'Loss of the western trade', 'Mesopotamian texts cease to mention Meluhha early in the second millennium BCE, and the sea trade in carnelian, copper and timber shrank.'],
    ['fields', 1, 'Pressure on fields and fuel', 'Dense settlement, brick kilns and repeated cropping may have reduced the yield of the land round the largest cities. The evidence for this is indirect.'],
    ['civic', 1, 'Weaker control over city life', 'At Mohenjo-daro late houses encroached on the streets, drains were neglected and large rooms were divided into small ones.'],
    ['end', 2, 'The cities are abandoned, c. 1900 BCE', 'Seals, writing, standard weights and planned streets disappeared within a few generations, although many smaller places remained inhabited.'],
    ['east', 3, 'Movement to the east and to Gujarat', 'Small settlements multiplied in Haryana, eastern Punjab, western Uttar Pradesh and Gujarat.'],
    ['regional', 3, 'Regional cultures', 'The Cemetery H culture in Punjab, Jhukar in Sindh and Rangpur in Gujarat continued some Harappan crafts without the common urban system.'],
    ['vedic', 3, 'The Rigvedic hymns', 'The hymns are usually dated from about 1500 BCE, some centuries after the cities had been given up.'],
    ['village', 4, 'Survival in village life', 'Crops, ploughing and several crafts survived, but large cities did not return to northern India until the sixth century BCE.']], [
    ['arid', 'rivers'], ['arid', 'fields'], ['rivers', 'fields'], ['trade', 'civic', 'd', 'The western trade ended at about the same time, but scholars differ on whether the cities depended on it.'], ['fields', 'end'], ['civic', 'end'], ['rivers', 'end'], ['end', 'regional'], ['rivers', 'east'], ['end', 'east'], ['end', 'vedic', 's', 'The composition of the Rigveda followed the end of the cities by several centuries. The older theory that invaders destroyed the cities has been given up, because the skeletons of Mohenjo-daro come from different levels.'], ['regional', 'village'], ['east', 'village']], {
    v: [['Mortimer Wheeler', 'He argued that invaders destroyed the cities, a view that he later qualified himself.', ['end', 'vedic']], ['Shereen Ratnagar', 'She connects the end of the cities with the end of the Gulf trade and the crisis of the state that had organised it.', ['trade', 'civic']], ['Gregory Possehl', 'He described a transformation in which some regions lost their settlements while others gained them.', ['east', 'regional', 'village']]],
    x: [['vedic', 'end', 'The hymns are later than the end of the cities, so they cannot belong to its causes.'], ['trade', 'rivers', 'The loss of a trade route has no influence on the course of rivers or on rainfall.'], ['regional', 'arid', 'The regional cultures came after the climatic change and did not produce it.']] });

  C('urban2', 'The second urbanisation', 'anc', 'H1', 'h1-mjp', 'Why did cities return to northern India in the sixth century BCE?', [
    ['iron', 0, 'Wider use of iron', 'Iron had been known since before 1000 BCE. Axes, hoes and ploughshares became more common from about the seventh century BCE onwards.'],
    ['rice', 0, 'Transplanted rice', 'The wet cultivation of rice in the middle Ganga plain gave far higher yields for each field than dry sowing.'],
    ['jana', 0, 'Settled territories', 'Lineages that had moved with their cattle became attached to land, and the word janapada came to mean a territory.'],
    ['surplus', 1, 'A surplus above subsistence', 'Householders produced more than they consumed, and the surplus could be stored, exchanged or taken as tax.'],
    ['tax', 1, 'Regular taxation and armies', 'Rulers replaced occasional gifts by a fixed share of the crop and paid officials and soldiers from it.'],
    ['trade', 1, 'Trade along the Ganga and the Uttarapatha', 'Merchants linked the middle Ganga with Taxila, the western coast and the Deccan.'],
    ['cities', 2, 'Cities of the sixth century BCE', 'Rajagriha, Shravasti, Kaushambi, Varanasi, Champa and Ujjain grew as capitals, markets or both.'],
    ['coins', 3, 'Punch-marked coins', 'Silver pieces of a standard weight, stamped with symbols, made long-distance exchange easier.'],
    ['guild', 3, 'Guilds and rich householders', 'Craftsmen organised themselves in shrenis, and the gahapati and setthi appear in Buddhist texts as men of wealth.'],
    ['sramana', 4, 'New religious orders', 'Buddhists, Jainas and Ajivikas questioned the authority of the Vedas and found patrons in the cities.']], [
    ['iron', 'surplus', 'd', 'Kosambi and R. S. Sharma gave iron the leading part in clearing and ploughing the plain. A. Ghosh and Niharranjan Ray doubted that technology alone could explain the change.'], ['rice', 'surplus'], ['jana', 'tax'], ['surplus', 'tax'], ['surplus', 'cities'], ['tax', 'cities'], ['trade', 'cities'], ['cities', 'coins'], ['trade', 'coins'], ['cities', 'guild'], ['guild', 'sramana'], ['cities', 'sramana'], ['iron', 'jana', 's', 'Iron objects appear in the same centuries in which territories were settled, but the first iron tools were mostly weapons and cannot explain the change by themselves.']], {
    v: [['kosambi', 'He held that iron tools opened the forests of the Ganga plain and made the surplus possible.', ['iron', 'surplus']], ['rssharma', 'He connected the iron ploughshare and transplanted rice with the rise of towns and of the state.', ['iron', 'rice', 'surplus', 'cities']], ['A. Ghosh', 'He gave the leading part to political authority, which extracted the surplus and maintained the cities.', ['jana', 'tax', 'cities']], ['thapar', 'She traces the change from lineage societies to states and stresses the control of land, labour and trade together.', ['jana', 'tax', 'trade']]],
    x: [['coins', 'iron', 'Coins appear in the sixth or fifth century BCE, long after iron had come into use.'], ['sramana', 'cities', 'The new orders found their patrons in the cities. They did not create them.'], ['guild', 'rice', 'Guilds belong to the crafts and trade of towns and had no part in the spread of rice cultivation.']] });

  C('magadha', 'The rise of Magadha', 'anc', 'H2', 'h2-mag', 'Why did one of sixteen states defeat all the others?', [
    ['site', 0, 'A protected position', 'Rajagriha was surrounded by five hills, and Pataliputra lay at the meeting of the Ganga, the Son and the Gandak.'],
    ['soil', 0, 'Fertile alluvial land', 'The plain south of the Ganga gave rich harvests, and the river carried its produce.'],
    ['ores', 0, 'Iron and timber', 'The ores of the Chhota Nagpur plateau and the forests of the south were within reach, and the same forests supplied elephants.'],
    ['kings', 1, 'Ambitious rulers', 'Bimbisara, Ajatashatru, Shishunaga and Mahapadma Nanda pursued expansion over several generations.'],
    ['marriage', 1, 'Marriage and diplomacy', 'Bimbisara married princesses of Kosala, the Licchavis and Madra, and received a village of Kashi as a dowry.'],
    ['army', 1, 'A standing army', 'Elephants, large catapults and the chariot fitted with blades are mentioned in the wars of Ajatashatru.'],
    ['magadha', 2, 'Supremacy over the Ganga plain', 'Anga, Kashi, the Vajji confederacy, Kosala and finally Avanti were absorbed between the sixth and the fourth century BCE.'],
    ['nanda', 3, 'The Nanda empire', 'Greek writers credit the last Nanda with a very large army and great wealth, and later tradition remembers him as oppressive.'],
    ['maurya', 4, 'The Mauryan empire', 'Chandragupta took over a state that already had revenue officials, an army and a capital.']], [
    ['site', 'magadha'], ['soil', 'army'], ['ores', 'army'], ['kings', 'marriage'], ['kings', 'magadha'], ['marriage', 'magadha'], ['army', 'magadha'], ['marriage', 'army', 's', 'The marriages of Bimbisara came before the new weapons of Ajatashatru, but did not lead to them.'], ['magadha', 'nanda'], ['nanda', 'maurya'], ['ores', 'magadha', 'd', 'Kosambi stressed the control of metals. Others answer that ores were available to several states, and that the political use of them made the difference.']], {
    v: [['kosambi', 'He explained the success of Magadha by its control over metals and forest land.', ['ores', 'army']], ['raychaudhuri', 'He gave weight to geography and to the character of the rulers and their advisers.', ['site', 'kings']], ['thapar', 'She points to the combination of natural resources with a state that could collect revenue regularly.', ['soil', 'ores', 'magadha']]],
    x: [['maurya', 'army', 'The Mauryas inherited the army of Magadha. They came after its rise.'], ['nanda', 'site', 'The hills and rivers of Magadha are conditions of nature and were not created by the Nandas.'], ['marriage', 'soil', 'Marriages brought alliances and territory, but they did not make the land fertile.']] });

  C('maurya', 'Ashoka, dhamma and the end of the empire', 'anc', 'H2', 'h2-ash', 'Did the policy of Ashoka weaken the empire that he had inherited?', [
    ['empire', 0, 'An empire of many regions', 'Settled plains, forest peoples, trading towns and pastoral groups were ruled from Pataliputra through governors and inspectors.'],
    ['kalinga', 1, 'The war in Kalinga, c. 261 BCE', 'The thirteenth major rock edict speaks of one hundred thousand killed and one hundred and fifty thousand carried away.'],
    ['sects', 1, 'Rival religious communities', 'Buddhists, Brahmanas, Ajivikas and Jainas competed for respect and patronage, and the edicts ask all of them for restraint in speech.'],
    ['dhamma', 2, 'The policy of dhamma', 'The king asked for obedience to parents, kindness to servants and animals, respect for all sects and conquest by dhamma in place of war.'],
    ['officers', 3, 'New officers and edicts', 'Dhamma mahamattas, tours and inscriptions in local scripts brought the king into direct contact with his subjects.'],
    ['missions', 3, 'Missions beyond the empire', 'Envoys went to the Hellenistic kings, and Pali tradition connects Mahinda with the conversion of Sri Lanka.'],
    ['cost', 3, 'The cost of army and officials', 'The empire had to pay a large staff from agrarian revenue, and later coins contain less silver.'],
    ['heirs', 4, 'Weak successors and provinces', 'After Ashoka the sources disagree even on the names of the kings, and distant provinces broke away.'],
    ['fall', 4, 'The end of the dynasty, c. 185 BCE', 'Pushyamitra Shunga killed Brihadratha during a review of the army.']], [
    ['empire', 'dhamma'], ['kalinga', 'dhamma'], ['sects', 'dhamma'], ['dhamma', 'officers'], ['dhamma', 'missions'], ['empire', 'cost'], ['cost', 'fall', 'd', 'Kosambi reads the debased coinage as a sign of financial strain. Romila Thapar replies that it may also reflect a growing demand for money.'], ['cost', 'heirs'], ['heirs', 'fall'], ['dhamma', 'fall', 'd', 'Haraprasad Shastri saw the fall as a Brahmanical reaction to the policy, and Raychaudhuri blamed its pacifism. Romila Thapar rejects both, since the army was never disbanded and Brahmanas are treated with respect in the edicts.'], ['missions', 'heirs', 's', 'The missions came before the weakening of the provinces, but no source connects the two.']], {
    v: [['raychaudhuri', 'He argued that the renunciation of war weakened the military strength of the empire.', ['dhamma', 'fall']], ['kosambi', 'He pointed to pressure on the economy and to the debasement of the coinage.', ['cost', 'fall']], ['thapar', 'She reads dhamma as a policy for holding a diverse empire together and explains its end by the weakness of institutions that depended on the person of the king.', ['empire', 'dhamma', 'heirs']], ['Haraprasad Shastri', 'He explained the revolt of Pushyamitra as a reaction of the Brahmanas.', ['sects', 'fall']]],
    x: [['fall', 'dhamma', 'The dynasty ended about half a century after the edicts had been issued.'], ['missions', 'kalinga', 'The missions belong to the years after the war, when the king had turned to conquest by dhamma.'], ['heirs', 'empire', 'The empire existed before the later kings and was not the result of their weakness.']] });

  C('gupta', 'Land grants and the early medieval order', 'anc', 'H2', 'h2-gup', 'What happened to the Gupta state, and does the word feudalism describe it?', [
    ['grants', 0, 'Grants of land and villages', 'Land grants, known in the Deccan since the first centuries CE, multiplied from the fourth century. Brahmanas, temples and later also officers received villages, often with rights to taxes and justice.'],
    ['huna', 1, 'Attacks of the Hunas', 'Skandagupta repelled them in the 450s, but Toramana and Mihirakula ruled parts of the west in the early sixth century.'],
    ['trade', 1, 'Changes in long-distance trade', 'Trade with the Roman world had declined, and gold coins contained less gold under the later rulers.'],
    ['vassal', 1, 'Stronger subordinate rulers', 'Officers and conquered princes made their positions hereditary and maintained their own troops.'],
    ['end', 2, 'The Gupta empire breaks up, c. 550 CE', 'Maukharis, Later Guptas, Maitrakas and others became independent in the regions that they already governed.'],
    ['samanta', 3, 'Kings among samantas', 'A great king was now surrounded by tributary lords, whose titles and duties are described in the Harshacharita.'],
    ['towns', 3, 'Decay of many towns', 'Excavations at several sites show thinner layers after the third or the sixth century, though the pattern was not the same everywhere.'],
    ['village', 3, 'Expansion of cultivation', 'Grants in forest regions brought new land under the plough and new communities into the social order.'],
    ['region', 4, 'Regional kingdoms and cultures', 'New ruling families, temples, scripts and languages took shape in the regions between the seventh and the twelfth century.']], [
    ['grants', 'vassal'], ['grants', 'village'], ['huna', 'end'], ['vassal', 'end'], ['trade', 'end', 'd', 'The debasement of gold coins is certain, but how far it reflects a general decline of trade is debated.'], ['trade', 'towns', 'd', 'R. S. Sharma linked the decay of towns with the decline of trade. B. D. Chattopadhyaya points to towns that continued or were newly founded.'], ['end', 'samanta'], ['vassal', 'samanta'], ['samanta', 'region'], ['village', 'region'], ['huna', 'grants', 's', 'Grants of land are older than the Huna invasions and continued for other reasons.']], {
    v: [['rssharma', 'He interpreted land grants, the decline of trade and the subjection of peasants as signs of Indian feudalism.', ['grants', 'trade', 'towns', 'vassal']], ['mukhia', 'He denied that the European concept fits, because Indian peasants controlled their own labour and tools to a greater degree.', ['village']], ['bdc', 'He describes the period as one of formation, in which local societies were drawn into regional states.', ['village', 'samanta', 'region']], ['kulke', 'He studies the integration of local chiefs and cults into regional kingdoms.', ['samanta', 'region']]],
    x: [['region', 'grants', 'Grants multiplied from the fourth century, before the regional kingdoms had been formed.'], ['samanta', 'huna', 'The Huna attacks came from outside and were not caused by the relations of kings and samantas.'], ['towns', 'huna', 'The invasions of the Hunas had their origin in Central Asia, not in the decline of Indian towns.']] });

  /* ================= Medieval ================= */
  C('sultanate', 'The foundation of the Delhi Sultanate', 'med', 'H4', 'h4-ds1', 'How did raids turn into a lasting state?', [
    ['rajput', 0, 'Rivalry among the northern kingdoms', 'Chahamanas, Gahadavalas, Chandellas and Chaulukyas fought one another as often as they fought invaders.'],
    ['ghur', 0, 'The rise of Ghur', 'The Ghurids occupied Ghazni in the 1170s and took Lahore from the last Ghaznavid in 1186.'],
    ['horse', 0, 'Mounted archers and slave officers', 'Armies with good horses were commanded by mamluks who owed their careers to the ruler alone.'],
    ['west', 1, 'Pressure from Khwarazm', 'The Ghurids lost their western lands after 1204, which increased the importance of India to them.'],
    ['tarain', 2, 'The second battle of Tarain, 1192', 'Muizzuddin defeated Prithviraja III. Chandawar followed in 1194, and Bihar and Bengal were reached soon afterwards.'],
    ['forts', 3, 'Garrisons in the chief towns', 'Officers held Delhi, Ajmer, Badaun and other places, and drew their pay from the surrounding country.'],
    ['1206', 3, 'Independence of Lahore and Delhi, 1206', 'After the murder of Muizzuddin his slave Qutbuddin Aibak ruled the Indian lands on his own account.'],
    ['iltutmish', 4, 'The state of Iltutmish', 'He defeated his rivals, struck the silver tanka, gave out iqtas and received a robe from the caliph in 1229.'],
    ['mongol', 4, 'The Mongol conquests to the west', 'Delhi became a refuge for scholars, craftsmen and nobles after 1220.']], [
    ['rajput', 'tarain'], ['ghur', 'tarain'], ['horse', 'tarain'], ['west', '1206'], ['tarain', 'forts'], ['forts', '1206'], ['1206', 'iltutmish'], ['forts', 'iltutmish'], ['mongol', 'iltutmish'], ['tarain', 'mongol', 's', 'The Mongol conquests followed the battle, but their causes lay in Mongolia and Central Asia.'], ['horse', 'forts', 'd', 'Mohammad Habib explained the conquest by a social revolution in the towns. Irfan Habib and others give greater weight to cavalry and to the control of revenue.']], {
    v: [['mhabib', 'He argued that the new regime found support among artisans, whom the older order had kept outside the towns.', ['forts']], ['jsarkar', 'He stressed the military qualities of the invaders and the divisions among their opponents.', ['horse', 'rajput']], ['Peter Jackson', 'He follows the slow separation of the Indian conquests from the Ghurid empire.', ['west', '1206', 'iltutmish'], 'jackson-ds']],
    x: [['mongol', 'tarain', 'The battle was fought in 1192, before the Mongols had been united under Chinggis Khan in 1206.'], ['iltutmish', 'forts', 'The garrisons were placed in the 1190s, before the reign of Iltutmish began in about 1210.'], ['1206', 'ghur', 'The rise of Ghur came first. Aibak’s independence was one of its results.']] });

  C('market', 'The market regulations of Alauddin Khalji', 'med', 'H4', 'h4-ds2', 'Were the prices controlled for the army alone, or for the general good?', [
    ['mongol', 0, 'Mongol attacks', 'The Mongols came close to Delhi in 1299 and besieged it in about 1303, while a large part of the army was engaged elsewhere.'],
    ['revolt', 0, 'Conspiracies of nobles', 'After several plots the sultan restricted wine, social gatherings and marriages among the nobles.'],
    ['army', 1, 'A large army paid in cash', 'Barani gives the pay of a horseman as 234 tankas a year, with 78 more for a second horse.'],
    ['rev', 1, 'Half of the crop as revenue', 'The demand in the Doab was raised to half and collected after measurement, partly in grain.'],
    ['inflation', 1, 'Treasure from the Deccan', 'The booty that Alauddin had brought from Devagiri in 1296 was spent at Delhi and increased the money in circulation.'],
    ['market', 2, 'Fixed prices in the markets of Delhi', 'Separate markets were set up for grain, for cloth and other goods, and for horses, slaves and cattle.'],
    ['control', 3, 'Inspectors, stores and penalties', 'The shahna-i-mandi, registered carriers, royal granaries and reports from several sources kept prices stable.'],
    ['peasant', 3, 'Pressure on cultivators and headmen', 'The khuts and muqaddams lost their privileges, and peasants had to sell their grain near the field.'],
    ['south', 4, 'Campaigns to the Deccan and the far south', 'The army under Malik Kafur reached Warangal, Dvarasamudra and Madurai between 1309 and 1311.'],
    ['lapse', 4, 'End of the regulations', 'They were not continued after the sultan’s death in 1316.']], [
    ['mongol', 'army'], ['army', 'market'], ['rev', 'market'], ['inflation', 'market', 'd', 'Several historians add the effect of the treasure on prices. Barani himself speaks of the pay of the army.'], ['market', 'control'], ['rev', 'peasant'], ['market', 'peasant'], ['army', 'south'], ['control', 'lapse'], ['revolt', 'market', 's', 'The measures against the nobles came a little earlier. They served the safety of the sultan and were not the reason for fixing prices.']], {
    v: [['barani', 'He says that the sultan wanted a large army at low pay, and also that low prices were a means of humbling Hindu merchants and headmen.', ['army', 'market', 'peasant']], ['khusrau', 'He praises the low prices as a benefit to the whole people.', ['market', 'control']], ['ihabib', 'He defended the account of Barani, who explains the regulations by the need to pay a large army.', ['army', 'market', 'rev']]],
    x: [['south', 'mongol', 'The Mongol attacks came from the north-west and began before the southern campaigns.'], ['lapse', 'rev', 'The higher demand was introduced early in the reign and did not result from the end of the regulations.'], ['control', 'inflation', 'The system of control was meant to keep prices down. It was a response to rising prices, not their origin.']] });

  C('vijayanagara', 'Talikota and the end of the great city', 'med', 'H4', 'h4-vij', 'Why did four rival sultans combine against Vijayanagara in 1565?', [
    ['doab', 0, 'The contest for the Raichur doab', 'The fertile land between the Krishna and the Tungabhadra had been fought over since the fourteenth century.'],
    ['deccan', 0, 'Five successors of the Bahmanis', 'Bijapur, Ahmadnagar, Golconda, Bidar and Berar competed with one another and sought allies outside.'],
    ['rama', 1, 'The policy of Ramaraya', 'As regent he allied now with one sultan and now with another, and gained territory in each war.'],
    ['league', 1, 'A league of the sultans', 'Marriages between Bijapur and Ahmadnagar joined four of the states against the common danger.'],
    ['battle', 2, 'The battle of 23 January 1565', 'The army of Vijayanagara was defeated between Rakkasagi and Tangadagi, and Ramaraya was captured and killed.'],
    ['sack', 3, 'The capital is plundered', 'The city was occupied for some months and never recovered its former size.'],
    ['court', 3, 'The court moves to the south-east', 'The Aravidu kings ruled from Penukonda, and later from Chandragiri and Vellore.'],
    ['nayaka', 4, 'Independent Nayakas', 'Madurai, Thanjavur, Gingee, Ikkeri and Mysore became states in their own right.'],
    ['rivals', 4, 'The sultans divide again', 'Bijapur and Golconda expanded southwards, but the league did not outlast its victory.']], [
    ['doab', 'rama'], ['deccan', 'rama'], ['rama', 'league'], ['deccan', 'league'], ['league', 'battle'], ['battle', 'sack'], ['battle', 'court'], ['court', 'nayaka'], ['battle', 'rivals'], ['sack', 'rivals', 's', 'The sultans quarrelled again soon after the plunder, but because of their older rivalry and not because of the plunder itself.'], ['sack', 'nayaka', 'd', 'Burton Stein held that the empire had always been a loose, segmentary structure, so that the power of the Nayakas was older than the battle.']], {
    v: [['sastri', 'He saw the empire as a defence of Hindu institutions against the sultanates.', ['doab', 'battle']], ['stein', 'He described Vijayanagara as a segmentary state with powerful chiefs below the king.', ['nayaka', 'court'], 'stein-vij'], ['Richard Eaton', 'He places the battle within the shared political culture of the Deccan and rejects a purely religious explanation.', ['rama', 'league'], 'eaton-pers']],
    x: [['nayaka', 'league', 'The league was formed by the sultans before the battle. The independence of the Nayakas came later.'], ['sack', 'rama', 'Ramaraya was already dead when the city was plundered.'], ['rivals', 'doab', 'The contest for the doab began two centuries earlier.']] });

  C('mughal-rise', 'The foundation of Mughal rule', 'med', 'H4', 'h4-mug1', 'Was the victory at Panipat enough to found an empire?', [
    ['uzbek', 0, 'The Uzbeks take Samarqand', 'Babur lost his ancestral lands to Shaibani Khan and ruled in Kabul from 1504.'],
    ['lodi', 0, 'Discontent under Ibrahim Lodi', 'Afghan nobles resented the sultan’s claim to stand high above them, and some of them turned against him.'],
    ['invite', 1, 'Invitations from Punjab', 'Daulat Khan Lodi and Alam Khan asked for help. Babur also mentions an envoy of Rana Sanga.'],
    ['guns', 1, 'Cannon and matchlocks', 'Ustad Ali and Mustafa directed the guns, which stood behind carts tied together.'],
    ['panipat', 2, 'The first battle of Panipat, 1526', 'Flanking parties enclosed the crowded army of Ibrahim Lodi, who died on the field.'],
    ['khanwa', 3, 'Khanwa and Ghaghra, 1527 and 1529', 'Babur defeated the confederacy of Rana Sanga and then the Afghans of the east.'],
    ['humayun', 3, 'The exile of Humayun', 'Sher Khan defeated him at Chausa in 1539 and at Kanauj in 1540, and the Surs ruled until 1555.'],
    ['sher', 3, 'The reforms of Sher Shah', 'Measurement of land, the rupee of silver and roads with rest houses outlasted his short reign.'],
    ['akbar', 4, 'The empire of Akbar', 'After the second battle of Panipat in 1556 the conquest was joined to durable institutions.']], [
    ['uzbek', 'panipat'], ['lodi', 'invite'], ['invite', 'panipat', 'd', 'Babur says that an envoy of Rana Sanga offered a joint attack. Several historians doubt it, since no other source confirms the offer.'], ['guns', 'panipat'], ['lodi', 'panipat'], ['panipat', 'khanwa'], ['khanwa', 'akbar'], ['humayun', 'sher'], ['sher', 'akbar'], ['panipat', 'humayun', 's', 'The exile followed fourteen years later and had its own causes: the strength of Sher Khan, the quarrels of the brothers and the unfinished conquest.'], ['guns', 'khanwa']], {
    v: [['babur', 'He attributed his victory to the grace of God and noted that his own force was far smaller than that of his opponent.', ['panipat']], ['satish-chandra', 'He holds that Khanwa was at least as decisive as Panipat, because the Rajputs under Sanga were the stronger power.', ['khanwa', 'panipat'], 'chandra-med'], ['Iqtidar Alam Khan', 'He studied the use of gunpowder weapons and shows that they worked together with mounted archers.', ['guns', 'panipat']]],
    x: [['akbar', 'sher', 'Sher Shah died in 1545, eleven years before the accession of Akbar.'], ['khanwa', 'lodi', 'Ibrahim Lodi had died at Panipat a year before Khanwa.'], ['humayun', 'uzbek', 'The Uzbek conquest of Samarqand belongs to the youth of Babur.']] });

  C('akbar-policy', 'Akbar’s religious policy', 'med', 'H4', 'h4-mug2', 'Was the policy a matter of conviction, of statecraft, or of both?', [
    ['nobles', 0, 'A nobility from many lands', 'Turanis, Iranis, Indian Muslims and Rajputs served the same ruler, and no single group could be allowed to dominate.'],
    ['sufi', 0, 'Sufi and bhakti teaching', 'Pantheistic Sufism and the devotional movements had prepared an audience for the idea that truth is one.'],
    ['rajput', 1, 'Alliances with Rajput houses', 'The marriage with the daughter of Bharmal of Amber in 1562 opened high office to Rajput princes.'],
    ['tax', 1, 'Pilgrim tax and jizya given up', 'The tax on pilgrims was remitted in 1563 and the jizya in 1564, according to Abul Fazl.'],
    ['ibadat', 1, 'Debates in the Ibadat Khana', 'From 1575 Muslim divines met at Fatehpur Sikri. Brahmanas, Jainas, Parsis and Jesuits were heard later.'],
    ['sulh', 2, 'Sulh-i kul, peace with all', 'The state claimed to treat all communities with the same care, and Abul Fazl gave the idea its theory.'],
    ['mahzar', 3, 'The mahzar of 1579', 'Leading divines declared that the emperor might choose between differing opinions of the jurists.'],
    ['tauhid', 3, 'Tauhid-i Ilahi, c. 1582', 'A small circle of nobles became personal disciples of the emperor. It was not a new religion for the people.'],
    ['critics', 3, 'Opposition of some divines', 'Badauni accused the emperor of leaving Islam, and the revolt of 1580 to 1581 used the same charge.'],
    ['legacy', 4, 'A lasting partnership of elites', 'Rajput service and the principle of equal treatment outlived the reign, although they were interpreted differently later.']], [
    ['nobles', 'sulh'], ['nobles', 'rajput'], ['sufi', 'sulh'], ['rajput', 'sulh'], ['tax', 'sulh'], ['ibadat', 'sulh'], ['ibadat', 'mahzar'], ['sulh', 'tauhid'], ['mahzar', 'critics'], ['sulh', 'legacy'], ['rajput', 'legacy'], ['rajput', 'tax', 'd', 'The remission followed the marriage of 1562 closely, but Abul Fazl presents it as a matter of principle. Iqtidar Alam Khan argues that the early measures were still tactical.'], ['tauhid', 'legacy', 's', 'The circle of disciples came to an end after Akbar and did not carry the policy into later reigns.']], {
    v: [['badauni', 'He judged the policy as an abandonment of Islam under the influence of bad advisers.', ['ibadat', 'mahzar', 'critics']], ['athar-ali', 'He traces sulh-i kul to the philosophical ideas of Abul Fazl and Ibn al-Arabi.', ['sufi', 'sulh']], ['Iqtidar Alam Khan', 'He distinguishes stages and connects them with the changing composition of the nobility.', ['nobles', 'rajput', 'tax']], ['S. A. A. Rizvi', 'He studied the religious and intellectual circle round Akbar and Abul Fazl in detail.', ['ibadat', 'sulh', 'tauhid']]],
    x: [['tauhid', 'ibadat', 'The debates began in 1575, several years before the circle of disciples was formed.'], ['critics', 'tax', 'The taxes were given up in the 1560s, long before the opposition of 1579 to 1581.'], ['legacy', 'nobles', 'The mixed nobility existed at the start of the reign and was one of the conditions of the policy.']] });

  C('dahsala', 'From measurement to the ain-i-dahsala', 'med', 'H5', 'h5-econ', 'How did the Mughals come to demand their revenue in cash?', [
    ['sher', 0, 'Sher Shah’s schedule of crops', 'Land was measured, and one third of the average of good, middling and poor yields was taken as the demand.'],
    ['silver', 0, 'Silver from overseas trade', 'Imports of bullion through Gujarat and Bengal made payment in rupees possible on a large scale.'],
    ['one', 1, 'One schedule for all provinces', 'In the first years of Akbar a single list of prices was used everywhere, which burdened regions where grain was cheap.'],
    ['karori', 1, 'The experiment of 1574 and 1575', 'Land was brought under direct administration and measured again by officers called karoris.'],
    ['dahsala', 2, 'The ain-i-dahsala, 1580', 'For each assessment circle the demand in cash was fixed on the average yields and prices of the past ten years.'],
    ['zabt', 3, 'The zabt provinces', 'Measurement with cash rates was applied from Lahore to Allahabad, and in Gujarat, Malwa and parts of Rajasthan.'],
    ['market', 3, 'Peasants sell for money', 'Cash demand drew grain and cash crops into the market and strengthened moneylenders and grain merchants.'],
    ['jama', 3, 'A register of expected revenue', 'The assessed income, jama, made it possible to assign jagirs of a known value to mansabdars.'],
    ['strain', 4, 'Strain on the peasantry', 'High demand and the frequent transfer of jagirs could drive cultivators to flight or resistance.']], [
    ['sher', 'one'], ['one', 'dahsala'], ['karori', 'dahsala'], ['silver', 'dahsala'], ['dahsala', 'zabt'], ['zabt', 'market'], ['dahsala', 'jama'], ['silver', 'market'], ['jama', 'strain'], ['market', 'strain', 'd', 'Irfan Habib sees growing exploitation. Others, among them Muzaffar Alam, find prosperity in several regions in the early eighteenth century.'], ['karori', 'zabt', 's', 'The karoris came first, but the zabt rates rested on the ten-year averages and not on the experiment alone.']], {
    v: [['ihabib', 'He holds that the demand took almost the whole surplus and in the end provoked revolt.', ['strain', 'jama']], ['moreland', 'He reconstructed the stages of the settlement from the Ain and judged the burden to be heavy.', ['sher', 'dahsala']], ['moosvi', 'She used the statistics of the Ain to estimate yields, prices and the share of the ruling class.', ['dahsala', 'jama'], 'moosvi']],
    x: [['jama', 'silver', 'The import of silver depended on foreign trade and not on the register of revenue.'], ['strain', 'karori', 'The experiment belongs to the 1570s, while signs of strain are reported mainly for the seventeenth century.'], ['market', 'sher', 'Sher Shah died in 1545, long before the cash rates of 1580.']] });

  C('mughal-decline', 'The decline of the Mughal empire', 'med', 'H4', 'h4-mug3', 'Did the empire fall through persons, through its system, or through the growth of its regions?', [
    ['system', 0, 'An empire resting on mansab and jagir', 'Nobles were paid by assignments of revenue that were transferred every few years.'],
    ['deccan', 1, 'A quarter of a century in the Deccan', 'Aurangzeb annexed Bijapur in 1686 and Golconda in 1687, but the war with the Marathas did not end.'],
    ['jagir', 1, 'Too few good jagirs', 'New nobles from the Deccan had to be provided for, while many assigned lands yielded less than their nominal value.'],
    ['peasant', 1, 'Risings of Jats, Satnamis and Sikhs', 'Peasants and local leaders resisted the demands of assignees and officials in several regions.'],
    ['1707', 2, 'The death of Aurangzeb, 1707', 'War among his sons was followed by short reigns, and by 1719 the Sayyid brothers were setting up emperors.'],
    ['court', 3, 'Factions at court', 'Irani, Turani and Indian Muslim nobles competed for office, and the wazir became more powerful than the emperor.'],
    ['region', 3, 'Governors become rulers', 'Hyderabad, Bengal and Awadh kept their revenue at home while still recognising the emperor.'],
    ['maratha', 3, 'Maratha expansion', 'From 1719 the Marathas claimed chauth and sardeshmukhi by imperial grant and then moved into the north.'],
    ['nadir', 4, 'Nadir Shah and Ahmad Shah Abdali', 'Delhi was sacked in 1739, and the north-western provinces were lost.'],
    ['company', 4, 'The rise of the Company', 'After Plassey and Buxar the Diwani of 1765 gave the Company the revenue of the richest province.']], [
    ['system', 'jagir'], ['deccan', 'jagir'], ['jagir', 'peasant'], ['jagir', 'court'], ['deccan', '1707', 's', 'The emperor died at the age of eighty-eight during the campaign, but the campaign did not cause his death.'], ['1707', 'court'], ['court', 'region'], ['peasant', 'region'], ['deccan', 'maratha'], ['court', 'nadir'], ['region', 'company', 'd', 'Older accounts see a vacuum that the Company filled. C. A. Bayly and others argue that the Company used the wealthy and stable successor states.'], ['region', 'nadir', 'd', 'Independent governors sent little help to Delhi, but whether a united court would have stopped Nadir Shah is a matter of opinion.']], {
    v: [['jsarkar', 'He stressed the character and the religious policy of Aurangzeb and the decay of the nobility.', ['deccan', 'peasant', '1707']], ['ihabib', 'He explained the crisis by the exploitation of the peasantry, which led to agrarian revolt.', ['jagir', 'peasant'], 'habib-agr'], ['satish-chandra', 'He described a crisis of the jagirdari system and its effect on the parties at court.', ['jagir', 'court']], ['athar-ali', 'He showed how the enlargement of the nobility after the conquest of the Deccan overburdened the system.', ['deccan', 'jagir'], 'ali-nobility'], ['alam', 'He finds economic growth in Awadh and Punjab and explains autonomy by the strength of the regions.', ['region'], 'alam-crisis']],
    x: [['nadir', 'jagir', 'The shortage of jagirs was already discussed under Aurangzeb, half a century before the invasion of 1739.'], ['company', 'court', 'The factions weakened the court long before the Company became a territorial power.'], ['region', 'system', 'The mansab system was created by Akbar and is much older than the successor states.']] });

  C('maratha', 'The rise of the Maratha state', 'med', 'H4', 'h4-mar', 'Was it the work of one leader, or of a society that was ready for him?', [
    ['land', 0, 'Hills, forts and poor soil', 'The Western Ghats favoured small and mobile forces, and the hill forts were hard to take.'],
    ['bhakti', 0, 'A common language of devotion', 'The poems of Jnaneshwar, Eknath, Tukaram and Ramdas were known to all classes in Marathi.'],
    ['service', 0, 'Service under the Deccan sultans', 'Maratha families held revenue rights and commanded horsemen in Ahmadnagar and Bijapur.'],
    ['weak', 1, 'The weakening of Bijapur', 'Mughal pressure and disputes at court left the western forts poorly defended.'],
    ['shivaji', 1, 'Shivaji’s early conquests', 'He took forts round Pune, killed Afzal Khan in 1659 and sacked Surat in 1664.'],
    ['1674', 2, 'The coronation at Raigad, 1674', 'With the title of Chhatrapati he claimed the rank of an independent king.'],
    ['admin', 3, 'Eight ministers and direct revenue', 'The ashta pradhan advised the king, and he tried to replace hereditary revenue farmers by officials.'],
    ['chauth', 3, 'Chauth and sardeshmukhi', 'A quarter and a further tenth of the revenue were claimed from neighbouring lands.'],
    ['war', 3, 'The war of independence, 1681 to 1707', 'After the execution of Sambhaji in 1689 Rajaram and then Tarabai continued the resistance.'],
    ['peshwa', 4, 'Expansion under the Peshwas', 'Balaji Vishwanath obtained imperial grants in 1719, and Baji Rao I turned to Malwa, Gujarat and the north.']], [
    ['land', 'shivaji'], ['service', 'shivaji'], ['weak', 'shivaji'], ['bhakti', '1674', 'd', 'Ranade saw the saints as teachers of a nation. Later historians doubt that their message was political.'], ['shivaji', '1674'], ['1674', 'admin'], ['1674', 'chauth', 's', 'Chauth had been collected before the coronation. The title gave the claim a new legal colour, but was not its origin.'], ['shivaji', 'chauth'], ['1674', 'war'], ['war', 'peshwa'], ['chauth', 'peshwa']], {
    v: [['ranade', 'He described the movement as the rise of a nation, prepared by the teaching of the saints.', ['bhakti', '1674']], ['grant-duff', 'He compared their rise with a fire in the parched grass of the Sahyadri mountains.', ['land', 'shivaji']], ['satish-chandra', 'He looks to the social position of the peasants and small landholders whom Shivaji joined together.', ['service', 'admin']], ['Stewart Gordon', 'He studies the state as a product of Deccan institutions and of war.', ['service', 'chauth', 'war'], 'gordon-mar']],
    x: [['peshwa', 'shivaji', 'The Peshwas became the leading power after 1713, a generation after the death of Shivaji in 1680.'], ['war', 'weak', 'Bijapur was already weak when Shivaji began. The long war came after its annexation in 1686.'], ['admin', 'land', 'Institutions do not create mountains. The country was a condition that they had to take into account.']] });
})(window.JRF);
