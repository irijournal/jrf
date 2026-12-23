/* Causal charts for popular movements, nationalism and the republic. The form of the entries is explained in charts.js. */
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
