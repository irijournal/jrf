
(function (J) {
'use strict';
J.CHARTS = {}; J.CHART_IDS = [];
J.chart = function (id, t, f, u, tp, q, steps, links, more) {
var n = {}; steps.forEach(function (s) { n[s[0]] = { k: s[0], g: s[1], t: s[2], d: s[3] }; });
J.CHARTS[id] = { id: id, t: t, f: f, u: u, tp: tp, q: q, n: n, o: steps.map(function (s) { return s[0]; }), l: links.map(function (l) { return { a: l[0], b: l[1], k: l[2] || 'c', n: l[3] || '' }; }), v: (more && more.v) || [], x: (more && more.x) || [] }; J.CHART_IDS.push(id);
};
var C = J.chart;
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


(function (J) {
'use strict';
var C = J.chart;
C('europeans', 'The European companies in India', 'mod', 'H7', 'h7-eur', 'Why did merchants from Europe come, and how did some of them end as rulers?', [
['spice', 0, 'Demand for spices and textiles', 'Pepper, fine cottons and silk brought high profits in Europe, but reached it through many intermediaries.'],
['ottoman', 0, 'Costly routes through the Levant', 'Venetian, Egyptian and Ottoman middlemen and customs raised the price of Asian goods.'],
['ships', 0, 'Better ships and navigation', 'The caravel, the compass and tables of latitude made long ocean voyages less uncertain.'],
['gama', 1, 'The voyage of Vasco da Gama, 1498', 'He reached the coast near Calicut with the help of a pilot who knew the Arabian Sea.'],
['goa', 1, 'The Portuguese Estado da India', 'Goa was taken in 1510, and ships were required to carry a licence called the cartaz.'],
['coys', 2, 'Joint-stock companies, 1600 and 1602', 'The English and the Dutch companies joined the capital of many merchants under a charter of monopoly.'],
['fact', 3, 'Factories on both coasts', 'Surat, Masulipatnam, Madras, Bombay, Pondicherry and Calcutta became centres of buying and lending.'],
['silver', 3, 'Bullion for Indian goods', 'Europe sold little that India wanted, so that silver from America paid for cloth, silk and saltpetre.'],
['wars', 4, 'The Carnatic wars, 1746 to 1763', 'French and English forces took sides in disputes at Hyderabad and Arcot and learned to use trained sepoys.'],
['rule', 4, 'Territorial power', 'After 1757 the English Company used the revenue of Bengal in place of silver from Europe.']], [
['spice', 'gama'], ['ottoman', 'gama', 'd', 'It was long said that the fall of Constantinople in 1453 had closed the routes. Prices and customs show that trade through Egypt went on, so the wish for direct profit explains more than a blockade.'], ['ships', 'gama'], ['gama', 'goa'], ['gama', 'coys', 's', 'The voyage came a century before the companies. Their form, a joint stock under a charter, was a product of commerce in northern Europe.'], ['goa', 'coys'], ['spice', 'coys'], ['coys', 'fact'], ['fact', 'silver'], ['fact', 'wars'], ['wars', 'rule'], ['silver', 'rule', 'd', 'The wish to replace bullion by Indian revenue is documented after 1757. Whether it was a motive before that date is disputed.']], {
v: [['panikkar', 'He called the centuries after 1498 the Vasco da Gama epoch, an age of maritime domination by Europe.', ['gama', 'goa']], ['kn-chaudhuri', 'He treats the English Company as a planned commercial organisation and places it in the older world of Indian Ocean trade.', ['coys', 'fact', 'silver'], 'chaudhuri-tc'], ['das-gupta', 'He explains the decline of Surat and its merchants mainly by the breakdown of political order in the hinterland.', ['fact']]],
x: [['wars', 'coys', 'The companies were founded about a century and a half before the Carnatic wars.'], ['silver', 'ships', 'The improvement of ships belongs to the fifteenth century, before American silver had been found.'], ['rule', 'fact', 'The trading stations came first. Territorial power grew out of them after 1757.']] });
C('plassey', 'From Plassey to the Diwani', 'mod', 'H7', 'h7-bri', 'How did a trading company become the ruler of Bengal within eight years?', [
['farman', 0, 'The farman of 1717', 'Farrukhsiyar allowed the Company to trade free of duty for a yearly payment of 3,000 rupees.'],
['abuse', 1, 'Misuse of the free passes', 'Servants of the Company covered their private trade with its dastaks, and the Nawab lost revenue.'],
['fort', 1, 'Fortification of Calcutta', 'Siraj-ud-daula objected when the works were strengthened without his permission, and took the town in June 1756.'],
['plot', 1, 'Conspiracy at Murshidabad', 'Mir Jafar, Rai Durlabh and the bankers of the house of Jagat Seth came to terms with Clive.'],
['plassey', 2, 'Plassey, 23 June 1757', 'Most of the Nawab’s army stood aside, and Mir Jafar was placed on the throne.'],
['puppet', 3, 'Nawabs made and unmade', 'Mir Jafar was replaced by Mir Qasim in 1760. The Company and its officers received land and very large presents.'],
['qasim', 3, 'Mir Qasim resists', 'He moved his capital to Monghyr and abolished inland duties for all, which removed the advantage of the English.'],
['buxar', 3, 'Buxar, 22 October 1764', 'Hector Munro defeated the combined armies of Mir Qasim, Shuja-ud-daula and Shah Alam II.'],
['diwani', 4, 'The Diwani, August 1765', 'The emperor granted the right to collect the revenue of Bengal, Bihar and Orissa.'],
['dual', 4, 'Dual government', 'The Company held the revenue while the Nawab’s officers remained responsible for order, until 1772.']], [
['farman', 'abuse'], ['abuse', 'plassey'], ['fort', 'plassey'], ['plot', 'plassey'], ['plassey', 'puppet'], ['puppet', 'qasim'], ['abuse', 'qasim'], ['qasim', 'buxar'], ['buxar', 'diwani'], ['diwani', 'dual'], ['farman', 'fort', 's', 'The grant of 1717 came first, but the works at Calcutta were strengthened because war with France was expected.'], ['plassey', 'diwani', 'd', 'The way from 1757 to 1765 was not planned from the start. P. J. Marshall stresses local crises and private interests, others an older ambition for power.']], {
v: [['Rajat Kanta Ray', 'He explains the crisis by the break between the Nawab and the ruling group of Murshidabad.', ['plot']], ['Sushil Chaudhury', 'He holds that the English were the driving force and that the conspiracy could not have succeeded without them.', ['abuse', 'plot', 'plassey']], ['Peter Marshall', 'He stresses the interests of private traders and the unplanned course of expansion.', ['abuse', 'puppet'], 'marshall-bb']],
x: [['diwani', 'abuse', 'The passes were misused from the time of the farman of 1717, half a century before the Diwani.'], ['buxar', 'plot', 'The conspiracy of 1757 took place seven years before Buxar.'], ['dual', 'qasim', 'Mir Qasim had already been defeated when the dual system was set up.']] });
C('famine', 'The Bengal famine of 1770 and the first reforms', 'mod', 'H7', 'h7-adm', 'What part did the new government play in the disaster?', [
['rain', 0, 'Failure of the rains', 'The monsoon of 1768 was poor and that of 1769 failed in large parts of Bengal and Bihar.'],
['diwani', 0, 'Revenue as the first aim', 'After 1765 the Company used the revenue to buy its export goods and raised the assessment.'],
['dual', 1, 'Power without responsibility', 'Under the dual system the Company held the money, while the Nawab’s officers had the duty of relief without the means.'],
['grain', 1, 'Purchases for the army and hoarding', 'Contemporaries accused servants of the Company and their agents of profiting from the trade in rice.'],
['famine', 2, 'The famine, 1769 to 1770', 'The usual estimate is ten million deaths, about a third of the people. Some recent work regards this number as too high.'],
['waste', 3, 'Deserted villages', 'Cultivated land went out of use, and landlords competed for tenants.'],
['rebels', 3, 'Raids by sannyasis and fakirs', 'Bands of ascetics, soldiers without employment and ruined peasants attacked treasuries and grain stores.'],
['credit', 3, 'Financial crisis of the Company', 'The Company had to ask the British government for a loan in 1772.'],
['act', 4, 'The Regulating Act, 1773', 'Parliament placed the affairs of the Company under its supervision for the first time.'],
['hastings', 4, 'Direct collection under Hastings', 'The dual system was ended in 1772, and European collectors were appointed.']], [
['rain', 'famine'], ['diwani', 'dual'], ['dual', 'famine'], ['grain', 'famine', 'd', 'The accusations of the time are well attested, but the extent of hoarding cannot be measured.'], ['famine', 'waste'], ['famine', 'rebels'], ['famine', 'credit', 'd', 'The famine reduced revenue only for a short time. High dividends, war costs and a credit crisis in London also weighed on the Company.'], ['credit', 'act'], ['dual', 'hastings'], ['famine', 'hastings'], ['rebels', 'act', 's', 'The raids happened in the same years, but the act was a response to the finances and the misgovernment of the Company.']], {
v: [['hunter', 'He described the desolation of Birbhum in the Annals of Rural Bengal and counted the famine among the turning points of its history.', ['famine', 'waste']], ['rcdutt', 'He blamed the severe collection of revenue during the scarcity.', ['diwani', 'famine'], 'dutt-econ'], ['Rajat Datta', 'He questions the high number of deaths and studies the markets for grain.', ['grain', 'famine']]],
x: [['act', 'dual', 'The dual government was set up in 1765, eight years before the act.'], ['waste', 'rain', 'Fields left empty after the famine cannot have caused the failure of the monsoon.'], ['hastings', 'grain', 'The purchases of grain belong to 1769 and 1770, before the reforms of 1772.']] });
C('permanent', 'The Permanent Settlement', 'mod', 'H8', 'h8-land', 'What did Cornwallis expect from the landlords, and what happened?', [
['farming', 0, 'Short leases to the highest bidder', 'The five-year farms of 1772 ended in arrears, flight and oppression.'],
['need', 0, 'The need for a secure income', 'The Company paid for its trade and wars from land revenue and wanted a sum that it could count on.'],
['ideas', 0, 'Belief in private property', 'Dow, Pattullo and Philip Francis argued that secure ownership would encourage improvement.'],
['debate', 1, 'Shore against Cornwallis', 'John Shore advised a settlement for ten years, because too little was known about the land.'],
['1793', 2, 'The settlement of 1793', 'Zamindars became proprietors and owed a sum that was fixed for ever, at about ten elevenths of the rent.'],
['sunset', 3, 'The Sunset Law', 'Estates were sold if payment was late, and a large part of the land changed hands within two decades.'],
['ryot', 3, 'Cultivators without protection', 'Regulations of 1799 and 1812 strengthened the power of landlords to recover rent.'],
['patni', 3, 'Chains of intermediaries', 'Under the patni tenures of Burdwan estates were leased again and again.'],
['class', 4, 'A loyal class of landlords', 'Bentinck saw in them a body of proprietors with an interest in British rule.'],
['tenancy', 4, 'Tenancy acts of 1859 and 1885', 'After peasant protest occupancy rights were recognised by law.']], [
['farming', '1793'], ['need', '1793'], ['ideas', 'debate'], ['ideas', '1793'], ['debate', '1793'], ['1793', 'sunset'], ['1793', 'ryot'], ['sunset', 'patni'], ['1793', 'class'], ['ryot', 'tenancy'], ['patni', 'ryot'], ['sunset', 'class', 'd', 'Older accounts describe a revolution in ownership. Later studies found that many purchasers were relatives, servants or neighbours of the old holders.'], ['class', 'tenancy', 's', 'The loyalty of landlords was noted before the tenancy acts, but the acts answered the protests of cultivators.']], {
v: [['rguha', 'He traced the idea of the settlement to physiocratic and mercantilist thought in Europe.', ['ideas', 'debate'], 'guha-rpb'], ['rcdutt', 'He thought that a fixed demand had protected Bengal from the worst famines and wished it for other provinces.', ['1793'], 'dutt-econ'], ['Ratnalekha Ray', 'She shows that substantial village landholders, the jotedars, kept their power beneath the zamindars.', ['ryot', 'patni']]],
x: [['tenancy', 'sunset', 'The Sunset Law belongs to the 1790s, more than sixty years before the first tenancy act.'], ['class', 'ideas', 'The ideas of Dow and Francis were published in the 1770s, before there was any class created by the settlement.'], ['patni', 'farming', 'The five-year farms of 1772 are older than the patni tenures.']] });
C('mysore', 'Mysore and the subsidiary alliance', 'mod', 'H7', 'h7-bri', 'Why was Mysore the most dangerous opponent of the Company in the south?', [
['state', 0, 'A strong revenue state', 'Haidar Ali and Tipu Sultan collected revenue through their own officers and reduced the share of intermediaries.'],
['army', 0, 'A modernised army', 'Infantry was drilled in the European manner, and iron-cased rockets were used in the field.'],
['malabar', 0, 'Control of Malabar', 'Pepper and access to the sea brought Mysore into conflict with the Company at Bombay and Tellicherry.'],
['french', 1, 'Relations with France', 'Tipu sent embassies to Paris and Constantinople and corresponded with the French at Mauritius.'],
['nizam', 1, 'The Nizam and the Marathas', 'Both joined the Company in 1790, because the growth of Mysore threatened them as well.'],
['fear', 1, 'Fear of Bonaparte', 'The French landing in Egypt in 1798 gave Wellesley a reason for war.'],
['1799', 2, 'Srirangapatnam, 4 May 1799', 'The fortress was stormed and Tipu Sultan was killed in the fighting.'],
['wodeyar', 3, 'The Wodeyars restored', 'A child of the old dynasty was placed on the throne under a subsidiary treaty.'],
['alliance', 3, 'More subsidiary treaties', 'States paid for British troops and gave up their foreign relations. Hyderabad had accepted in 1798, and Awadh followed in 1801.'],
['supreme', 4, 'Supremacy in the south', 'Tanjore and the Carnatic were taken over by 1801, and only the Marathas remained as rivals.']], [
['state', 'army'], ['malabar', 'french'], ['french', 'fear'], ['army', '1799', 'd', 'The strength of Mysore was a reason for the Company to fear it. Some historians hold that private trade in Malabar mattered as much as military danger.'], ['nizam', '1799'], ['fear', '1799'], ['malabar', '1799'], ['1799', 'wodeyar'], ['1799', 'alliance'], ['wodeyar', 'supreme'], ['alliance', 'supreme'], ['nizam', 'fear', 's', 'The alliance of 1790 came before Bonaparte’s expedition and had no connection with it.']], {
v: [['Mohibbul Hasan', 'He presents Tipu as an able administrator who understood the danger of British power.', ['state', 'army', 'french']], ['Kate Brittlebank', 'She studies the symbols by which Tipu, a new ruler, sought legitimacy.', ['state']], ['Pamela Nightingale', 'She connects the policy of the Bombay government with the interests of private traders in Malabar.', ['malabar', '1799']]],
x: [['supreme', 'nizam', 'The Nizam joined the Company in 1790 out of fear of Mysore, a decade before British supremacy in the south.'], ['wodeyar', 'state', 'The revenue state was built by Haidar Ali and Tipu before the old dynasty was restored.'], ['alliance', 'malabar', 'Mysore had conquered Malabar in the 1760s, long before the treaties of Wellesley.']] });
C('deindustrialisation', 'The decline of handicrafts', 'mod', 'H8', 'h8-ind', 'Did British rule deindustrialise India?', [
['export', 0, 'India as exporter of cloth', 'In the eighteenth century Indian cottons were sold from West Africa to Japan.'],
['mill', 0, 'Machines in Lancashire', 'The mule and the power loom reduced the price of yarn and cloth from the 1780s onwards.'],
['duty', 1, 'High duties in Britain', 'Indian cloth was charged heavily on entering Britain, while British cloth paid little in India.'],
['1813', 1, 'The trade opened in 1813', 'Private merchants could now send machine-made goods to every Indian port.'],
['court', 1, 'Fewer courts and patrons', 'The fall of native states reduced the demand for fine muslins, arms and luxury goods.'],
['decline', 2, 'Spinning collapses, weaving shrinks', 'Imported yarn and cloth took a growing share of the market between about 1820 and 1880.'],
['rural', 3, 'More dependence on the land', 'Craftsmen without work sought a living in agriculture, and rents rose.'],
['raw', 3, 'Exports of raw produce', 'Cotton, indigo, opium, jute and grain replaced finished goods in the lists of exports.'],
['survive', 4, 'Handlooms that survived', 'Weavers of coarse and of very fine cloth kept their markets, often with yarn from mills.'],
['swadeshi', 4, 'An argument for nationalism', 'The ruin of the weaver became a central theme of economic nationalism and of the Swadeshi movement.']], [
['mill', 'decline'], ['duty', 'decline'], ['1813', 'decline'], ['court', 'decline'], ['mill', '1813'], ['decline', 'rural', 'd', 'Bipan Chandra and Bagchi hold that the share of industry in employment fell. Morris and Tirthankar Roy doubt the size of the fall.'], ['decline', 'raw'], ['decline', 'survive'], ['decline', 'swadeshi'], ['raw', 'rural'], ['export', 'decline', 's', 'The great exports of cloth came first. They made the later loss more visible, but did not cause it.']], {
v: [['Amiya Bagchi', 'He estimated from the survey of Buchanan and the census of 1901 that the share of people living by industry in Bihar had fallen sharply.', ['decline', 'rural']], ['morris', 'He argued that the total demand grew and that weavers may have held their ground.', ['survive']], ['tirthankar-roy', 'He stresses the changes by which many crafts adapted to new markets.', ['survive'], 'roy-econ'], ['rcdutt', 'He blamed the tariff policy that sacrificed Indian industry to that of England.', ['duty', '1813'], 'dutt-econ']],
x: [['swadeshi', 'duty', 'The unequal duties date from the early nineteenth century, long before the Swadeshi movement.'], ['rural', 'mill', 'Technical change in Lancashire was not a result of poverty in Indian villages.'], ['survive', 'court', 'The decline of courts reduced the market for luxuries. The survival of handlooms did not bring it about.']] });
C('railways', 'The coming of the railways', 'mod', 'H8', 'h8-ind', 'For whom were the railways built, and what did they change?', [
['cotton', 0, 'Raw cotton for Manchester', 'Manufacturers wanted a source of cotton other than the United States.'],
['troops', 0, 'Movement of troops', 'Dalhousie’s minute of 1853 gave great weight to the military advantages of trunk lines.'],
['guarantee', 1, 'The guarantee system', 'The state promised private companies a return of about five per cent and gave them land free of charge.'],
['1853', 2, 'Bombay to Thane, 16 April 1853', 'The first public passenger line covered about 34 kilometres.'],
['market', 3, 'A wider market', 'Prices of grain in distant districts moved closer together, and exports of raw produce increased.'],
['cost', 3, 'A heavy charge on the revenue', 'Guaranteed interest was paid from taxes, and companies had little reason to save.'],
['move', 3, 'Travel and pilgrimage', 'Third-class passengers became the largest source of income from traffic in persons.'],
['steel', 4, 'Little industry at first', 'Locomotives and rails came mostly from Britain. Marx had expected in 1853 that railways would become the forerunner of modern industry.'],
['nation', 4, 'A connected public', 'Newspapers, politicians and conferences could reach the whole country.']], [
['cotton', 'guarantee'], ['troops', 'guarantee'], ['guarantee', '1853'], ['1853', 'market'], ['guarantee', 'cost'], ['1853', 'move'], ['market', 'steel', 'd', 'Nationalists saw the lack of industry as a result of colonial purchasing. Others point to the scarcity of capital and skill.'], ['move', 'nation'], ['market', 'nation'], ['1853', 'steel', 's', 'The first line was laid half a century before the steel works at Jamshedpur. The interval shows that railways did not produce heavy industry by themselves.']], {
v: [['naoroji', 'He counted the interest and profits of the railways among the drains of wealth from India.', ['guarantee', 'cost'], 'naoroji-pub'], ['marx', 'He predicted that the railway system would become the forerunner of modern industry in India.', ['steel']], ['Daniel Thorner', 'He called the guarantee private enterprise at public risk.', ['guarantee', 'cost']], ['Ian Kerr', 'He studied the engineers and labourers who built the lines and the changes in daily life.', ['move']]],
x: [['nation', 'guarantee', 'The guarantee was arranged in 1849, long before there was a national public.'], ['cost', 'troops', 'Military plans were a reason for building. The financial burden followed from it.'], ['steel', '1853', 'Indian steel works were founded only in the twentieth century.']] });
C('reform', 'Social and religious reform', 'mod', 'H8', 'h8-soc', 'Did the impulse come from the West, from Indian tradition, or from the meeting of both?', [
['state', 0, 'Colonial rule and its critics', 'Missionaries and officials described Indian customs as proof of moral decay and as a reason for foreign rule.'],
['print', 0, 'Printing and new schools', 'Books, newspapers and societies created a public in which customs could be debated.'],
['text', 0, 'Return to authoritative texts', 'Reformers and their opponents both quoted the Upanishads, the Dharmashastras or the Quran.'],
['roy', 1, 'Rammohun Roy and the Brahmo Samaj', 'He published against sati from 1818 and founded the Brahmo Sabha in 1828.'],
['1829', 2, 'Regulation XVII, December 1829', 'Bentinck declared the burning of widows illegal and punishable by the courts.'],
['1856', 3, 'The Widow Remarriage Act, 1856', 'Vidyasagar had argued from the Parashara Smriti that remarriage was permitted.'],
['west', 3, 'Movements in western India', 'The Prarthana Samaj was founded in 1867, and Phule’s Satyashodhak Samaj in 1873 attacked the power of Brahmanas.'],
['arya', 3, 'Arya Samaj, Aligarh and Deoband', 'Dayananda founded the Arya Samaj in 1875. Sayyid Ahmad Khan and the ulama of Deoband gave Muslims different answers.'],
['women', 4, 'Women as authors and organisers', 'Tarabai Shinde, Pandita Ramabai and Rokeya Hossain criticised the terms on which men had debated reform.'],
['line', 4, 'Sharper boundaries of community', 'Campaigns for purity and conversion also strengthened religious and caste identities.']], [
['state', 'roy'], ['print', 'roy'], ['text', 'roy'], ['roy', '1829'], ['state', '1829'], ['1829', '1856'], ['print', 'west'], ['text', 'arya'], ['west', 'women'], ['arya', 'line'], ['roy', 'west', 'd', 'The reformers in Bombay and Poona knew the Brahmo Samaj, but Phule’s criticism of caste had roots of its own.'], ['1829', 'arya', 's', 'The Arya Samaj was founded almost half a century later and drew on other sources.']], {
v: [['Lata Mani', 'She argues that women were the ground of the debate on sati rather than its subjects.', ['1829', 'text'], 'mani-ct'], ['pchatterjee', 'He holds that nationalists later placed the question of women in an inner domain that was closed to the state.', ['women', 'line'], 'chatterjee-nf'], ['Kenneth Jones', 'He distinguishes transitional movements with roots in the pre-colonial world from acculturative ones that grew from the colonial milieu.', ['west', 'arya'], 'jones-srrm']],
x: [['1856', 'roy', 'Rammohun Roy died in 1833, more than twenty years before the act.'], ['women', '1829', 'The writers named here belong to the later nineteenth and the early twentieth century.'], ['line', 'print', 'Printing was already in use when the movements began. It was a condition and not a result.']] });
C('education', 'English education', 'mod', 'H8', 'h8-soc', 'Was the policy of 1835 meant to enlighten, to govern, or to create clerks?', [
['1813', 0, 'One lakh of rupees, 1813', 'The Charter Act set aside a sum for literature and the sciences without saying how it should be used.'],
['demand', 0, 'Indian demand for English', 'Citizens of Calcutta founded the Hindu College in 1817 for European knowledge.'],
['clerks', 0, 'The cost of administration', 'Indians who knew English could fill the lower offices at a fraction of European pay.'],
['orient', 1, 'Orientalists and Anglicists', 'The committee was divided between support for Sanskrit and Arabic learning and instruction in English.'],
['1835', 2, 'Macaulay’s Minute, 1835', 'Bentinck resolved that the funds should henceforth promote European literature and science through English.'],
['1854', 3, 'Wood’s Despatch, 1854', 'It planned a graded system from village schools to universities, with grants in aid and training for teachers.'],
['uni', 3, 'Three universities, 1857', 'Calcutta, Bombay and Madras examined the students of affiliated colleges on the model of London.'],
['few', 4, 'Education of a few', 'Mass education and the schooling of girls remained far behind the colleges.'],
['nation', 4, 'A political middle class', 'Lawyers, teachers and journalists used the language of liberalism against the government.']], [
['1813', 'orient'], ['demand', '1835'], ['clerks', '1835'], ['orient', '1835'], ['1835', '1854'], ['1854', 'uni'], ['1835', 'few'], ['uni', 'nation'], ['uni', 'few'], ['1835', 'nation', 'd', 'Education supplied a common language, but economic grievances and discrimination in office explain more of the content of nationalism.'], ['1813', 'uni', 's', 'The grant of 1813 came first, but the universities followed from the despatch of 1854.']], {
v: [['Gauri Viswanathan', 'She argues that the study of English literature served as a means of moral government.', ['1835']], ['macaulay', 'He wanted to form a class of interpreters between the rulers and the millions whom they governed.', ['1835', 'clerks']], ['Suresh Chandra Ghosh', 'He connects the policy with the administrative needs of the Company.', ['clerks', '1835', '1854']]],
x: [['uni', 'orient', 'The controversy was decided in 1835, twenty-two years before the universities.'], ['nation', 'demand', 'The Hindu College was founded in 1817, before there was an organised national movement.'], ['1854', 'clerks', 'The need for cheap clerks was one of the reasons for the policy and existed before the despatch.']] });
C('revolt', 'The Revolt of 1857', 'mod', 'H7', 'h7-1857', 'Did one cause bring about the rising, or did several grievances meet in it?', [
['lapse', 0, 'Annexation and the Doctrine of Lapse', 'Satara, Nagpur and Jhansi passed to the Company when their rulers left no natural heir. Awadh was annexed in 1856 for alleged misgovernment.'],
['land', 0, 'Heavy assessment and lost estates', 'The summary settlement of 1856 removed many taluqdars of Awadh from their villages, and moneylenders bought land elsewhere.'],
['faith', 0, 'Fear for religion', 'Missionary preaching, the act of 1850 on the inheritance of converts and social legislation were read as attacks on custom.'],
['pay', 0, 'Grievances of the sepoys', 'Lower pay than Europeans, the loss of field allowance and the General Service Enlistment Act of 1856 caused resentment.'],
['grease', 1, 'The greased cartridges', 'The cartridge of the Enfield rifle was believed to be coated with the fat of cows and pigs.'],
['meerut', 1, 'Meerut, 10 May 1857', 'Sepoys freed their imprisoned comrades and marched to Delhi during the night.'],
['revolt', 2, 'The rising in northern India', 'Bahadur Shah was proclaimed at Delhi. Kanpur, Lucknow, Jhansi, Bareilly and Arrah became centres of the war.'],
['1858', 3, 'The Crown takes over, 1858', 'The Government of India Act ended the rule of the Company and created a Secretary of State.'],
['army', 3, 'The army reorganised', 'The proportion of Europeans was raised, artillery was kept in their hands, and recruitment turned to the so-called martial races.'],
['prince', 3, 'Princes and landlords reassured', 'The proclamation of 1858 promised to respect treaties, and annexation by lapse was given up.'],
['race', 4, 'Distance between the races', 'Mutual memories of violence hardened the social separation of Europeans and Indians.'],
['memory', 4, 'A memory for nationalists', 'Savarkar called it a war of independence in 1909, and the leaders of 1857 became national heroes.']], [
['lapse', 'revolt'], ['land', 'revolt'], ['faith', 'grease'], ['pay', 'meerut'], ['faith', 'pay'], ['grease', 'meerut'], ['meerut', 'revolt'], ['lapse', 'land'], ['land', 'grease', 's', 'The summary settlement of 1856 came before the affair of the cartridges, but had no connection with the new rifle.'], ['revolt', '1858'], ['revolt', 'army'], ['revolt', 'prince'], ['revolt', 'race'], ['revolt', 'memory'], ['grease', 'revolt', 'd', 'The cartridges gave the signal for the mutiny in the army. They do not explain why peasants and landlords joined it, and historians differ on the weight of each cause.']], {
v: [['John Lawrence', 'He regarded the rising as a mutiny of soldiers whose cause was the cartridge.', ['pay', 'grease', 'meerut']], ['savarkar', 'He called it the first war of independence, fought for religion and self-rule.', ['faith', 'revolt', 'memory'], 'savarkar-1857'], ['majumdar', 'He denied that it was the first, national or a war of independence.', ['pay', 'revolt'], 'majumdar-1857'], ['sn-sen', 'He held that it began as a fight for religion and ended as a war of independence.', ['faith', 'revolt'], 'sen-1857'], ['Eric Stokes', 'He traced rural participation to the unequal pressure of revenue and to local rivalries among landholding groups.', ['land', 'revolt'], 'stokes-pa'], ['Rudrangshu Mukherjee', 'He shows that in Awadh taluqdars and peasants fought together because the annexation had disturbed their common world.', ['lapse', 'land'], 'mukherjee-awadh']],
x: [['1858', 'lapse', 'The Doctrine of Lapse was applied before the revolt and was given up after it.'], ['army', 'pay', 'The reorganisation of the army was a consequence of the revolt.'], ['memory', 'faith', 'The nationalist reading of 1909 cannot have influenced the fears of 1857.'], ['race', 'grease', 'The cartridge belongs to January 1857. The hardening of relations followed the violence of that year.']] });
})(window.JRF);


(function (J) {
'use strict';
var C = J.chart;
C('tribal', 'Risings of forest and hill peoples', 'mod', 'H8', 'h8-move', 'Why did the Santhals rise in 1855 and the Mundas in 1899?', [
['forest', 0, 'Rights in forest and clearing', 'Families held the land that their ancestors had cleared, and the village managed the forest around it.'],
['revenue', 0, 'Revenue and private property', 'The state recognised landlords and individual owners, and communal tenures such as khuntkatti lost ground.'],
['diku', 1, 'Moneylenders, traders and contractors', 'Outsiders, called dikus, lent at ruinous interest and took land or labour in payment.'],
['court', 1, 'Police and courts far away', 'Complaints cost more than they could bring, and officials sided with creditors.'],
['prophet', 1, 'Leaders with a divine command', 'Sidhu and Kanhu spoke of a message from Thakur, and Birsa Munda announced the end of foreign rule.'],
['rising', 2, 'Hul and Ulgulan', 'The Santhals marched in June and July 1855. Birsa’s followers attacked churches and police posts at the end of 1899.'],
['force', 3, 'Suppression by the army', 'Many thousands of Santhals were killed. Birsa died in the jail at Ranchi in June 1900.'],
['pargana', 3, 'The Santhal Parganas, 1855', 'A separate district with its own regulations was created.'],
['tenancy', 4, 'The Chotanagpur Tenancy Act, 1908', 'It recorded khuntkatti rights and restricted the transfer of tribal land.'],
['memory', 4, 'Heroes of later movements', 'The names of Birsa and of Sidhu and Kanhu were taken up in the demand for Jharkhand.']], [
['forest', 'rising'], ['revenue', 'diku'], ['diku', 'rising'], ['court', 'rising'], ['prophet', 'rising'], ['revenue', 'court'], ['rising', 'force'], ['rising', 'pargana'], ['rising', 'tenancy'], ['rising', 'memory'], ['force', 'tenancy', 's', 'The defeat came first, but the act answered the grievances and not the defeat itself.'], ['prophet', 'memory', 'd', 'Whether the religious message or the demand for land formed the core of the movement is judged differently.']], {
v: [['Kumar Suresh Singh', 'He describes the movement of Birsa as both agrarian and political, with a religious form.', ['prophet', 'forest', 'memory']], ['rguha', 'He read the risings as the political acts of peasants who inverted the signs of power, and not as blind reactions.', ['rising', 'prophet'], 'guha-ea'], ['Alpa Shah', 'She asks how far the image of a united tribal community serves the interests of later elites.', ['memory']]],
x: [['tenancy', 'diku', 'The moneylenders were a cause of the rising. The act of 1908 tried to restrain them afterwards.'], ['pargana', 'prophet', 'The separate district was created as a result of the Santhal rising.'], ['memory', 'court', 'The demand for Jharkhand belongs to the twentieth century.']] });
C('indigo', 'The Indigo Revolt', 'mod', 'H8', 'h8-move', 'How did cultivators defeat the planters?', [
['demand', 0, 'Demand for dye in Europe', 'Indigo from Bengal supplied the textile industry of Britain and earned the profits of European planters.'],
['advance', 0, 'Advances and contracts', 'Under the ryoti system a small advance bound the peasant to sow indigo on part of his best land.'],
['loss', 1, 'A crop that brought losses', 'The price was fixed far below that of rice, and unpaid advances passed from father to son.'],
['force', 1, 'Violence by planters', 'Armed retainers seized cattle and imprisoned villagers in the factories.'],
['order', 1, 'A favourable order, 1859', 'The magistrate of Barasat declared that cultivators could sow what they liked, and the news spread quickly.'],
['revolt', 2, 'Refusal to sow, 1859 to 1860', 'It began in Nadia, where Digambar and Bishnucharan Biswas led the resistance, and spread through the delta.'],
['intell', 3, 'Support from the educated', 'Harish Chandra Mukherjee reported in the Hindoo Patriot, and Dinabandhu Mitra published Nil Darpan in 1860.'],
['comm', 3, 'The Indigo Commission, 1860', 'It found that the system was unsound and that peasants could not be compelled to sow.'],
['end', 4, 'Planters leave lower Bengal', 'Cultivation moved to Bihar, where Gandhi met it again in Champaran in 1917.'],
['league', 4, 'An example for later protest', 'Tenants in Pabna organised themselves with similar methods in 1873.']], [
['demand', 'advance'], ['advance', 'loss'], ['advance', 'force'], ['loss', 'revolt'], ['force', 'revolt'], ['order', 'revolt'], ['revolt', 'intell'], ['revolt', 'comm'], ['intell', 'comm', 'd', 'The press gave the revolt a wider hearing. Ranajit Guha warns that Nil Darpan shows the peasant through the eyes of a liberal middle class.'], ['comm', 'end'], ['revolt', 'end'], ['revolt', 'league'], ['end', 'league', 's', 'The Pabna leagues of 1873 opposed the rents of landlords and had nothing to do with the departure of the planters.']], {
v: [['Blair Kling', 'He called the episode the Blue Mutiny and stressed the role of village headmen and landlords.', ['order', 'revolt']], ['rguha', 'He showed how the play Nil Darpan turned a peasant revolt into an appeal to the justice of the rulers.', ['intell', 'revolt']], ['bipan', 'He counts the revolt among the most successful peasant movements, because its aim was limited and its organisation firm.', ['revolt', 'comm'], 'bipan-isi']],
x: [['end', 'loss', 'The losses of cultivators came first and were the main reason for the revolt.'], ['comm', 'order', 'The order of 1859 was given before the commission of 1860.'], ['league', 'demand', 'Demand for indigo had nothing to do with tenant leagues that were formed in 1873.']] });
C('nationalism', 'The beginnings of Indian nationalism', 'mod', 'H9', 'h9-inc', 'Why was a national congress founded in 1885 and not earlier?', [
['unity', 0, 'One administration, one market', 'Uniform laws, railways and the post joined the regions, although for the purposes of the government.'],
['educ', 0, 'An educated middle class', 'Graduates knew the political thought of Europe and found the higher offices closed.'],
['drain', 0, 'The economic critique', 'Naoroji and others explained the poverty of India by the policy of the rulers.'],
['assoc', 1, 'Regional associations', 'The Poona Sarvajanik Sabha, the Indian Association, the Madras Mahajana Sabha and the Bombay Presidency Association prepared the ground.'],
['lytton', 1, 'The policy of Lytton', 'The Vernacular Press Act, the Arms Act and the lower age limit for the civil service caused protest in the 1870s.'],
['ilbert', 1, 'The Ilbert Bill controversy, 1883', 'Europeans forced the government to change a bill that would have allowed Indian judges to try them.'],
['1885', 2, 'The Indian National Congress, 1885', 'Seventy-two delegates met in Bombay in December under W. C. Bonnerjee.'],
['mod', 3, 'Petitions and resolutions', 'The early leaders asked for wider councils, simultaneous examinations and lower military spending.'],
['1892', 3, 'The Councils Act of 1892', 'It enlarged the councils and allowed indirect election in practice, but not in name.'],
['extreme', 4, 'A demand for stronger methods', 'Tilak, Lajpat Rai, Bipin Chandra Pal and Aurobindo spoke of swaraj and self-reliance.']], [
['unity', 'assoc'], ['educ', 'assoc'], ['drain', '1885'], ['assoc', '1885'], ['lytton', 'assoc'], ['ilbert', '1885'], ['1885', 'mod'], ['mod', '1892'], ['1892', 'extreme'], ['mod', 'extreme'], ['drain', 'mod'], ['lytton', 'ilbert', 's', 'The measures of Lytton came first, but the bill was introduced under Ripon and the agitation against it was led by Europeans.'], ['educ', '1885', 'd', 'Anil Seal explained the Congress by competition for offices. Others stress shared economic and political grievances.']], {
v: [['seal', 'He saw in early politics the rivalry of regional elites for education and employment.', ['educ', 'assoc'], 'seal-emerg'], ['bipan', 'He considers the contradiction between the interests of India and those of colonialism to be the basis of nationalism.', ['drain', 'mod'], 'bipan-isi'], ['Lala Lajpat Rai', 'He made known the theory that Hume had planned the Congress as a safety valve, which most historians now reject.', ['1885']]],
x: [['extreme', 'ilbert', 'The agitation over the Ilbert Bill took place in 1883, long before the division of the Congress.'], ['1892', 'drain', 'The drain theory was put forward by Naoroji from 1867 onwards.'], ['mod', 'unity', 'Railways and a uniform administration preceded the Congress.']] });
C('swadeshi', 'The partition of Bengal and Swadeshi', 'mod', 'H9', 'h9-swad', 'Why did an administrative measure lead to a mass movement?', [
['size', 0, 'A province of 78 million', 'The government argued that Bengal had become too large to be administered from Calcutta.'],
['policy', 0, 'The wish to divide opposition', 'Risley noted in 1904 that Bengal united was a power and that Bengal divided would pull in different ways.'],
['curzon', 0, 'Curzon and the educated', 'Changes to the Calcutta Corporation in 1899 and the Universities Act of 1904 had already offended them.'],
['part', 1, 'Partition, 16 October 1905', 'The new province of Eastern Bengal and Assam had a Muslim majority and its capital at Dacca.'],
['swad', 2, 'Swadeshi and boycott', 'Foreign cloth was burned, Indian mills and shops were favoured, and rakhis were exchanged as a sign of unity.'],
['edu', 3, 'National education and industry', 'The National Council of Education was founded in 1906, and textile mills, banks and insurance companies followed.'],
['split', 3, 'The Surat split, 1907', 'Moderates and extremists separated over the extension of the boycott.'],
['league', 3, 'The Muslim League, December 1906', 'Leading Muslims met at Dacca and supported the partition.'],
['terror', 4, 'Secret societies', 'Members of Anushilan and Jugantar turned to assassination when open protest was repressed.'],
['annul', 4, 'The partition annulled, 1911', 'Bengal was reunited, while Bihar and Orissa became a province and Delhi the new capital.']], [
['size', 'part'], ['policy', 'part'], ['curzon', 'swad'], ['part', 'swad'], ['swad', 'edu'], ['swad', 'split'], ['part', 'league', 'd', 'The new province gave Muslim landlords and politicians a reason to defend it, but the wish for a separate organisation was older.'], ['swad', 'terror'], ['swad', 'annul'], ['terror', 'annul', 'd', 'The government spoke of administrative reasons. Continued unrest and the assassinations were certainly in its mind.'], ['league', 'annul', 's', 'The League was founded five years before the annulment and opposed it.'], ['split', 'terror']], {
v: [['sumit-sarkar', 'He distinguished four trends: moderates, constructive swadeshi, passive resistance and terrorism.', ['swad', 'edu', 'terror']], ['rguha', 'He examined how caste sanctions were used to enforce the boycott.', ['swad']], ['Rabindranath Tagore', 'He supported self-help in the villages and later criticised coercion in the movement.', ['swad', 'edu']]],
x: [['league', 'part', 'The League was founded more than a year after the partition.'], ['annul', 'split', 'The split at Surat took place in 1907, four years before the annulment.'], ['terror', 'curzon', 'Curzon left India in 1905, before the first assassinations.']] });
C('gandhi-rise', 'The rise of Gandhi, 1915 to 1919', 'mod', 'H9', 'h9-gan', 'How did a newcomer to Indian politics become its leader within four years?', [
['africa', 0, 'Satyagraha in South Africa', 'Between 1906 and 1914 he had organised indentured labourers, traders and women against discriminatory laws.'],
['war', 0, 'The effects of the war', 'Prices rose, taxes increased, and recruiting in Punjab became harsh.'],
['home', 0, 'The Home Rule Leagues', 'From 1916 Tilak and Annie Besant had carried politics into small towns.'],
['local', 1, 'Champaran, Ahmedabad, Kheda', 'In 1917 and 1918 he won concessions for indigo tenants, mill workers and peasants whose crop had failed.'],
['rowlatt', 1, 'The Rowlatt Act, March 1919', 'It allowed arrest and imprisonment without a regular trial, although every elected Indian member had opposed it.'],
['1919', 2, 'The first all-India satyagraha, April 1919', 'Shops were closed in many cities, and there were clashes at Delhi and in Punjab.'],
['jallian', 3, 'Jallianwala Bagh, 13 April 1919', 'Dyer’s troops fired on an enclosed crowd. The official figure is 379 dead, and other estimates are higher.'],
['martial', 3, 'Martial law and the Hunter report', 'Public humiliations in Punjab and the mild treatment of Dyer destroyed trust in British justice.'],
['khilafat', 3, 'Alliance with the Khilafat leaders', 'The Ali brothers and the ulama accepted non-violent non-cooperation.'],
['lead', 4, 'Leadership of the Congress', 'At Calcutta and Nagpur in 1920 the Congress accepted his programme and a new constitution.']], [
['africa', 'local'], ['war', 'local'], ['local', '1919'], ['rowlatt', '1919'], ['home', '1919'], ['war', 'rowlatt'], ['1919', 'jallian'], ['jallian', 'martial'], ['martial', 'lead'], ['khilafat', 'lead'], ['local', 'lead'], ['jallian', 'khilafat', 's', 'Both belong to 1919, but the Khilafat movement arose from the fate of the Ottoman empire.'], ['home', 'lead', 'd', 'Judith Brown stresses the alliance with regional leaders whom he called subcontractors. Others find the source of his strength in the masses themselves.']], {
v: [['jbrown', 'She explains his rise through intermediate leaders in regions that had been politically backward.', ['local', 'lead'], 'brown-gandhi'], ['amin', 'He shows that peasants in Gorakhpur made their own image of the Mahatma through rumours.', ['local', 'lead'], 'amin-event'], ['sumit-sarkar', 'He stresses the pressure from below and the restraint that the leadership placed on it.', ['war', '1919'], 'sarkar-mi']],
x: [['jallian', 'rowlatt', 'The act was passed in March and the shooting followed on 13 April.'], ['lead', 'africa', 'Gandhi left South Africa in 1914, six years before the Congress accepted his programme.'], ['khilafat', 'war', 'The Khilafat movement was a result of the war, since it concerned the terms imposed on Turkey.']] });
C('noncoop', 'Non-Cooperation and Khilafat', 'mod', 'H9', 'h9-gan', 'Why was the movement begun, and why was it called off?', [
['punjab', 0, 'The wrongs of Punjab', 'The massacre at Amritsar and martial law had not been answered by any adequate punishment.'],
['turkey', 0, 'The treaty with Turkey', 'The terms made public in May 1920 threatened the position of the Caliph and the control of the holy places.'],
['econ', 0, 'Post-war distress', 'High prices, unemployment and low prices for the peasants’ own products spread discontent.'],
['nagpur', 1, 'Calcutta and Nagpur, 1920', 'The Congress adopted non-violent non-cooperation and the aim of swaraj by peaceful and legitimate means.'],
['nco', 2, 'The movement, 1920 to 1922', 'Titles, schools, courts, councils and foreign cloth were given up, and the import of foreign cloth fell by almost half.'],
['peasant', 3, 'Peasants and tribal peoples', 'Awadh tenants, the Akalis, planters’ labourers in Assam and villagers in Andhra gave it aims of their own.'],
['mappila', 3, 'The Malabar rebellion, 1921', 'Mappila tenants rose against landlords and the government, and the conflict also took a communal form.'],
['chauri', 3, 'Chauri Chaura, 4 February 1922', 'A crowd that had been fired on burned the police station with its policemen.'],
['stop', 3, 'Withdrawal, 12 February 1922', 'The working committee met at Bardoli and suspended civil disobedience.'],
['swarajya', 4, 'The Swarajya Party, 1923', 'C. R. Das and Motilal Nehru wished to enter the councils in order to obstruct them.'],
['revol', 4, 'New revolutionary groups', 'Disappointed young men founded the Hindustan Republican Association in 1924.']], [
['punjab', 'nagpur'], ['turkey', 'nagpur'], ['nagpur', 'nco'], ['econ', 'nco'], ['nco', 'peasant'], ['turkey', 'mappila'], ['nco', 'mappila'], ['nco', 'chauri'], ['chauri', 'stop'], ['stop', 'swarajya'], ['stop', 'revol'], ['mappila', 'stop', 's', 'The rebellion in Malabar began in August 1921, but the movement went on until February 1922.'], ['peasant', 'stop', 'd', 'R. Palme Dutt argued that the leaders feared a revolution of the peasants. Gandhi himself gave the breach of non-violence as his reason.']], {
v: [['rpdutt', 'He held that the movement was stopped because it threatened the interests of the propertied classes.', ['peasant', 'stop']], ['bipan', 'He argues that a mass movement cannot be kept up indefinitely and that a retreat had already become necessary.', ['stop'], 'bipan-isi'], ['amin', 'He studies how the event at Chauri Chaura was remembered in the courts, by nationalists and in the village.', ['chauri'], 'amin-event']],
x: [['swarajya', 'nagpur', 'The Nagpur session was held in December 1920. The Swarajya Party was formed more than two years later.'], ['chauri', 'punjab', 'The events in Punjab belong to 1919 and were a cause of the movement.'], ['stop', 'turkey', 'The Caliphate was abolished by the Turks themselves in 1924, and its fate was not decided at Bardoli.']] });
C('civil', 'Civil Disobedience', 'mod', 'H9', 'h9-gan', 'What did the salt march begin, and what did the movement achieve?', [
['simon', 0, 'The Simon Commission, 1927', 'It had no Indian member and was met with black flags. Lajpat Rai died after a police assault in 1928.'],
['nehru', 0, 'The Nehru Report and Lahore', 'Dominion status was not granted within the year, and in December 1929 the Congress declared complete independence as its aim.'],
['slump', 0, 'The world depression', 'The price of crops fell by about half, while rents, revenue and debts remained the same.'],
['points', 1, 'Gandhi’s eleven points', 'Irwin did not accept the demands of January 1930, which ranged from lower land revenue to the end of the salt tax.'],
['dandi', 2, 'Dandi, 12 March to 6 April 1930', 'He walked about 385 kilometres and broke the salt law at the seashore.'],
['mass', 3, 'Mass participation', 'Women picketed shops, peasants refused taxes, and forest laws were broken in the Central Provinces and Maharashtra.'],
['north', 3, 'Peshawar, Sholapur, Dharasana', 'Garhwali soldiers refused to fire at Peshawar, and volunteers were beaten at the salt works.'],
['pact', 3, 'The Gandhi Irwin Pact, 5 March 1931', 'Prisoners not guilty of violence were released, and Gandhi went to London for the second conference.'],
['award', 4, 'Communal Award and Poona Pact, 1932', 'Separate electorates for the depressed classes were replaced by reserved seats in joint electorates.'],
['1935', 4, 'The Government of India Act, 1935', 'Provincial autonomy was introduced, and the Congress formed ministries in 1937.']], [
['simon', 'nehru'], ['nehru', 'points'], ['slump', 'mass'], ['points', 'dandi'], ['dandi', 'mass'], ['dandi', 'north'], ['mass', 'pact'], ['north', 'pact'], ['simon', '1935'], ['mass', '1935', 'd', 'Imperial historians describe a planned devolution of power. Nationalist historians see each reform as a concession won by a movement.'], ['pact', 'award', 's', 'The award followed the failure of the second conference. It was not a consequence of the pact.'], ['award', '1935']], {
v: [['jbrown', 'She stresses his skill in choosing a symbol that united very different groups.', ['points', 'dandi'], 'brown-gandhi'], ['sumit-sarkar', 'He argues that business groups pressed for compromise in 1931, while peasants wanted to go on.', ['mass', 'pact'], 'sarkar-mi'], ['bipan', 'He interprets the pact as a stage in a strategy of struggle and truce.', ['pact'], 'bipan-isi']],
x: [['pact', 'dandi', 'The march took place a year before the pact.'], ['1935', 'slump', 'The depression began in 1929 and had its causes in the world economy.'], ['award', 'simon', 'The commission was appointed five years before the award.']] });
C('quit', 'Quit India and the last years of the Raj', 'mod', 'H9', 'h9-left', 'Why did the British leave in 1947?', [
['war', 0, 'War without consent, 1939', 'The Viceroy declared India to be at war without asking its representatives, and the Congress ministries resigned.'],
['japan', 0, 'The Japanese advance', 'Singapore and Rangoon fell early in 1942, and faith in British power was shaken.'],
['cripps', 1, 'Failure of the Cripps mission', 'It offered dominion status after the war and allowed provinces to stay out of the union.'],
['price', 1, 'Shortage and high prices', 'Inflation, the destruction of boats and requisitions caused distress in the eastern districts.'],
['1942', 2, 'Quit India, August 1942', 'The leaders were arrested before dawn on 9 August. Crowds attacked stations, telegraph lines and police posts.'],
['parallel', 3, 'Parallel governments', 'Ballia, Tamluk and Satara were administered by nationalists for days, months or years.'],
['ina', 3, 'The Indian National Army and its trials', 'Subhas Chandra Bose led it from 1943, and the trials at the Red Fort in 1945 united public opinion.'],
['rin', 3, 'The naval mutiny, February 1946', 'Ratings at Bombay struck work, and workers in the city supported them.'],
['britain', 3, 'An exhausted Britain', 'The war had turned India from a debtor into a creditor, and the Labour government did not want to rule by force.'],
['1947', 4, 'Transfer of power, August 1947', 'Attlee announced in February that power would be handed over by June 1948. Mountbatten brought the date forward.']], [
['war', 'cripps'], ['japan', 'cripps'], ['cripps', '1942'], ['price', '1942'], ['japan', 'price'], ['1942', 'parallel'], ['1942', '1947'], ['ina', 'rin'], ['ina', '1947'], ['rin', '1947'], ['britain', '1947'], ['japan', 'ina'], ['1942', 'ina', 's', 'The first Indian National Army had been formed in 1942 from prisoners of war and was not a result of the August rising.'], ['parallel', '1947', 'd', 'The parallel governments showed how weak the administration had become, but the rising had been suppressed by the end of 1942.']], {
v: [['Francis Hutchins', 'He described the rising as spontaneous and in many places without central direction.', ['1942', 'parallel']], ['sumit-sarkar', 'He sees the popular unrest of 1945 and 1946 as a reason why both the British and the Congress wished for a settlement.', ['ina', 'rin', '1947'], 'sarkar-mi'], ['Anita Inder Singh', 'She places the transfer of power in the context of British strategy after the war.', ['britain', '1947']]],
x: [['ina', 'war', 'The war was the condition for the army and not its result.'], ['1947', 'britain', 'British finances were exhausted by the war, before power was transferred.'], ['rin', '1942', 'The naval mutiny took place in 1946, more than three years after the August movement.']] });
C('partition', 'The partition of 1947', 'mod', 'H9', 'h9-ind', 'Was partition the result of long division or of the last decade?', [
['separate', 0, 'Separate electorates, 1909', 'Muslims voted for their own representatives, and politicians had to address a community.'],
['riot', 0, 'Communal conflict in the 1920s', 'Riots, cow protection, music before mosques and movements of conversion created distrust.'],
['1937', 1, 'The elections and ministries of 1937', 'The League won few seats, and talks on a coalition in the United Provinces failed.'],
['lahore', 1, 'The Lahore Resolution, 1940', 'The League demanded independent states in the areas where Muslims were a majority, without using the word Pakistan.'],
['war', 1, 'The League during the war', 'With the Congress in prison, the League formed ministries and presented itself as the only voice of Muslims.'],
['1946', 2, 'Elections and Cabinet Mission, 1946', 'The League won all Muslim seats at the centre and most of those in the provinces. The plan for a loose union was accepted by both sides and then broke down.'],
['daa', 3, 'Direct Action and violence', 'The killings at Calcutta in August 1946 were followed by Noakhali, Bihar and Punjab.'],
['june', 3, 'The plan of 3 June 1947', 'Congress, League and Sikh leaders accepted division, including that of Punjab and Bengal.'],
['line', 3, 'The Radcliffe Line', 'The boundary was drawn in about five weeks and published on 17 August 1947.'],
['migration', 4, 'Migration and death', 'Between twelve and fifteen million people moved. Estimates of the dead range from two hundred thousand to two million.'],
['kashmir', 4, 'The question of Kashmir', 'The invasion of October 1947, the accession and the war of 1947 to 1948 left the state divided.']], [
['separate', 'riot', 'd', 'Separate electorates gave a political form to communities. Pandey stresses that the categories themselves were shaped in the nineteenth century.'], ['separate', '1937'], ['1937', 'lahore'], ['war', '1946'], ['lahore', '1946'], ['riot', 'daa'], ['1946', 'daa'], ['daa', 'june'], ['1946', 'june'], ['june', 'line'], ['line', 'migration'], ['daa', 'migration'], ['june', 'kashmir'], ['1937', '1946', 'd', 'Ayesha Jalal argues that Jinnah used the demand as a bargaining counter for a share of power at the centre.'], ['lahore', 'war', 's', 'The resolution came in the first year of the war. The growth of the League during the war had reasons of its own.']], {
v: [['jalal', 'She holds that Jinnah wanted parity in a united India and did not want the Pakistan that he received.', ['lahore', '1946'], 'jalal-spokesman'], ['pandey', 'He studies how violence has been left out of national history and how communalism was constructed.', ['riot', 'daa'], 'pandey-comm'], ['joya-chatterji', 'She shows that Hindu elites in Bengal themselves demanded the division of the province.', ['june', 'line']], ['butalia', 'She recovers the memories of women, children and Dalits from interviews.', ['migration'], 'butalia']],
x: [['line', 'daa', 'The Direct Action Day was held a year before the boundary was drawn.'], ['migration', '1946', 'The great migrations followed the partition plan and the violence. They were not a reason for the elections.'], ['kashmir', 'lahore', 'The conflict over Kashmir began after partition.']] });
C('republic', 'The making of the republic', 'mod', 'H9', 'h9-post', 'How did a divided and poor country become a constitutional democracy?', [
['1935', 0, 'The Act of 1935 and earlier councils', 'Federal lists, the office of governor and many details of administration were taken from it.'],
['move', 0, 'Ideas of the national movement', 'The Motilal Nehru Report of 1928 and the Karachi Resolution of 1931 had demanded fundamental rights and universal suffrage.'],
['states', 0, 'More than five hundred princely states', 'With the end of paramountcy each ruler had to decide between India and Pakistan.'],
['assembly', 1, 'The Constituent Assembly', 'It was elected by the provincial legislatures in 1946 and met for the first time on 9 December.'],
['patel', 1, 'Integration of the states', 'Vallabhbhai Patel and V. P. Menon obtained the accessions. Junagadh, Hyderabad and Kashmir remained contested.'],
['1950', 2, 'The Constitution, 26 January 1950', 'It had been adopted on 26 November 1949 and made India a sovereign democratic republic.'],
['vote', 3, 'The first general election, 1951 to 1952', 'About 173 million people were entitled to vote, most of whom could not read.'],
['lang', 3, 'Linguistic states, 1956', 'After the death of Potti Sriramulu Andhra was formed in 1953, and the States Reorganisation Act followed.'],
['plan', 3, 'Planning and land reform', 'The Planning Commission was set up in 1950, and zamindari was abolished by state laws.'],
['social', 4, 'Rights and unequal society', 'Ambedkar warned that political equality would be in danger if social and economic inequality remained.']], [
['1935', '1950'], ['move', 'assembly'], ['assembly', '1950'], ['states', 'patel'], ['patel', '1950'], ['1950', 'vote'], ['1950', 'plan', 's', 'The Planning Commission was created two months after the Constitution came into force, but by a resolution of the cabinet and not under any article.'], ['patel', 'lang'], ['1950', 'social'], ['vote', 'lang', 'd', 'The Congress had accepted linguistic provinces in 1920. How far electoral politics or the agitation in Andhra forced the decision is judged differently.'], ['plan', 'social'], ['move', 'vote']], {
v: [['Granville Austin', 'He described the Constitution as a seamless web of national unity, democracy and social revolution.', ['assembly', '1950', 'social'], 'austin'], ['ramachandra-guha', 'He treats the survival of democracy as the central problem of the history of independent India.', ['vote', 'lang'], 'guha-iag'], ['Rohit De', 'He shows how ordinary citizens used the new Constitution before the courts.', ['1950', 'social']]],
x: [['vote', 'assembly', 'The Constituent Assembly was elected in 1946 by a restricted electorate. Universal suffrage came later.'], ['lang', 'states', 'The end of paramountcy belongs to 1947, nine years before the reorganisation.'], ['social', 'move', 'The demand for rights was raised by the national movement before the Constitution was written.']] });
C('acts', 'From Company rule to provincial autonomy', 'mod', 'H7', 'h7-const', 'Which acts of Parliament answered a crisis, and which only followed the one before?', [
['1773', 0, 'Regulating Act, 1773', 'A Governor-General of Bengal with four councillors and a Supreme Court at Calcutta were created after the financial crisis of the Company.'],
['1784', 0, 'Pitt’s India Act, 1784', 'A Board of Control in London supervised civil, military and revenue affairs.'],
['1813', 1, 'Charter Act, 1813', 'The monopoly of trade with India ended, while the trade in tea and with China remained with the Company.'],
['1833', 1, 'Charter Act, 1833', 'The Governor-General of Bengal became Governor-General of India, and the commercial activity of the Company ended.'],
['1853', 1, 'Charter Act, 1853', 'A separate legislative council was formed, and the civil service was opened to competition.'],
['1858', 2, 'Government of India Act, 1858', 'The Crown replaced the Company, and the Secretary of State with a council of fifteen replaced the Board and the Directors.'],
['1861', 3, 'Indian Councils Act, 1861', 'A few Indians were nominated to the councils, and the power to legislate was restored to Bombay and Madras.'],
['1909', 3, 'Morley Minto reforms, 1909', 'Elected members were admitted in larger numbers, and Muslims received separate electorates.'],
['1919', 4, 'Government of India Act, 1919', 'Under dyarchy the provinces had reserved and transferred subjects.'],
['1935', 4, 'Government of India Act, 1935', 'Dyarchy ended in the provinces, and a federation was planned that never came into being.']], [
['1773', '1784'], ['1784', '1813', 's', 'The charter came up for renewal every twenty years. The act of 1813 answered the pressure of British merchants and missionaries, not the act of 1784.'], ['1813', '1833'], ['1833', '1853', 's', 'The act of 1853 followed the expiry of the charter. Its novelty, open competition, came from reforms in Britain.'], ['1853', '1861'], ['1858', '1861'], ['1861', '1909', 's', 'The councils of 1861 and 1892 came earlier, but the reforms of 1909 responded to the Swadeshi movement and to Muslim demands.'], ['1909', '1919', 'd', 'Some historians see a planned widening of self-government. Others explain the act of 1919 by the war, the Home Rule Leagues and the agreement of Lucknow.'], ['1919', '1935'], ['1853', '1858', 's', 'The act of 1853 came first, but the transfer to the Crown was the result of the revolt of 1857.']], {
v: [['Reginald Coupland', 'He presented the acts as steps in a planned education for self-government.', ['1861', '1909', '1919', '1935']], ['bipan', 'He reads the later reforms as attempts to divide and contain the national movement.', ['1909', '1919', '1935'], 'bipan-isi'], ['Granville Austin', 'He points out how much of the machinery of 1935 was taken over in 1950.', ['1935'], 'austin']],
x: [['1935', '1919', 'The act of 1935 replaced dyarchy in the provinces. It came sixteen years after the act of 1919.'], ['1858', '1853', 'Open competition was introduced before the revolt and before the transfer to the Crown.'], ['1833', '1773', 'The Regulating Act was passed sixty years earlier.']] });
})(window.JRF);


(function (J) {
'use strict';
var C = J.chart;
C('french', 'The French Revolution', 'wor', 'W1', 'w1-fr', 'Why did a financial crisis become a revolution?', [
['estate', 0, 'A society of privileges', 'Clergy and nobility enjoyed exemptions from taxation and special rights, while the burden fell on the Third Estate.'],
['ideas', 0, 'The Enlightenment', 'Montesquieu, Voltaire, Rousseau and the Encyclopédie taught readers to judge institutions by reason and utility.'],
['war', 0, 'The cost of wars', 'The Seven Years War and the help given to the American colonies left debts whose interest consumed about half of the revenue.'],
['grain', 1, 'Bad harvests and dear bread', 'After the poor harvest of 1788 the price of bread was at its height in July 1789.'],
['nobles', 1, 'The revolt of the nobility', 'The Assembly of Notables and the parlements refused new taxes and demanded the Estates-General.'],
['1789', 2, 'The summer of 1789', 'The Third Estate declared itself the National Assembly on 17 June, and the Bastille fell on 14 July.'],
['abol', 3, 'End of feudal rights, Declaration of Rights', 'In August privileges were renounced, and men were declared free and equal in rights.'],
['church', 3, 'Civil Constitution of the Clergy, 1790', 'The clergy became paid officials and had to swear an oath, which divided the country.'],
['terror', 3, 'War, republic and Terror, 1792 to 1794', 'France went to war in April 1792. The king was executed in January 1793, and revolutionary tribunals condemned thousands.'],
['nap', 4, 'Bonaparte takes power, November 1799', 'The Directory depended on the army and was overthrown by one of its generals.'],
['legacy', 4, 'Nation, citizenship and code', 'The Civil Code of 1804 and the idea of the sovereign nation spread through Europe and beyond.']], [
['estate', '1789'], ['ideas', '1789', 'd', 'Tocqueville and many others see the writers as the teachers of the Revolution. Daniel Mornet and Roger Chartier ask whether books produced the wish for change or were read because it existed.'], ['war', 'nobles'], ['nobles', '1789'], ['grain', '1789'], ['1789', 'abol'], ['abol', 'church'], ['church', 'terror'], ['terror', 'nap'], ['abol', 'legacy'], ['nap', 'legacy'], ['grain', 'nobles', 's', 'The revolt of the nobility had begun in 1787, before the harvest of 1788.']], {
v: [['Georges Lefebvre', 'He described four revolutions in succession: of the aristocracy, the bourgeoisie, the urban masses and the peasants.', ['nobles', 'grain', '1789'], 'lefebvre'], ['Alfred Cobban', 'He denied that a capitalist bourgeoisie had made the Revolution and pointed to officials and lawyers.', ['estate', '1789']], ['François Furet', 'He interpreted the Revolution as a change of political culture in which the Terror was already contained.', ['ideas', 'terror']], ['hunt', 'She studies the symbols, language and images of the new political culture.', ['ideas', 'abol']]],
x: [['terror', 'abol', 'The rights were declared in August 1789, four years before the Terror.'], ['nap', 'church', 'Bonaparte settled the quarrel with the Church by the Concordat of 1801. He did not cause it.'], ['legacy', 'estate', 'The estates belonged to the old order that the Revolution removed.']] });
C('industrial', 'The Industrial Revolution in Britain', 'wor', 'W1', 'w1-ind', 'Why did sustained industrial growth begin in Britain?', [
['agri', 0, 'Productive agriculture', 'New rotations, enclosure and larger farms fed a growing population with a smaller share of the labour force.'],
['coal', 0, 'Coal and water transport', 'Coalfields lay near the coast and rivers, and canals reduced the cost of heavy goods.'],
['state', 0, 'Secure property and finance', 'Parliament protected property, and the Bank of England and the public debt created a market for capital.'],
['empire', 0, 'Colonies and overseas trade', 'Atlantic trade, slavery and India supplied raw cotton, sugar, markets and profits.'],
['wages', 1, 'High wages and cheap energy', 'It paid to replace labour by machines that burned coal.'],
['invent', 1, 'Inventions in textiles and steam', 'The spinning jenny, the water frame and the mule were followed by Watt’s separate condenser, patented in 1769.'],
['ir', 2, 'The factory system, c. 1760 to 1830', 'Cotton, iron and machine building grew far faster than the older branches of industry.'],
['city', 3, 'New towns and a working class', 'Manchester, Leeds and Birmingham grew without adequate housing, water or drains.'],
['protest', 3, 'Luddites, Chartists and trade unions', 'Workers defended customary rights and later demanded the vote and shorter hours.'],
['rail', 3, 'Railways', 'The Liverpool and Manchester line of 1830 opened a second phase based on iron and engineering.'],
['world', 4, 'A divided world economy', 'Other countries followed, while large parts of Asia and Africa became suppliers of raw materials.']], [
['agri', 'ir'], ['coal', 'wages'], ['wages', 'invent'], ['state', 'ir'], ['empire', 'ir', 'd', 'Eric Williams stressed the profits of slavery, and Pomeranz the relief that colonies gave to the land. Others hold that home demand and technology mattered more.'], ['invent', 'ir'], ['ir', 'city'], ['city', 'protest'], ['ir', 'rail'], ['rail', 'world'], ['ir', 'world'], ['state', 'invent', 's', 'The financial institutions are older than the inventions, but Watt and the inventors of the textile machines owed little to the public debt.']], {
v: [['Robert Allen', 'He explains the inventions by the combination of high wages with cheap coal.', ['wages', 'coal', 'invent']], ['pomeranz', 'He argues that the most advanced regions of China and Europe were comparable until about 1800, and that coal and colonies made the difference.', ['coal', 'empire'], 'pomeranz-gd'], ['thompson', 'He shows how English workers formed a class consciousness of their own.', ['city', 'protest'], 'thompson-mewc'], ['hobsbawm', 'He linked the industrial and the French Revolution in the idea of a dual revolution.', ['ir', 'world'], 'hobs-rev']],
x: [['rail', 'coal', 'Railways grew out of coal mining and increased its market. The coalfields were there before.'], ['protest', 'invent', 'The textile machines of the 1760s and 1770s are older than the Luddites of 1811.'], ['world', 'state', 'The institutions of property and credit in Britain were formed before industrialisation.']] });
C('imperial', 'The scramble for Africa and Asia', 'wor', 'W1', 'w1-imp', 'Why were large parts of the world divided within a single generation?', [
['industry', 0, 'A second industrial revolution', 'Steel, chemicals and electricity needed copper, rubber and oil, and several states now competed with Britain.'],
['depress', 0, 'Falling prices after 1873', 'Tariffs and pressure on profits made protected markets attractive.'],
['nation', 0, 'New nation states', 'Germany and Italy sought recognition as great powers, and France looked for compensation after 1871.'],
['tools', 0, 'Quinine, steamships and machine guns', 'Technical means made conquest cheaper and allowed Europeans to survive in the tropics.'],
['egypt', 1, 'Occupation of Egypt, 1882', 'Debt, a nationalist rising and the Suez Canal led to British intervention.'],
['berlin', 2, 'The Berlin Conference, 1884 to 1885', 'The powers agreed on free trade in the Congo basin and on effective occupation of coasts.'],
['part', 3, 'Partition of the continent', 'By 1914 only Ethiopia and Liberia were independent in Africa.'],
['resist', 3, 'Resistance', 'Samori Touré, the Maji Maji rising and the victory of Ethiopia at Adwa in 1896 show that conquest was contested.'],
['econ', 4, 'Colonial economies', 'Plantations, mines and taxes directed labour towards exports.'],
['rival', 4, 'Rivalry among the powers', 'Fashoda in 1898 and the Moroccan crises of 1905 and 1911 increased the tension in Europe.']], [
['industry', 'berlin'], ['depress', 'berlin'], ['nation', 'berlin'], ['tools', 'part'], ['egypt', 'berlin'], ['berlin', 'part'], ['part', 'resist'], ['part', 'econ'], ['part', 'rival'], ['industry', 'rival', 'd', 'Lenin derived war from the economic struggle of monopolies. Diplomatic historians reply that colonial disputes had mostly been settled before 1914.'], ['egypt', 'part', 's', 'The occupation of Egypt came first. Robinson and Gallagher made it the trigger of the scramble, but claims in West Africa were already being pressed.']], {
v: [['John Hobson', 'He explained imperialism by surplus capital that looked for investment abroad because wages at home were too low.', ['industry', 'depress']], ['gallagher', 'He and Ronald Robinson stressed crises on the periphery and the calculations of officials.', ['egypt', 'part']], ['hobsbawm', 'He places the scramble within the rise of a world economy with several industrial centres.', ['industry', 'depress', 'rival'], 'hobs-emp']],
x: [['rival', 'nation', 'The German and Italian states were founded before the colonial crises of 1898 to 1911.'], ['resist', 'tools', 'The new weapons were developed in Europe and America and not as an answer to African resistance.'], ['econ', 'egypt', 'The occupation of 1882 came before the colonial economies of tropical Africa.']] });
C('ww1', 'The First World War', 'wor', 'W1', 'w1-war', 'Did one power cause the war, or did the system fail?', [
['ally', 0, 'Two blocs of alliances', 'Germany, Austria-Hungary and Italy faced France, Russia and, more loosely, Britain.'],
['arms', 0, 'Arms race and war plans', 'The naval rivalry and the timetable of the Schlieffen Plan left little room for delay.'],
['nation', 0, 'Nationalism in the Balkans', 'Serbia claimed the South Slavs of Austria-Hungary, and the retreat of the Ottomans created new conflicts.'],
['empire', 0, 'Imperial rivalry', 'The Moroccan crises had strengthened the entente between Britain and France.'],
['saraj', 1, 'Sarajevo, 28 June 1914', 'Archduke Franz Ferdinand was shot by Gavrilo Princip, a Bosnian Serb.'],
['cheque', 1, 'The July crisis', 'Berlin promised Vienna its support on 5 and 6 July, and the ultimatum to Serbia was meant to be refused.'],
['war', 2, 'War, August 1914', 'Mobilisation followed mobilisation, and the German march through Belgium brought in Britain.'],
['total', 3, 'Total war', 'States directed industry, food and opinion, and women replaced men in factories.'],
['russia', 3, 'Revolution in Russia, 1917', 'The strain of war brought down the Tsar in March and the Provisional Government in November.'],
['india', 3, 'India and the war', 'More than a million Indians served overseas, and the declaration of August 1917 promised responsible government by stages.'],
['peace', 4, 'The peace of 1919', 'Germany had to accept responsibility for the losses, pay reparations and give up its colonies.'],
['states', 4, 'New states in Europe', 'Four empires disappeared, and nearly every new state contained national minorities.']], [
['ally', 'war'], ['arms', 'war'], ['nation', 'saraj'], ['saraj', 'cheque'], ['cheque', 'war'], ['empire', 'ally'], ['war', 'total'], ['total', 'russia'], ['war', 'india'], ['war', 'peace'], ['peace', 'states'], ['empire', 'war', 'd', 'Colonial rivalry shaped the alliances, but the crisis of July 1914 arose in the Balkans.'], ['russia', 'peace', 's', 'Russia had left the war at Brest-Litovsk in March 1918 and took no part in the settlement at Paris.']], {
v: [['Fritz Fischer', 'He held that the German leadership accepted a general war in order to reach the position of a world power.', ['cheque', 'arms']], ['Christopher Clark', 'He describes the statesmen of all the powers as sleepwalkers who did not see the consequences of their steps.', ['ally', 'cheque', 'war']], ['A. J. P. Taylor', 'He wrote that the timetables of mobilisation imposed the war on the statesmen.', ['arms', 'war']]],
x: [['peace', 'nation', 'Balkan nationalism was a cause of the war. The new states of 1919 were one of its results.'], ['total', 'arms', 'The arms race preceded the war economy.'], ['india', 'empire', 'The declaration of 1917 was made during the war, long after the rivalry of the powers had begun.']] });
C('russian', 'The Russian Revolution', 'wor', 'W1', 'w1-rus', 'Why were there two revolutions in one year?', [
['peasant', 0, 'Hunger for land', 'Emancipation in 1861 had left peasants with small holdings and redemption payments until 1907.'],
['work', 0, 'Workers in large factories', 'Industrialisation under Witte concentrated workers in Petrograd, Moscow and the Donbas.'],
['1905', 0, 'The revolution of 1905', 'After Bloody Sunday the Tsar conceded a Duma, but the electoral law was changed in 1907.'],
['war', 1, 'The war', 'Millions were killed, wounded or captured. Food and fuel did not reach the cities, and the Tsar took the command himself in 1915.'],
['feb', 2, 'March 1917', 'Women workers and soldiers in Petrograd brought down the monarchy. By the old Russian calendar it was still February.'],
['dual', 2, 'Dual power', 'A Provisional Government shared authority with the Soviet of Workers’ and Soldiers’ Deputies.'],
['april', 3, 'Peace, land and bread', 'Lenin’s April Theses demanded an end of the war and all power to the soviets.'],
['kornilov', 3, 'The Kornilov affair', 'The attempt of a general to seize power in September allowed the Bolsheviks to appear as defenders of the revolution.'],
['oct', 3, 'November 1917', 'The Military Revolutionary Committee occupied the capital on 7 November, which was 25 October by the old calendar.'],
['civil', 4, 'Civil war and War Communism', 'Requisitions and a one-party state were established between 1918 and 1921.'],
['nep', 4, 'The New Economic Policy, 1921', 'A tax in kind and private trade were allowed in order to restore production.']], [
['peasant', '1905'], ['work', '1905'], ['1905', 'feb'], ['war', 'feb'], ['work', 'feb'], ['feb', 'dual'], ['dual', 'april'], ['war', 'april'], ['april', 'oct'], ['kornilov', 'oct'], ['peasant', 'oct'], ['oct', 'civil'], ['civil', 'nep'], ['feb', 'oct', 'd', 'Soviet historians treated the second revolution as the necessary result of the first. Others describe it as a seizure of power by a determined minority.'], ['1905', 'war', 's', 'The revolution of 1905 followed the defeat by Japan. The war of 1914 had causes of its own.']], {
v: [['Sheila Fitzpatrick', 'She treats the Revolution as a process that lasted from 1917 to the end of the great purges.', ['oct', 'civil', 'nep'], 'fitzpatrick'], ['Richard Pipes', 'He described the event of October as a coup and not as a popular revolution.', ['oct', 'april']], ['Theda Skocpol', 'She compares it with France and China and stresses the collapse of the state under the pressure of war.', ['war', 'feb', 'peasant'], 'skocpol'], ['Alexander Rabinowitch', 'He shows that the Bolsheviks in Petrograd were an open party with wide support among workers.', ['april', 'oct']]],
x: [['civil', 'kornilov', 'The affair took place in September 1917, before the Bolsheviks had taken power.'], ['nep', 'war', 'The New Economic Policy came three years after Russia had left the war.'], ['april', 'feb', 'Lenin returned to Petrograd in April, after the fall of the monarchy.']] });
C('ww2', 'From Versailles to the Second World War', 'wor', 'W1', 'w1-war', 'Was the second war a continuation of the first?', [
['versailles', 0, 'Resentment of the peace treaties', 'Germany wished to revise its frontiers, and Italy and Japan felt cheated of their rewards.'],
['league', 0, 'A weak League of Nations', 'The United States stayed out, and decisions needed unanimity.'],
['slump', 0, 'The depression', 'Unemployment in Germany rose to about six million, and governments turned to tariffs and autarky.'],
['hitler', 1, 'Hitler in power, January 1933', 'He was appointed Chancellor, destroyed the constitution within months and began to rearm.'],
['manch', 1, 'Manchuria and Abyssinia', 'Japan in 1931 and Italy in 1935 broke the covenant of the League without effective punishment.'],
['appease', 1, 'Appeasement', 'Britain and France accepted the return of troops to the Rhineland, the annexation of Austria and the division of Czechoslovakia at Munich.'],
['pact', 1, 'The pact of 23 August 1939', 'Germany and the Soviet Union agreed not to attack each other and secretly divided eastern Europe.'],
['war', 2, 'War, 1 September 1939', 'Germany invaded Poland. The war became worldwide after the attacks on the Soviet Union and on Pearl Harbor in 1941.'],
['holo', 3, 'The Holocaust', 'About six million Jews were murdered, together with Roma, prisoners of war, disabled people and others.'],
['bomb', 3, 'Hiroshima and Nagasaki', 'Atomic bombs were dropped on 6 and 9 August 1945, and Japan surrendered.'],
['un', 4, 'United Nations and human rights', 'The Charter was signed in June 1945 and the Universal Declaration adopted in 1948.'],
['cold', 4, 'Two superpowers', 'Europe was divided, and the European empires in Asia began to dissolve.']], [
['versailles', 'hitler'], ['slump', 'hitler'], ['league', 'manch'], ['manch', 'appease'], ['hitler', 'appease'], ['appease', 'war', 'd', 'Critics hold that concessions encouraged Hitler. Defenders of Chamberlain reply that Britain was not ready for war in 1938.'], ['pact', 'war'], ['hitler', 'pact'], ['war', 'holo'], ['war', 'bomb'], ['war', 'un'], ['war', 'cold'], ['hitler', 'holo'], ['slump', 'manch', 's', 'The Japanese army acted in September 1931, during the depression, but its plans for Manchuria were older.']], {
v: [['A. J. P. Taylor', 'He argued that Hitler was an opportunist in foreign policy and that the war of 1939 was not planned.', ['appease', 'war']], ['Hugh Trevor-Roper', 'He insisted that Hitler followed a programme of conquest that he had set out in the 1920s.', ['hitler', 'war']], ['Ian Kershaw', 'He explains the growing radicalism by officials who worked towards the Führer.', ['hitler', 'holo']], ['hobsbawm', 'He treated the years from 1914 to 1945 as a single era of war and catastrophe.', ['versailles', 'slump', 'war'], 'hobs-ext']],
x: [['un', 'league', 'The League was founded in 1920. The United Nations replaced it after its failure.'], ['cold', 'pact', 'The pact of 1939 was concluded before the war, and the Cold War followed it.'], ['holo', 'versailles', 'The treaty of 1919 was signed long before the National Socialists came to power.']] });
C('coldwar', 'The Cold War', 'wor', 'W1', 'w1-cold', 'Who began the Cold War, and why did it end?', [
['yalta', 0, 'Yalta and Potsdam, 1945', 'The allies agreed on zones in Germany, but not on the meaning of free elections in Poland.'],
['ideol', 0, 'Two social systems', 'Each side believed that its own order was valid for the whole world and that the other threatened it.'],
['bomb', 0, 'The atomic bomb', 'The American monopoly ended with the Soviet test of August 1949.'],
['truman', 1, 'Truman Doctrine and Marshall Plan, 1947', 'Aid to Greece and Turkey was followed by a programme for the recovery of Europe.'],
['berlin', 1, 'The Berlin blockade, 1948 to 1949', 'The western sectors were supplied by air for almost a year.'],
['blocs', 2, 'NATO and the Warsaw Pact', 'The alliances of 1949 and 1955 confirmed the division of Europe.'],
['korea', 3, 'Korea, Vietnam and other wars', 'The conflict was fought in Asia, Africa and Latin America with great losses.'],
['cuba', 3, 'The Cuban missile crisis, October 1962', 'After thirteen days the Soviet Union withdrew its missiles, and a direct line was set up between the capitals.'],
['nam', 3, 'The Non-Aligned Movement', 'Nehru, Nasser and Tito prepared the first conference, which met at Belgrade in 1961.'],
['gorb', 4, 'Gorbachev’s reforms, from 1985', 'Glasnost and perestroika loosened control in the Soviet Union and in eastern Europe.'],
['end', 4, 'The end, 1989 to 1991', 'The Berlin Wall was opened in November 1989, and the Soviet Union was dissolved in December 1991.']], [
['yalta', 'truman'], ['ideol', 'truman'], ['truman', 'berlin'], ['berlin', 'blocs'], ['bomb', 'blocs'], ['blocs', 'korea', 'd', 'The war in Korea hardened the blocs as much as it resulted from them. It also had causes within Korea.'], ['blocs', 'cuba'], ['blocs', 'nam'], ['bomb', 'cuba'], ['gorb', 'end'], ['cuba', 'gorb', 's', 'The crisis of 1962 led to a period of caution. The reforms began two decades later under the pressure of economic stagnation.'], ['ideol', 'korea']], {
v: [['William Appleman Williams', 'He explained American policy by the search for open markets.', ['truman', 'ideol']], ['John Lewis Gaddis', 'He first described a conflict of mutual misunderstandings and later gave the main responsibility to Stalin.', ['yalta', 'berlin']], ['Odd Arne Westad', 'He places the interventions in the Third World at the centre of the story.', ['korea', 'nam']]],
x: [['nam', 'yalta', 'The movement of non-aligned states was formed after the division of the world into blocs.'], ['end', 'cuba', 'The crisis took place in 1962, twenty-nine years before the Soviet Union was dissolved.'], ['gorb', 'berlin', 'The blockade belongs to 1948, the reforms to the years after 1985.']] });
C('china', 'The Chinese Revolution', 'wor', 'W1', 'w1-asia', 'How did the Communists win in 1949?', [
['opium', 0, 'Opium wars and unequal treaties', 'From 1842 China lost control over its tariffs, its ports and parts of its territory.'],
['taiping', 0, 'Rebellions of the nineteenth century', 'The Taiping war of 1850 to 1864 cost many millions of lives and shifted power to the provinces.'],
['1911', 1, 'The revolution of 1911', 'The dynasty fell, but the republic of Sun Yat-sen soon passed to generals.'],
['may4', 1, 'The Fourth of May Movement, 1919', 'Students protested against the transfer of German rights in Shandong to Japan and attacked the Confucian tradition.'],
['ccp', 1, 'The Communist Party, 1921', 'It cooperated with the Guomindang until Chiang Kai-shek turned against it in April 1927.'],
['march', 2, 'Long March and Yan’an', 'In 1934 and 1935 the remaining forces moved to the north-west, where Mao became the leader.'],
['japan', 2, 'The war against Japan, 1937 to 1945', 'The Guomindang lost its richest provinces, while the Communists built bases among the peasants.'],
['1949', 3, 'The People’s Republic, 1 October 1949', 'After three years of civil war Chiang withdrew to Taiwan.'],
['land', 4, 'Land reform and campaigns', 'Landlords lost their fields and many lost their lives. The Great Leap of 1958 ended in famine.'],
['cultural', 4, 'The Cultural Revolution, from 1966', 'Mao mobilised the young against his own party.']], [
['opium', '1911'], ['taiping', '1911'], ['1911', 'may4'], ['may4', 'ccp'], ['ccp', 'march'], ['march', '1949'], ['japan', '1949'], ['1949', 'land'], ['land', 'cultural', 'd', 'Mao’s loss of authority after the famine is often seen as a reason for the later campaign. Others stress his fear that the revolution would lose its spirit.'], ['opium', 'taiping'], ['march', 'japan', 's', 'The Long March ended in 1935, two years before the Japanese attack.']], {
v: [['Chalmers Johnson', 'He argued that peasant nationalism, aroused by the Japanese invasion, brought the Communists to power.', ['japan', '1949']], ['Mark Selden', 'He gave more weight to the social reforms of Yan’an.', ['march', '1949']], ['Theda Skocpol', 'She compares China with France and Russia as a social revolution that followed the collapse of an old regime.', ['1911', '1949'], 'skocpol'], ['Jonathan Spence', 'He sets the revolution within three centuries of Chinese history.', ['opium', 'taiping', '1911'], 'spence']],
x: [['land', '1911', 'The land reform of the Communists followed 1949, almost forty years after the fall of the dynasty.'], ['cultural', 'may4', 'Both attacked tradition, but the movement of 1919 came first.'], ['1949', 'japan', 'Japan had surrendered in 1945, four years before the People’s Republic.']] });
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T, FL = ['anc', 'med', 'mod', 'wor'];
var STG = ['Older conditions', 'Nearer causes', 'The event', 'First results', 'Later results'];
function rnd(l) { return l[Math.floor(Math.random() * l.length)]; }
function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
function q(t) { return '“' + t + '”'; }
function charts(f) { return J.CHART_IDS.map(function (i) { return J.CHARTS[i]; }).filter(function (c) { return !f || c.f === f; }); }
function say(c, l) { var a = q(c.n[l.a].t), b = q(c.n[l.b].t); return (l.k === 'c' ? a + ' contributed to ' + b + '.' : l.k === 'd' ? 'Whether ' + a + ' contributed to ' + b + ' is disputed.' : a + ' came before ' + b + ' without causing it.') + (l.n ? ' ' + l.n : ''); }
function who(v) { var H = J.histoByName(v[0]); return H ? H.n : v[0]; }
J.CHART_HEADS = STG; J.chartSay = say;
J.chartBoard = function (c, o) { o = o || {}; o.heads = STG; return U.board(c, o); };
function legend(c) { var ks = ['c', 'd', 's'].filter(function (k) { return c.l.some(function (l) { return l.k === k; }); }), N = { c: 'contributed to the next step', d: 'a disputed connection', s: 'came earlier without causing it' }; return h('ul', { class: 'fc-leg' }, ks.map(function (k) { return h('li', null, h('i', { class: 'lk-' + k, 'aria-hidden': 'true' }), N[k]); })); }
function asList(c) { return U.fold('The connections in words', h('ul', { class: 'flatlist' }, c.l.map(function (l) { return h('li', null, say(c, l)); }))); }
function panel(c, k, go) {
var n = c.n[k], inn = c.l.filter(function (l) { return l.b === k; }), out = c.l.filter(function (l) { return l.a === k; }), vs = c.v.filter(function (v) { return (v[2] || []).indexOf(k) >= 0; });
function row(l, other) { return h('li', null, h('button', { type: 'button', class: 'linkish', onclick: function () { go(other); } }, c.n[other].t), l.k === 'd' ? h('span', { class: 'small muted' }, ' (disputed)') : l.k === 's' ? h('span', { class: 'small muted' }, ' (only a sequence in time)') : null, l.n ? h('span', { class: 'small sub' }, l.n) : null); }
return h('section', { class: 'fc-panel', tabindex: '-1', 'aria-live': 'polite' }, h('div', { class: 'row between' }, h('span', { class: 'small muted' }, STG[n.g]), MEM.state('nd:' + c.id + '.' + k) === 'fresh' ? null : MEM.pill('nd:' + c.id + '.' + k)), h('h3', null, n.t), h('p', null, n.d),
h('div', { class: 'evp-cc' }, inn.length ? h('div', null, h('h4', null, 'What came before it'), h('ul', { class: 'flatlist' }, inn.map(function (l) { return row(l, l.a); }))) : null, out.length ? h('div', null, h('h4', null, 'What followed'), h('ul', { class: 'flatlist' }, out.map(function (l) { return row(l, l.b); }))) : null),
vs.length ? h('div', null, h('h4', null, 'Historians who stress this step'), vs.map(function (v) { return h('p', { class: 'view' }, U.viewLine(v)); })) : null);
}
function readings(c, B) {
if (!c.v.length) return null; var out = h('div', { class: 'stack', 'aria-live': 'polite' }), bar = h('div', { class: 'togglechips' });
function pick(i) { [].forEach.call(bar.children, function (b, j) { b.setAttribute('aria-pressed', String(j === i + 1)); }); out.innerHTML = ''; var v = c.v[i]; B.mark(null); B.stress(v ? v[2] : null); if (v) { var r = v[3] && U.sourceOf(v[3]); out.appendChild(h('p', { class: 'view' }, U.viewLine(v), r ? h('span', { class: 'small muted' }, ' ', h('a', { href: '#source-' + r.id }, h('i', null, r.title))) : null)); out.appendChild(h('p', { class: 'small muted' }, 'The steps that this reading stresses are marked in the chart. Other readings give the same steps another weight.')); } }
bar.appendChild(h('button', { type: 'button', 'aria-pressed': 'true', onclick: function () { pick(-1); } }, 'All steps equally')); c.v.forEach(function (v, i) { bar.appendChild(h('button', { type: 'button', 'aria-pressed': 'false', onclick: function () { pick(i); } }, who(v))); });
return h('section', { class: 'stack' }, h('h3', null, 'Read the chart through a historian'), bar, out);
}
J.chartQuestions = function (c, kinds) {
var out = [], K = c.o, mem = function (a) { return ['nd:' + c.id + '.' + a, T.cause, /^W/.test(c.u) ? '' : c.u]; }, pool = charts(c.f), base = { field: c.f };
function linked(a, b) { return c.l.some(function (l) { return (l.a === a && l.b === b) || (l.a === b && l.b === a); }); }
function put(x) { for (var i in base) if (x[i] == null) x[i] = base[i]; out.push(x); }
c.l.filter(function (l) { return l.k === 'c'; }).forEach(function (l) {
var w1 = mix(K.filter(function (k) { return k !== l.a && !linked(l.a, k) && c.n[k].g >= c.n[l.a].g; })), w2 = mix(K.filter(function (k) { return k !== l.b && !linked(k, l.b) && c.n[k].g <= c.n[l.b].g + 1; }));
if (w1.length >= 3) put({ k: 'next', ask: 'In the chart ' + q(c.t) + ', which step did ' + q(c.n[l.a].t) + ' lead to directly?', opts: mix([{ t: c.n[l.b].t, ok: 1 }].concat(w1.slice(0, 3).map(function (k) { return { t: c.n[k].t }; }))), hint: c.n[l.a].d, why: say(c, l) + ' ' + c.n[l.b].d, mem: [mem(l.a)], link: l });
if (w2.length >= 3) put({ k: 'cause', ask: 'In the chart ' + q(c.t) + ', which of these contributed directly to ' + q(c.n[l.b].t) + '?', opts: mix([{ t: c.n[l.a].t, ok: 1 }].concat(w2.slice(0, 3).map(function (k) { return { t: c.n[k].t }; }))), hint: c.n[l.b].d, why: say(c, l) + ' ' + c.n[l.a].d, mem: [mem(l.b)], link: l });
});
c.x.forEach(function (x) { var good = mix(c.l.filter(function (l) { return l.k === 'c'; })).slice(0, 3); if (good.length === 3) put({ k: 'wrong', ask: 'Which of these causal statements is wrong?', sub: c.t, opts: mix([{ t: q(c.n[x[0]].t) + ' contributed to ' + q(c.n[x[1]].t), ok: 1 }].concat(good.map(function (l) { return { t: q(c.n[l.a].t) + ' contributed to ' + q(c.n[l.b].t) }; }))), hint: 'Ask for each pair which of the two came first.', why: x[2], mem: [mem(x[1])], bad: x }); });
c.l.forEach(function (l) { if (l.k === 'c' && Math.random() < .7) return; put({ k: 'kind', ask: 'What is the relation between ' + q(c.n[l.a].t) + ' and ' + q(c.n[l.b].t) + '?', sub: c.t, opts: [{ t: 'The first contributed to the second', ok: l.k === 'c' }, { t: 'The first came earlier, but did not cause the second', ok: l.k === 's' }, { t: 'Whether the first contributed to the second is disputed', ok: l.k === 'd' }], hint: 'To come before something is not yet to cause it. Ask by what means the first could have produced the second.', why: say(c, l), mem: [mem(l.b)], link: l }); });
K.forEach(function (k) { var o = mix(K.filter(function (z) { return z !== k; })).slice(0, 3); put({ k: 'step', ask: 'Which step is described here?', sub: c.n[k].d, opts: mix([{ t: c.n[k].t, ok: 1 }].concat(o.map(function (z) { return { t: c.n[z].t }; }))), hint: 'It belongs to the group ' + q(STG[c.n[k].g]) + '.', why: say(c, c.l.filter(function (l) { return l.a === k || l.b === k; })[0]), mem: [mem(k)] }); });
c.v.forEach(function (v) { var me = who(v), o = mix(pool.reduce(function (a, z) { return a.concat(z.v.map(who)); }, []).filter(function (n, i, l) { return n !== me && l.indexOf(n) === i && !c.v.some(function (y) { return who(y) === n; }); })).slice(0, 3); if (o.length === 3) put({ k: 'view', ask: 'Whose reading of ' + q(c.t) + ' is this?', sub: 'This author ' + v[1].replace(/^(He|She) /, ''), opts: mix([{ t: me, ok: 1 }].concat(o.map(function (n) { return { t: n }; }))), hint: 'The first letter of the family name is ' + me.split(' ').pop().charAt(0) + '.', why: me + '. It is one reading among several.', mem: [] }); });
return kinds ? out.filter(function (x) { return kinds.indexOf(x.k) >= 0; }) : out;
};
J.V.flowcharts = function (root, param) { var F = U.studio(root, 'flowcharts', param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
function list(F) {
var f = U.curField(FL); U.add(F.box, [U.fieldBar(FL, U.route), h('ul', { class: 'seqs' }, charts(f).map(function (c) { var n = c.o.filter(function (k) { return MEM.state('nd:' + c.id + '.' + k) !== 'fresh'; }).length; return h('li', { class: 'f-' + c.f }, h('a', { href: '#flowcharts-' + F.mode + '-' + c.id }, h('b', null, c.t)), h('p', { class: 'small' }, c.q), h('span', { class: 'small muted' }, U.n(c.o.length, 'step') + (n ? ', ' + n + ' of them recalled at least once' : ''))); }))]);
}
function head(c) { return [h('div', { class: 'row between' }, U.field(c.f), J.vault.button('ch', c.id)), h('h2', null, c.t), h('p', { class: 'lead' }, c.q)]; }
var tall = U.boardTall;
function place(B, k, p) { var old = B.el.parentNode && B.el.parentNode.querySelector('.fc-panel'); if (old) old.remove(); if (tall(B)) B.cells[k].closest('.fc-col').after(p); else B.el.after(p); B.redraw(); }
function explore(F) {
var c = J.CHARTS[F.arg]; if (!c) return list(F); var B = J.chartBoard(c, { pick: open }), first = c.o.filter(function (k) { return c.n[k].g === 2; })[0];
function open(k) { B.stress(null); B.mark(k); place(B, k, panel(c, k, function (o) { open(o); B.cells[o].focus({ preventScroll: !tall(B) }); })) }
var near = c.tp && J.topic(c.tp), seqs = Object.keys(J.DOSSIER || {}).filter(function (i) { return J.DOSSIER[i].ch === c.id; });
U.add(F.box, head(c).concat([legend(c), h('div', { class: 'stack' }, B.el), readings(c, B), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#flowcharts-practise-rebuild-' + c.id }, 'Rebuild it from memory'), h('a', { class: 'btn', href: '#flowcharts-memorise-' + c.id }, 'Cover parts of it'), h('a', { class: 'btn', href: '#flowcharts-examine-' + c.id }, 'Take a test on this chart')), asList(c),
seqs.length || near ? h('p', { class: 'small' }, near ? ['Topic: ', h('a', { href: '#learn-' + c.tp }, near.t), '. '] : null, seqs.length ? ['Events: ', seqs.map(function (i, n) { return [n ? '; ' : '', h('a', { href: '#event-' + i }, J.events[i].t)]; }), '.'] : null) : null, h('a', { class: 'small', href: '#flowcharts-explore' }, 'All flowcharts')]));
setTimeout(function () { if (B.el.isConnected && !tall(B)) open(first); }, 40);
}
function memorise(F) {
var c = J.CHARTS[F.arg]; if (!c) return list(F); var what = 'before', box = h('div', { class: 'stack' }); U.add(F.box, head(c).concat([box])); draw();
function draw() {
box.innerHTML = ''; var n = 0, tot = 0, stat = h('p', { class: 'small muted', role: 'status' }), hid = {}; c.o.forEach(function (k) { var g = c.n[k].g; if (what === 'all' ? g !== 2 : what === 'before' ? g < 2 : what === 'after' ? g > 2 : false) { hid[k] = 1; tot++; } });
var B = J.chartBoard(c, { cell: function (s, k) { return hid[k] ? h('button', { type: 'button', class: 'fc-n hid', onclick: function () { lift(k); } }, h('span', null, 'Say it, then uncover')) : null; }, pick: function (k) { if (!hid[k]) { B.mark(k); place(B, k, panel(c, k, function (o) { if (!hid[o]) { B.mark(o); place(B, o, panel(c, o, function () {})); } })); } } });
function lift(k) {
var nn = h('button', { type: 'button', class: 'fc-n was', onclick: function () { B.mark(k); } }, c.n[k].t); B.set(k, nn); hid[k] = 0; B.mark(k);
var p = h('section', { class: 'fc-panel' }, h('h3', null, c.n[k].t), h('p', null, c.n[k].d), h('div', { class: 'row' }, h('button', { class: 'btn good', onclick: function () { rate(2); } }, 'I had recalled it'), h('button', { class: 'btn bad', onclick: function () { rate(0); } }, 'I had not')));
function rate(r) { MEM.put('nd:' + c.id + '.' + k, r, T.cause, 10, c.u); if (r) n++; p.querySelector('.row').replaceWith(h('p', { class: 'small muted' }, MEM.next('nd:' + c.id + '.' + k))); say2(); } place(B, k, p); p.querySelector('.btn').focus({ preventScroll: !tall(B) });
}
function say2() { var l = Object.keys(hid).filter(function (k) { return hid[k]; }).length; stat.textContent = l ? U.n(l, 'step') + ' still covered, ' + n + ' recalled.' : tot ? 'Every step is uncovered. ' + n + ' of ' + tot + ' had been recalled.' : ''; }
U.add(box, [U.seg([['none', 'Read'], ['before', 'Cover the causes'], ['after', 'Cover the results'], ['all', 'Cover both']], what, function (v) { what = v; draw(); }, 'What is covered'), B.el, stat, h('div', { class: 'row' }, h('a', { class: 'btn', href: '#flowcharts-practise-rebuild-' + c.id }, 'Rebuild it from memory'), h('a', { class: 'btn ghost', href: '#flowcharts-memorise' }, 'All flowcharts'))]); say2();
}
}
var TABS = [['rebuild', 'Rebuild a chart'], ['missing', 'Missing connection'], ['wrong', 'Wrong connection'], ['kind', 'Cause or sequence']], LR = ['Three gaps', 'Half of it', 'All but the event'];
function practise(F) {
var tab = (/^(rebuild|missing|wrong|kind)/.exec(F.arg) || ['rebuild'])[0], one = J.CHARTS[F.arg.slice(tab.length + 1)], box = h('div', { class: 'stack loose' }); U.add(F.box, [U.subTabs(F, TABS, tab), one ? null : U.fieldBar(FL, run), tab === 'rebuild' ? h('div', { class: 'row' }, U.levelPick('chart', LR, run)) : null, box]); run();
function run() { var c = one || rnd(charts(U.curField(FL))); box.innerHTML = ''; if (tab === 'rebuild') rebuild(box, c, run); else ask(box, c, tab, run); }
}
function ask(box, c, tab, again) {
var Q = rnd(J.chartQuestions(c, tab === 'missing' ? ['next', 'cause'] : [tab])); if (!Q) { again(); return; }
var links = tab === 'missing' ? c.l.filter(function (l) { return l !== Q.link; }) : tab === 'wrong' ? c.l.filter(function (l) { return l.k === 'c'; }).concat([{ a: Q.bad[0], b: Q.bad[1], k: 'c' }]) : c.l.filter(function (l) { return l !== Q.link; }), B = J.chartBoard(c, { links: links });
U.add(box, [h('div', { class: 'row' }, U.field(c.f), h('span', { class: 'small muted' }, c.t)), h('p', { class: 'muted' }, tab === 'missing' ? 'One line has been taken out of the chart.' : tab === 'wrong' ? 'One line in the chart does not belong there.' : 'The line between the two steps has been taken out.'), B.el,
U.choose({ field: c.f, ask: Q.ask, sub: tab === 'wrong' ? null : Q.sub === c.t ? null : Q.sub, opts: Q.opts, hint: Q.hint, why: Q.why, done: function (ok, hp) { Q.mem.forEach(function (m) { MEM.put(m[0], ok ? hp ? 1 : 2 : 0, m[1], 20, m[2]); }); J.labResult('flow-' + tab, ok ? 1 : 0, 1, c.u, 1); if (Q.link) { var full = J.chartBoard(c, {}); B.el.replaceWith(full.el); full.mark(Q.link.b); } return ''; }, next: again, nextT: 'Next connection' }), h('p', { class: 'small' }, h('a', { href: '#flowcharts-explore-' + c.id }, 'Open the whole chart'))]);
}
function rebuild(box, c, again) {
var lv = U.levelOf('chart', 3), can = c.o.filter(function (k) { return c.n[k].g !== 2; }), n = lv === 1 ? 3 : lv === 2 ? Math.ceil(can.length / 2) : can.length, gap = mix(can).slice(0, n), extra = lv === 3 ? mix(charts(c.f).filter(function (z) { return z !== c; }).reduce(function (a, z) { return a.concat(z.o.map(function (k) { return z.n[k].t; })); }, [])).slice(0, 2) : [];
U.add(box, [h('div', { class: 'row' }, U.field(c.f), h('span', { class: 'small muted' }, extra.length ? 'Two steps in the list belong to other charts.' : 'Return each step to its place.')), h('h2', null, c.t),
U.rebuild(c, { heads: STG, gap: gap, extra: extra, about: function (k) { return c.n[k].d; }, item: 'nd:' + c.id + '.', type: T.cause, unit: c.u, lab: 'flow-rebuild', level: ['chart', 3], again: again, againT: 'Another chart', open: ['Open the whole chart', 'flowcharts-explore-' + c.id] })]);
}
function examine(F) {
var one = J.CHARTS[F.arg], box = h('div', { class: 'stack loose' }); F.box.appendChild(box);
U.add(box, [one ? null : U.fieldBar(FL, U.route), h('section', { class: 'card' }, h('h2', null, one ? 'Eight questions on ' + q(one.t) : 'Ten questions on cause and consequence'), h('p', null, 'There are no hints and no chart to look at. The explanations follow when the test has been submitted.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: start }, 'Begin'), one ? h('a', { class: 'btn', href: '#flowcharts-explore-' + one.id }, 'Return to the chart') : null))]);
function start() { var L = [], f = U.curField(FL), kinds = ['next', 'cause', 'wrong', 'kind', 'step', 'view']; if (one) { kinds.forEach(function (k) { L = L.concat(mix(J.chartQuestions(one, [k])).slice(0, k === 'cause' || k === 'step' ? 2 : 1)); }); } else mix(charts(f)).slice(0, 10).forEach(function (c, i) { var x = rnd(J.chartQuestions(c, [kinds[i % 6]])) || rnd(J.chartQuestions(c)); if (x) L.push(x); }); while (!one && L.length < 10) L.push(rnd(J.chartQuestions(rnd(charts(f))))); L = mix(L).slice(0, one ? 8 : 10); box.innerHTML = ''; U.examRun(box, L, { limit: L.length * 60, lab: 'flow-test' }); }
}
J.CARDS.nd = function (ref) { var id = 'nd:' + ref, a = id.slice(3).split('.'), c = J.CHARTS[a[0]], n = c && c.n[a[1]]; if (!n) return null; var out = c.l.filter(function (l) { return l.a === a[1] && l.k === 'c'; }), inn = c.l.filter(function (l) { return l.b === a[1] && l.k === 'c'; }), back = !inn.length || (out.length && Math.random() < .5); if (!inn.length && !out.length) return { id: id, type: T.fact, unit: c.u, field: c.f, ask: 'What should be said about this step: ' + q(n.t) + '?', sub: c.t, hints: [], say: n.d, more: h('p', { class: 'small' }, h('a', { href: '#flowcharts-explore-' + c.id }, 'Open the chart')) }; return { id: id, type: T.cause, unit: c.u, field: c.f, ask: back ? 'What did ' + q(n.t) + ' lead to?' : 'What contributed to ' + q(n.t) + '?', sub: c.t, hints: [n.d], say: h('ul', { class: 'flatlist' }, (back ? out : inn).map(function (l) { var o = c.n[back ? l.b : l.a]; return h('li', null, h('b', null, o.t), '. ', o.d); })), more: h('p', { class: 'small' }, h('a', { href: '#flowcharts-explore-' + c.id }, 'Open the chart')) }; };
function revise(F) {
var w = MEM.weak('nd:'), all = MEM.list('nd:'), box = h('div', { class: 'stack' }); if (!all.length) { F.box.appendChild(U.empty('No chart has been worked on yet', 'Rebuild a chart once. The steps that you miss will return here.', h('a', { class: 'btn primary', href: '#flowcharts-practise-rebuild' }, 'Rebuild a chart'))); return; }
U.add(F.box, [h('p', null, w.length ? U.n(w.length, 'step') + ' of your charts should be recalled again.' : 'No step is due today. Each one returns on the day on which it is likely to be forgotten.'), box]); if (!w.length) return;
U.recallRun(box, w.slice(0, 15).map(function (id) { return MEM.card(id); }), { title: 'Weak steps' });
}
})(window.JRF);
