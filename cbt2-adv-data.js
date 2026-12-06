/* cbt2-adv-data.js — ADVANCED subject questions for the CBT-II 14-day daily tests.
   Two per chapter (statement-based, chronology, match-the-pair, assertion–reason), built from facts
   in the portal's own History / Geography / Traffic notes. Indexed like CBT2BANK: [track][chapter] → [q, [correct, …wrong], explanation]. */
var CBT2ADV = window.CBT2ADV = {
 history: [
  [ // 0 Land, names, sources
   ["Consider the following statements:\n1. In the Mauryan period the coastal region including Goa was known as Aparanta.\n2. Arab geographers and Ibn Battuta called Goa 'Sindabur'.\n3. The earliest firmly dated reference to Gopakapattana is in the copper plates of Shashthadeva I.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the earliest dated reference is in the Panjim copper plates of Jayakeshi I (1059 CE)."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Goa Velha — ancient port of Chandrapura", "Sahyadri Khanda — legend of Parashurama", "Livros das Monções — Goa State Archives", "Archaeological Museum, Old Goa — convent of St Francis of Assisi"], "Goa Velha is identified with Gopakapattana. Chandrapura is Chandor, the Bhoja capital."]
  ],
  [ // 1 Prehistoric, Gaonkari
   ["Which of the following pairs is correctly matched?", ["Kumeri — shifting (slash-and-burn) cultivation", "Zonn — sluice gates of khazan lands", "Manos — share of surplus income paid to Gaonkars", "Foral of Afonso Mexia — 1561"], "Kumeri is shifting cultivation. Zonn is the Gaonkars' share, manos are the sluice gates, and the Foral of Afonso Mexia is of 1526."],
   ["Consider the following statements:\n1. The Usgalimal rock engravings are on the banks of the Kushavati.\n2. They were discovered in 1993.\n3. The Gawda, Kunbi and Velip communities were notified as Scheduled Tribes of Goa in 2003.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three are correct. Usgalimal (Sanguem) was studied by Dr P. P. Shirodkar."]
  ],
  [ // 2 Mauryas to Shilaharas
   ["Arrange in chronological order:\n1. Shilaharas of South Konkan\n2. Ashoka's monk Yona Dhammarakhita in Aparanta\n3. Pulakeshin II conquers Puri\n4. Bhojas rule from Chandrapura", ["2, 4, 3, 1", "4, 2, 3, 1", "2, 3, 4, 1", "4, 3, 2, 1"], "Mauryas (3rd century BCE) → Bhojas → Chalukya Pulakeshin II (7th century; Aihole inscription 634 CE) → Shilaharas."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Aihole inscription — Sanaphulla", "Arvalem caves — Bicholim taluka", "Rivona caves — Sanguem taluka", "Shiroda copper plates — Bhoja king Devaraja"], "The Aihole inscription was composed by Ravikirti. Sanaphulla founded the Shilaharas of South Konkan."]
  ],
  [ // 3 Kadambas
   ["Consider the following statements about the Kadambas of Goa:\n1. Their founder, Shashthadeva I, was a feudatory of the Chalukyas of Kalyani.\n2. Jayakeshi I shifted the capital from Chandrapur to Gopakapattana.\n3. Kadamba coins of Goa carry the emblem of an elephant.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the Kadamba emblem on coins is the lion."],
   ["Which of the following statements is NOT correct?", ["Jayakeshi II married Mailaladevi, daughter of Pulakeshin II", "Tambdi Surla Mahadev temple is built of black basalt", "The family deity of the Kadambas was Saptakoteshwar", "The Kadamba temple of Curdi was relocated because of the Salaulim dam"], "Mailaladevi was the daughter of the Chalukya king Vikramaditya VI, not Pulakeshin II."]
  ],
  [ // 4 Medieval
   ["Arrange in chronological order:\n1. Safa Masjid built at Ponda\n2. Madhava Mantri captures Goa for Vijayanagara\n3. Albuquerque conquers Goa\n4. Mahmud Gawan captures Goa for the Bahmanis", ["2, 4, 3, 1", "4, 2, 3, 1", "2, 4, 1, 3", "4, 2, 1, 3"], "1378 (Vijayanagara) → c. 1472 (Bahmanis) → 1510 (Portuguese) → 1560 (Safa Masjid)."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Safa Masjid, Ponda — Yusuf Adil Khan", "Ela — Bahmani port-city on the Mandovi", "Vijayanagara rule — import of horses", "Founder of the Adil Shahi dynasty — Yusuf Adil Khan"], "The Safa Masjid (1560) was built by Ibrahim Adil Shah. Yusuf Adil Khan founded the dynasty in 1489."]
  ],
  [ // 5 Portuguese conquest
   ["Arrange in chronological order:\n1. Bardez and Salcete ceded to the Portuguese\n2. Francisco de Almeida becomes the first Viceroy\n3. Headquarters of Estado da India shifted to Goa\n4. Albuquerque conquers Goa", ["2, 4, 3, 1", "4, 2, 3, 1", "2, 4, 1, 3", "4, 2, 1, 3"], "Almeida 1505 → conquest 1510 → capital shifted by Nuno da Cunha 1530 → Bardez and Salcete 1543."],
   ["Consider the following statements:\n1. Goa was conquered from the Adil Shah of Bijapur on 25 November 1510, the feast of St Catherine.\n2. The Hindu chief Timoja helped Albuquerque.\n3. The Velhas Conquistas comprised Tiswadi, Bardez and Ponda.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the Velhas Conquistas were Tiswadi, Bardez and Salcete. Ponda is part of the Novas Conquistas."]
  ],
  [ // 6 Portuguese administration
   ["Arrange in chronological order:\n1. Goa Inquisition established\n2. St Francis Xavier arrives in Goa\n3. Cuncolim revolt\n4. First printing press in Asia set up in Goa", ["2, 4, 1, 3", "4, 2, 1, 3", "2, 1, 4, 3", "2, 4, 3, 1"], "Xavier 1542 → press 1556 → Inquisition 1560 → Cuncolim revolt 1583."],
   ["Which of the following pairs is INCORRECTLY matched?", ["First religious order in Goa (1517) — Jesuits", "Kristapurana — Fr Thomas Stephens", "Colóquios dos Simples e Drogas da Índia — Garcia da Orta", "Decree banning Konkani (1684) — Count of Alvor"], "The first order to arrive (1517) was the Franciscans. The Jesuits came with Xavier in 1542."]
  ],
  [ // 7 Hinterland powers
   ["Arrange in chronological order:\n1. Pernem acquired by the Portuguese\n2. Sambhaji invades Goa\n3. Shivaji rebuilds the Saptakoteshwar temple at Narve\n4. Marquis of Alorna captures Tiracol fort", ["3, 2, 4, 1", "2, 3, 4, 1", "3, 2, 1, 4", "3, 4, 2, 1"], "1668 (Saptakoteshwar) → 1683 (Sambhaji) → 1746 (Tiracol) → 1788 (Pernem)."],
   ["Consider the following statements:\n1. The Namazgah at Bicholim was built by Prince Akbar, son of Aurangzeb.\n2. Tipu Sultan's invasion of Sonda in 1763 made the Sonda king seek Portuguese protection.\n3. The Marathas captured Vasai (Bassein) from the Portuguese under Chimaji Appa.\nWhich of the statements are correct?", ["1 and 3 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], "Statement 2 is wrong: Sonda was invaded in 1763 by Hyder Ali, not Tipu Sultan."]
  ],
  [ // 8 18th–19th century
   ["Arrange in chronological order:\n1. Margao Massacre\n2. Panjim declared capital (Nova Goa)\n3. Pinto Conspiracy\n4. First newspaper 'Gazeta de Goa'", ["3, 4, 2, 1", "4, 3, 2, 1", "3, 2, 4, 1", "3, 4, 1, 2"], "Pinto Conspiracy 1787 → Gazeta de Goa 1821 → Panjim capital 1843 → Margao Massacre 1890."],
   ["Which of the following statements is NOT correct?", ["The British occupied Goa's forts during the Napoleonic wars until 1843", "Abbé Faria, the father of hypnotism, was born in Goa", "Bernardo Peres da Silva was the first Goan-born Governor of Portuguese India", "Dipaji Rane captured the fort of Nanuz in 1852"], "The British occupation lasted from 1799 to 1813. 1843 is the year Panjim became the capital."]
  ],
  [ // 9 Socio-cultural awakening
   ["Which of the following pairs is INCORRECTLY matched?", ["First Tiatr 'Italian Bhurgo' (1892) — Ravindra Kelekar", "Father of Goan Journalism — Luís de Menezes Bragança", "Father of modern Konkani literature — Shenoi Goembab", "'Os Brâmanes' (1866) — Francisco Luís Gomes"], "Italian Bhurgo was staged by Lucasinho Ribeiro. Ravindra Kelekar was the first Konkani writer to win the Jnanpith."],
   ["Arrange in chronological order:\n1. 'O Heraldo' begins as the first Portuguese daily\n2. 'Os Brâmanes' is published\n3. First Tiatr 'Italian Bhurgo' is staged\n4. First Konkani periodical 'Udentechem Sallok' is published", ["2, 4, 3, 1", "4, 2, 3, 1", "2, 3, 4, 1", "2, 4, 1, 3"], "1866 → 1889 → 1892 → 1900."]
  ],
  [ // 10 Freedom struggle
   ["Arrange in chronological order:\n1. Liberation of Dadra\n2. Goa Congress Committee founded by T. B. Cunha\n3. Dr Lohia's meeting at Margao\n4. Salazar's Colonial Act", ["2, 4, 3, 1", "4, 2, 3, 1", "2, 3, 4, 1", "2, 4, 1, 3"], "1928 → 1930 → 18 June 1946 → 22 July 1954."],
   ["Consider the following statements:\n1. Dr T. B. Cunha, the 'Father of Goan Nationalism', wrote 'Four Hundred Years of Foreign Rule'.\n2. Dr Lohia addressed the historic meeting of 18 June 1946 at Panaji.\n3. Karnail Singh Benipal was martyred during the satyagraha at Patradevi.\nWhich of the statements are correct?", ["1 and 3 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], "Statement 2 is wrong: the 18 June 1946 meeting was at Margao."]
  ],
  [ // 11 Liberation
   ["Consider the following statements:\n1. The last Portuguese Governor-General of Goa was Manuel António Vassalo e Silva.\n2. Maj Gen K. P. Candeth became the first Military Governor after liberation.\n3. Portugal formally recognised India's sovereignty over Goa in 1974.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."],
   ["Which of the following pairs is INCORRECTLY matched?", ["12th Constitutional Amendment — Konkani in the Eighth Schedule", "Brig Sagat Singh — 50 Independent Para Brigade", "Sabarmati — Indian ship fired upon from Anjediv", "NRP Afonso de Albuquerque — Portuguese frigate disabled at Mormugao"], "The 12th Amendment (1962) made Goa, Daman and Diu a Union Territory. Konkani entered the Eighth Schedule by the 71st Amendment (1992)."]
  ],
  [ // 12 Post-liberation
   ["Arrange in chronological order:\n1. Goa becomes the 25th State\n2. Konkani included in the Eighth Schedule\n3. Goa Opinion Poll\n4. Goa Official Language Act passed", ["3, 4, 1, 2", "3, 1, 4, 2", "4, 3, 1, 2", "3, 4, 2, 1"], "Opinion Poll 16 Jan 1967 → Official Language Act 4 Feb 1987 → Statehood 30 May 1987 → 71st Amendment 1992."],
   ["Consider the following statements:\n1. Dr Jack de Sequeira is known as the 'Father of the Opinion Poll'.\n2. The symbol of the anti-merger side was 'Two Leaves'.\n3. Shashikala Kakodkar was the first Chief Minister of Goa, Daman and Diu.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the first CM was Dayanand Bandodkar. Shashikala Kakodkar was the first woman CM."]
  ],
  [ // 13 Heritage
   ["Which of the following pairs is INCORRECTLY matched?", ["Arch of the Viceroys — built by Afonso de Albuquerque", "Basilica of Bom Jesus — relics of St Francis Xavier", "Se Cathedral — dedicated to St Catherine of Alexandria", "Church of St Cajetan — modelled on St Peter's Basilica, Rome"], "The Arch of the Viceroys was built by Francisco da Gama."],
   ["How many of the following statements are correct?\n1. The Churches and Convents of Goa became a UNESCO World Heritage Site in 1986.\n2. The fire-walking jatra of Goddess Lairai takes place at Shirgao.\n3. A rare Brahma temple is at Carambolim in Sattari.\n4. The lighthouse at Fort Aguada was built in 1864.", ["All four", "Only one", "Only two", "Only three"], "All four statements are correct."]
  ],
  [ // 14 Who's Who
   ["Which of the following pairs is INCORRECTLY matched?", ["Vishwanath Lawande — first martyr of Goa's freedom struggle (1955)", "Goencho Saib — St Francis Xavier", "Mohan Ranade — Azad Gomantak Dal", "Dr Julião Menezes — Gomantak Praja Mandal"], "The Goa government regards Bala Raya Mapari (died 1955) as the first martyr. Lawande led the liberation of Silvassa."],
   ["Consider the following statements:\n1. Pratapsingh Rane was the first Chief Minister of the State of Goa.\n2. Vishwanath Lawande, born at Goa Velha, led the liberation of Silvassa.\n3. Dr T. B. Cunha was deported to the fortress of Peniche in Portugal.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."]
  ]
 ],
 geography: [
  [ // 0 Location
   ["How many of the following statements are correct?\n1. The total area of Goa is 3,702 sq km.\n2. The Terekhol river forms the boundary between Goa and Maharashtra.\n3. Sattari is the largest taluka of Goa by area.\n4. Dharbandora is the newest taluka of Goa.", ["Only three", "Only one", "Only two", "All four"], "Statement 3 is wrong: Sanguem is the largest taluka. The other three are correct."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Eastern boundary of Goa — Maharashtra", "Headquarters of South Goa — Margao", "Headquarters of Sattari — Valpoi", "Headquarters of Canacona — Chaudi"], "Goa's eastern (and southern) neighbour is Karnataka. Maharashtra lies to the north."]
  ],
  [ // 1 Geology & relief
   ["Consider the following statements:\n1. Sonsogod, Goa's highest peak, is in Sattari taluka.\n2. Trondhjemitic gneiss near Anmod Ghat is about 3,600 million years old.\n3. The middle physiographic belt of Goa is mainly made of alluvial plains.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the middle belt is made of laterite plateaus."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Sonsogod — Canacona taluka", "Surla — highest village of Goa", "Anmod Ghat — road to Belagavi", "Iron and manganese ores — Goa Group of the Dharwar Supergroup"], "Sonsogod is in Sattari taluka."]
  ],
  [ // 2 Coast
   ["Arrange these beaches from north to south:\n1. Calangute\n2. Polem\n3. Querim (Keri)\n4. Morjim", ["3, 4, 1, 2", "4, 3, 1, 2", "3, 1, 4, 2", "3, 4, 2, 1"], "Querim (northernmost, Pernem) → Morjim (Pernem) → Calangute (Bardez) → Polem (southernmost, Canacona)."],
   ["Consider the following statements:\n1. The Cumbarjua canal joins the Mandovi and the Zuari.\n2. Mormugao harbour is at the mouth of the Mandovi.\n3. The Dr Salim Ali Bird Sanctuary is on Chorao island.\nWhich of the statements are correct?", ["1 and 3 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"], "Statement 2 is wrong: Mormugao harbour is at the mouth of the Zuari."]
  ],
  [ // 3 Rivers
   ["Consider the following statements:\n1. The Mandovi has the largest river basin in Goa, and Dudhsagar falls is on it.\n2. The Sal flows from north to south, parallel to the coast.\n3. The Kushavati is a tributary of the Mandovi.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the Kushavati is a tributary of the Zuari."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Mayem Lake — Sattari taluka", "Nanda Lake — Goa's only Ramsar site", "Salaulim dam — Sanguem taluka", "Tillari project — joint project with Maharashtra"], "Mayem Lake is in Bicholim taluka."]
  ],
  [ // 4 Climate
   ["Consider the following statements:\n1. Goa has a tropical monsoon climate.\n2. Most of its rain falls from June to September from the South-West monsoon.\n3. The average annual rainfall is about 3,000 mm.\n4. Rain caused when moist winds rise over the Western Ghats is called convectional rainfall.\nWhich of the statements are correct?", ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: rain caused by winds rising over mountains is orographic rainfall."],
   ["Assertion (A): Goa receives heavy rainfall from June to September.\nReason (R): The moist South-West monsoon winds rise over the Western Ghats, cool and condense.", ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"], "The rise of moist winds over the Ghats (orographic effect) is exactly why Goa gets heavy monsoon rain."]
  ],
  [ // 5 Soils
   ["Which of the following pairs is INCORRECTLY matched?", ["Alluvial soil — red colour due to iron oxides", "Khazan — reclaimed saline tidal lands", "Kulagar — garden plantations of coconut and arecanut", "Laterite — most widespread soil of Goa"], "It is laterite soil that is red because of iron oxides. Alluvial soil is the most fertile, found in river valleys."],
   ["Consider the following statements:\n1. The most fertile soil of Goa, found in river valleys, is alluvial soil.\n2. Laterite is the most widespread soil of Goa.\n3. Khazan lands are reclaimed saline tidal lands.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."]
  ],
  [ // 6 Vegetation & wildlife
   ["Consider the following statements:\n1. Mollem (Bhagwan Mahaveer) is the only National Park of Goa.\n2. Netravali is the largest wildlife sanctuary.\n3. Bondla is the smallest wildlife sanctuary (excluding the bird sanctuary).\n4. Mhadei Wildlife Sanctuary is in Canacona taluka.\nWhich of the statements are correct?", ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: Mhadei is in Sattari. Cotigao is the sanctuary in Canacona."],
   ["Which of the following pairs is INCORRECTLY matched?", ["State bird — Great Indian Hornbill", "State animal — Gaur", "State tree — Matti", "State butterfly — Malabar Tree Nymph"], "Goa's state bird is the Flame-throated (Ruby-throated yellow) bulbul."]
  ],
  [ // 7 Minerals
   ["Consider the following statements:\n1. The Justice M. B. Shah Commission inquired into illegal mining in Goa.\n2. In February 2018 the Supreme Court quashed the renewal of 88 mining leases.\n3. The Goa Mineral Development Corporation was created in 2021.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Bauxite — ore of iron", "Iron ore — most important mineral mined in Goa", "Mormugao — main port for iron-ore export", "Bicholim — major iron-ore belt of North Goa"], "Bauxite, found on the laterite plateaus, is an ore of aluminium."]
  ],
  [ // 8 Agriculture, fisheries
   ["Which of the following pairs is INCORRECTLY matched?", ["Cashew — introduced by the Portuguese from Africa", "Harmal chilli — Pernem", "Khola chilli — Canacona", "Feni — first Goan product with a GI tag"], "The Portuguese brought cashew to Goa from Brazil."],
   ["Consider the following statements:\n1. Rice is the main food crop of Goa.\n2. The monsoon fishing ban on the west coast runs from 1 June to 31 July.\n3. ICAR's Central Coastal Agricultural Research Institute is at Old Goa (Ela).\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."]
  ],
  [ // 9 Industries, tourism
   ["Which of the following pairs is INCORRECTLY matched?", ["Largest industrial estate of Goa — Kundaim", "Goa Shipyard Limited — Vasco da Gama", "Zuari Agro Chemicals — Zuarinagar", "Sanjivani co-operative sugar factory — Dharbandora"], "Verna is the largest industrial estate of Goa."],
   ["Consider the following statements:\n1. Goa has been the permanent venue of IFFI since 2004.\n2. Verna is the largest industrial estate of Goa.\n3. Goa Shipyard Limited is located at Panaji.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: Goa Shipyard is at Vasco da Gama."]
  ],
  [ // 10 Transport
   ["Consider the following statements:\n1. Manohar International Airport at Mopa, Pernem, was inaugurated on 11 December 2022.\n2. Dabolim airport lies inside the naval air station INS Hansa.\n3. Atal Setu is a cable-stayed bridge over the Zuari.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: Atal Setu is over the Mandovi."],
   ["Which of the following pairs is INCORRECTLY matched?", ["New Zuari bridge — India's longest sea bridge", "NH 748 — Panaji to Belagavi", "Kadamba Transport Corporation — established 1980", "Madgaon — main railway junction of Goa on the Konkan Railway"], "The New Zuari cable-stayed bridge is known as India's widest cable-stayed bridge."]
  ],
  [ // 11 Population (Census 2011)
   ["How many of the following Census 2011 figures for Goa are correct?\n1. Population: 14,58,545\n2. Sex ratio: 973\n3. Population density: 394 per sq km\n4. Literacy rate: about 88.7%", ["All four", "Only one", "Only two", "Only three"], "All four figures are correct."],
   ["Consider the following statements (Census 2011):\n1. About 62% of Goa's population lived in urban areas.\n2. Vasco da Gama is the largest city of Goa.\n3. Panaji, the capital, is also the most populous city of Goa.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: the largest city is Vasco da Gama, not Panaji."]
  ],
  [ // 12 Environment & hazards
   ["Arrange in chronological order:\n1. Cyclone Tauktae damages Goa\n2. Wildlife (Protection) Act enacted\n3. Large forest fires in Mhadei and Netravali\n4. Mopa airport inaugurated", ["2, 1, 4, 3", "2, 4, 1, 3", "1, 2, 4, 3", "2, 1, 3, 4"], "1972 (Act) → May 2021 (Tauktae) → December 2022 (Mopa) → March 2023 (forest fires)."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Wildlife (Protection) Act — 1986", "Cyclone Tauktae — May 2021", "Goa Coastal Zone Management Authority — regulates construction near the coast", "Mhadei and Netravali forest fires — March 2023"], "The Wildlife (Protection) Act was enacted in 1972."]
  ],
  [ // 13 Talukas
   ["Which of the following pairs is INCORRECTLY matched?", ["Nanda Lake — Bicholim taluka", "Mopa airport — Pernem taluka", "Bondla Wildlife Sanctuary — Ponda taluka", "Chapoli dam — Canacona taluka"], "Nanda Lake, Goa's Ramsar site, is in Quepem taluka. Mayem Lake is in Bicholim."],
   ["Consider the following statements:\n1. Dudhsagar falls and Mollem National Park lie in Dharbandora taluka.\n2. The headquarters of Canacona taluka is Chaudi.\n3. Mayem Lake is in Bicholim taluka.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."]
  ]
 ],
 traffic: [
  [ // 0 Laws & authorities
   ["Which of the following pairs is INCORRECTLY matched?", ["Rules of the road — Motor Vehicles (Driving) Regulations, 2019", "VAHAN — national vehicle registration database", "SARATHI — national driving licence database", "Main motor vehicle law — Motor Vehicles Act, 1988"], "The rules of the road are in the Motor Vehicles (Driving) Regulations, 2017."],
   ["Consider the following statements:\n1. Most enhanced penalties of the MV (Amendment) Act 2019 came into force on 1 September 2019.\n2. Under Section 210B, an enforcing officer who commits a traffic offence pays twice the penalty.\n3. VAHAN is the national database of driving licences.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: VAHAN is for vehicle registration; SARATHI is for driving licences."]
  ],
  [ // 1 Driving licence
   ["How many of the following statements are correct?\n1. The minimum age for a licence for a gearless motorcycle up to 50 cc is 16 years.\n2. The minimum age to drive a transport vehicle is 20 years.\n3. A learner's licence is valid for 6 months.\n4. Section 3 of the MV Act makes a driving licence compulsory.", ["All four", "Only one", "Only two", "Only three"], "All four statements are correct."],
   ["Which of the following statements is NOT correct?", ["A medical certificate in Form 1-A is needed for licence renewal only after the age of 50", "A non-transport licence obtained at age 25 is valid till the age of 40", "A licence is cancelled on a second conviction for drunk driving", "Section 3 of the MV Act makes holding a licence compulsory"], "Form 1-A is required for renewal after the age of 40, not 50."]
  ],
  [ // 2 Registration & documents
   ["Which of the following pairs is INCORRECTLY matched?", ["Yellow number plate, black letters — private vehicle", "Section 39 — compulsory registration", "Section 146 — compulsory third-party insurance", "Green plate, white letters — private electric vehicle"], "A yellow plate with black letters means a commercial vehicle. Private vehicles have white plates."],
   ["Consider the following statements:\n1. The registration of a private vehicle is initially valid for 15 years.\n2. FASTag became mandatory for four-wheelers from 15 February 2021.\n3. The 'BH series' registration is for people who move between States.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."]
  ],
  [ // 3 Traffic signs
   ["Which of the following pairs is INCORRECTLY matched?", ["Informatory signs — red triangles", "STOP sign — octagon", "Give Way sign — inverted triangle", "Mandatory signs — blue circles"], "Informatory signs (Hospital, Petrol pump) are blue rectangles. Red-bordered triangles are cautionary signs."],
   ["Consider the following statements:\n1. Cautionary (warning) signs are triangular with a red border.\n2. A red circle with a white horizontal bar means 'No entry'.\n3. The Indian standard for road signs is laid down by the Bureau of Indian Standards.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: road signs follow the Indian Roads Congress standard IRC: 67."]
  ],
  [ // 4 Markings, signals
   ["Which of the following pairs is INCORRECTLY matched?", ["Yellow criss-cross box at a junction — parking allowed", "Flashing amber signal — proceed with caution", "Flashing red signal — stop, then proceed when safe", "Broken white centre line — you may overtake when safe"], "A yellow box junction means: do not enter unless your exit is clear."],
   ["Consider the following statements:\n1. A traffic police officer's signal must be obeyed before a traffic light.\n2. A zebra crossing is meant for pedestrians.\n3. The hand signal for slowing down is the right arm extended, palm down, moved up and down.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three statements are correct."]
  ],
  [ // 5 Rules of the road
   ["Consider the following statements:\n1. In India, overtaking is normally done from the right.\n2. At a roundabout, give way to traffic already in the roundabout.\n3. On a narrow ghat road, the vehicle going downhill has the right of way.\n4. At an uncontrolled junction of equal roads, give way to traffic from your right.\nWhich of the statements are correct?", ["1, 2 and 4 only", "1, 2 and 3 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 3 is wrong: on a narrow ghat road the vehicle going uphill has the right of way."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Failure to give way to an ambulance — ₹5,000", "Maximum speed for cars on an access-controlled expressway — 120 km/h", "Two-wheeler carrying a child below 4 as pillion — 40 km/h", "Helmet compulsory on a two-wheeler — above 4 years of age"], "Blocking an ambulance attracts a fine of ₹10,000 (Section 194E)."]
  ],
  [ // 6 Offences & penalties
   ["Which of the following pairs is INCORRECTLY matched?", ["Section 199A — overloading of goods vehicles", "Section 185 — drunk driving (limit 30 mg per 100 ml of blood)", "Section 181 — driving without a licence", "BNS Section 281 — rash driving on a public way"], "Section 199A deals with offences by juveniles (vehicle registration cancelled for 12 months)."],
   ["How many of the following statements are correct?\n1. Riding without a helmet: ₹1,000 and 3-month licence disqualification.\n2. Driving an uninsured vehicle (first offence): ₹2,000.\n3. BNS Section 106(1), causing death by negligence: imprisonment up to 5 years.\n4. Using a hand-held mobile phone while driving is treated as dangerous driving (s.184).", ["All four", "Only one", "Only two", "Only three"], "All four statements are correct."]
  ],
  [ // 7 Accidents & first aid
   ["Consider the following statements:\n1. A driver involved in an accident must report it to the police within 24 hours.\n2. Good Samaritans are protected under Section 134A.\n3. Compensation for death in a hit-and-run case is ₹50,000.\n4. The Cashless Treatment Scheme 2025 covers up to ₹1.5 lakh for 7 days.\nWhich of the statements are correct?", ["1, 2 and 4 only", "1, 2 and 3 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 3 is wrong: hit-and-run death compensation is ₹2 lakh."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Biggest cause of road-accident deaths in India — drunk driving", "Golden hour — first hour after a serious injury", "National emergency response number — 112", "Adult CPR — 30 compressions : 2 breaths"], "The single biggest cause of road-accident deaths in India is over-speeding."]
  ],
  [ // 8 Safe driving
   ["Consider the following statements:\n1. The 3-second rule gives the minimum safe following distance.\n2. Loss of tyre grip on a water film at speed is called aquaplaning.\n3. In fog you should drive on high beam.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: in fog use low beam and fog lamps. High beam reflects off the fog."],
   ["Which of the following pairs is INCORRECTLY matched?", ["Aquaplaning — overheating of brakes on long descents", "Log book — record of a government vehicle's trips and kilometres", "Red beacons on VIP vehicles — abolished from 1 May 2017", "Brake failure — pump the pedal and shift to a lower gear"], "Aquaplaning is loss of tyre grip on a water film. Overheated brakes losing power is called brake fade."]
  ],
  [ // 9 Automobile basics
   ["Which is the correct order of strokes in a four-stroke engine?", ["Suction → Compression → Power → Exhaust", "Suction → Power → Compression → Exhaust", "Compression → Suction → Power → Exhaust", "Suction → Compression → Exhaust → Power"], "Intake (suction) of charge, compression, power (expansion), then exhaust."],
   ["Consider the following statements:\n1. In a diesel engine, fuel is ignited by the heat of compression.\n2. Glow plugs are used in petrol engines.\n3. Diesel engines have a higher compression ratio than petrol engines.\n4. The differential lets the two driving wheels turn at different speeds.\nWhich of the statements are correct?", ["1, 3 and 4 only", "1, 2 and 3 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 2 is wrong: glow plugs help cold-starting in diesel engines."]
  ],
  [ // 10 Engine systems
   ["Which of the following pairs is INCORRECTLY matched?", ["Thermostat — reduces harmful exhaust gases", "Dipstick — checking engine oil level", "Alternator — charging the battery", "Bleeding — removing air from the diesel fuel line"], "The thermostat controls coolant flow to the radiator. The catalytic converter reduces harmful gases."],
   ["Consider the following statements:\n1. A radiator cap should never be opened when the engine is hot.\n2. Most cars use a 12-volt battery.\n3. A non-sealed lead-acid battery should be topped up with ordinary tap water.\nWhich of the statements are correct?", ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"], "Statement 3 is wrong: only distilled water should be added."]
  ],
  [ // 11 Chassis systems
   ["Which of the following pairs is INCORRECTLY matched?", ["Hydraulic brakes — Newton's third law", "Spongy brake pedal — air in the brake lines", "Tyre wear on both edges — under-inflation", "Engine revs rise but speed does not — slipping clutch"], "Hydraulic brakes work on Pascal's law."],
   ["In the tyre marking '195/65 R15', consider the following statements:\n1. 195 is the tyre width in millimetres.\n2. 65 is the aspect ratio (sidewall height as % of width).\n3. 15 is the rim diameter in inches.\nWhich of the statements are correct?", ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"], "All three are correct; 'R' means radial construction."]
  ],
  [ // 12 Maintenance, emissions
   ["Which of the following pairs is INCORRECTLY matched?", ["BS-VI emission norms — from 1 April 2017", "Blue exhaust smoke — burning of engine oil", "Black smoke from a diesel vehicle — choked air filter / rich mixture", "Red warning light — stop safely as soon as possible"], "BS-VI norms were implemented across India from 1 April 2020."],
   ["Consider the following statements:\n1. India moved to BS-VI directly from BS-IV.\n2. E20 petrol contains 20% ethanol.\n3. In the daily check 'POWDERY', R stands for Rubber (tyres and wiper blades).\n4. Electric vehicles need regular engine-oil changes.\nWhich of the statements are correct?", ["1, 2 and 3 only", "1 and 2 only", "2, 3 and 4 only", "1, 2, 3 and 4"], "Statement 4 is wrong: electric vehicles have no engine oil to change."]
  ]
 ]
};
