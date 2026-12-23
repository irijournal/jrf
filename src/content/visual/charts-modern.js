/* Causal charts for modern India. The form of the entries is explained in charts.js. */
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
