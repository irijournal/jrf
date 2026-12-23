/* Causal charts for world history. The form of the entries is explained in charts.js. */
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
