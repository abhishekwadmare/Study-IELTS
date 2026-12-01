import type { Unit } from '../types'
import { ROMAN, choice, gap, letters, match, tfng } from './helpers'

const TREES: [string, string][] = [
  [
    'A',
    'Big trees are incredibly important ecologically. For a start, they sustain countless other species. They provide shelter for many animals, and their trunks and branches can become gardens, hung with green ferns, orchids and bromeliads, coated with mosses and draped with vines. With their tall canopies¹ basking in the sun, they capture vast amounts of energy. This allows them to produce massive crops of fruit, flowers and foliage that sustain much of the animal life in the forest.',
  ],
  [
    'B',
    'Only a small number of tree species have the genetic capacity to grow really big. The mightiest are native to North America, but big trees grow all over the globe, from the tropics to the boreal forests of the high latitudes. To achieve giant stature, a tree needs three things: the right place to establish its seedling, good growing conditions and lots of time with low adult mortality². Disrupt any of these, and you can lose your biggest trees.',
  ],
  [
    'C',
    'In some parts of the world, populations of big trees are dwindling because their seedlings cannot survive or grow. In southern India, for instance, an aggressive non-native shrub, Lantana camara, is invading the floor of many forests. Lantana grows so thickly that young trees often fail to take root. With no young trees to replace them, it is only a matter of time before most of the big trees disappear. Across much of northern Australia, gamba grass from Africa is overrunning native savannah woodlands. The grass grows up to four metres tall and burns fiercely, creating super-hot fires that cause catastrophic tree mortality.',
  ],
  [
    'D',
    'Without the right growing conditions trees cannot get really big, and there is some evidence to suggest tree growth could slow in a warmer world, particularly in environments that are already warm. Having worked for decades at La Selva Biological Station in Puerto Viejo de Sarapiqui, Costa Rica, David and Deborah Clark and colleagues have shown that tree growth there declines markedly in warmer years. “During the day, their photosynthesis³ shuts down when it gets too warm, and at night they consume more energy because their metabolic rate increases, much as a reptile’s would when it gets warmer,” explains David Clark. With less energy produced in warmer years and more being consumed just to survive, there is even less energy available for growth.',
  ],
  [
    'E',
    'The Clarks’ hypothesis, if correct, means tropical forests would shrink over time. The largest, oldest trees would progressively die off and tend not to be replaced. According to the Clarks, this might trigger a destabilisation of the climate; as older trees die, forests would release some of their stored carbon into the atmosphere, prompting a vicious cycle of further warming, forest shrinkage and carbon emissions.',
  ],
  [
    'F',
    'Big trees face threats from elsewhere. The most serious is increasing mortality, especially of mature trees. Across much of the planet, forests of slow-growing ancient trees have been cleared for human use. In western North America, most have been replaced by monocultures of fast-growing conifers. Siberia’s forests are being logged at an incredible rate. Logging in tropical forests is selective but the timber cutters usually prioritise the biggest and oldest trees. In the Amazon, my colleagues and I found the mortality rate for the biggest trees had tripled in small patches of rainforest surrounded by pasture land. This happens for two reasons. First, as they grow taller, big trees become thicker and less flexible: when winds blow across the surrounding cleared land, there is nothing to stop their acceleration. When they hit the trees, the impact can snap them in half. Second, rainforest fragments dry out when surrounded by dry, hot pastures and the resulting drought can have devastating consequences: one four-year study has shown that death rates will double for smaller trees but will increase 4.5 times for bigger trees.',
  ],
  [
    'G',
    'Particular enemies to large trees are insects and disease. Across vast areas of western North America, increasingly mild winters are causing massive outbreaks of bark beetle. These tiny creatures can kill entire forests as they tunnel their way through the inside of trees. In both North America and Europe, fungus-causing diseases such as Dutch elm disease have killed off millions of stately trees that once gave beauty to forests and cities. As a result of human activity, such enemies reach even the remotest corners of the world, threatening to make the ancient giants a thing of the past.',
  ],
]

const TREES_GLOSSARY =
  '**Glossary** · ¹ *canopy*: leaves and branches that form a cover high above the ground · ² *mortality*: the number of deaths within a particular group · ³ *photosynthesis*: a process plants use to turn the sun’s light energy into chemical energy they can use as food'

const HEADINGS = [
  'How deforestation harms isolated trees',
  'How other plants can cause harm',
  'Which big trees support the most diverse species',
  'Impact of big tree loss on the wider environment',
  'Measures to prevent further decline in big tree populations',
  'How wildlife benefits from big trees',
  'Risk from pests and infection',
  'Ways in which industry uses big tree products',
  'How higher temperatures slow the rate of tree growth',
  'Factors that enable trees to grow to significant heights',
]

const WHALES = [
  'When the last stranded whale of a group eventually dies, the story does not end there. A team of researchers begins to investigate, collecting skin samples for instance, recording anything that could help them answer the crucial question: why? Theories abound, some more convincing than others. In recent years, navy sonar has been accused of causing certain whales to strand. It is known that noise pollution from offshore industry, shipping and sonar can impair underwater communication, but can it really drive whales onto our beaches?',
  'In 1998, researchers at the Pelagos Cetacean Research Institute, a Greek non-profit scientific group, linked whale strandings with low-frequency sonar tests being carried out by the North Atlantic Treaty Organisation (NATO). They recorded the stranding of 12 Cuvier’s beaked whales over 38.2 kilometres of coastline. NATO later admitted it had been testing new sonar technology in the same area at the time as the strandings had occurred. ‘Mass’ whale strandings involve four or more animals. Typically they all wash ashore together, but in mass atypical strandings (such as the one in Greece), the whales don’t strand as a group; they are scattered over a larger area.',
  'For humans, hearing a sudden loud noise might prove frightening, but it does not induce mass fatality. For whales, on the other hand, there is a theory on how sonar can kill. The noise can surprise the animal, causing it to swim too quickly to the surface. The result is decompression sickness, a hazard human divers know all too well. If a diver ascends too quickly from a high-pressure underwater environment to a lower-pressure one, gases dissolved in blood and tissue expand and form bubbles. The bubbles block the flow of blood to vital organs, and can ultimately lead to death.',
  'Plausible as this seems, it is still a theory and based on our more comprehensive knowledge of land-based animals. For this reason, some scientists are wary. Whale expert Karen Evans is one such scientist. Another is Rosemary Gales, a leading expert on whale strandings. She says sonar technology cannot always be blamed for mass strandings. “It’s a case-by-case situation. Whales have been stranding for a very long time – pre-sonar.” And when 80% of all Australian whale strandings occur around Tasmania, Gales and her team must continue in the search for answers.',
  'When animals beach next to each other at the same time, the most common cause has nothing to do with humans at all. “They’re highly social creatures,” says Gales. “When they mass strand – it’s complete panic and chaos. If one of the group strands and sounds the alarm, others will try to swim to its aid, and become stuck themselves.”',
  'Activities such as sonar testing can hint at when a stranding may occur, but if conservationists are to reduce the number of strandings, or improve rescue operations, they need information on where strandings are likely to occur as well. With this in mind, Ralph James, physicist at the University of Western Australia in Perth, thinks he may have discovered why whales turn up only on some beaches. In 1986 he went to Augusta, Western Australia, where more than 100 false killer whales had beached. “I found out from chatting to the locals that whales had been stranding there for decades. So I asked myself, what is it about this beach?” From this question that James pondered over 20 years ago, grew the university’s Whale Stranding Analysis Project.',
  'Data has since revealed that all mass strandings around Australia occur on gently sloping sandy beaches, some with inclines of less than 0.5%. For whale species that depend on an echolocation system to navigate, this kind of beach spells disaster. Usually, as they swim, they make clicking noises, and the resulting sound waves are reflected in an echo and travel back to them. However, these just fade out on shallow beaches, so the whale doesn’t hear an echo and it crashes onto the shore.',
  'But that is not all. Physics, it appears, can help with the when as well as the where. The ocean is full of bubbles. Larger ones rise quickly to the surface and disappear, whilst smaller ones – called microbubbles – can last for days. It is these that absorb whale ‘clicks’! “Rough weather generates more bubbles than usual,” James adds. So, during and after a storm, echolocating whales are essentially swimming blind.',
  'Last year was a bad one for strandings in Australia. Can we predict if this – or any other year – will be any better? Some scientists believe we can. They have found trends which could be used to forecast ‘bad years’ for strandings in the future. In 2005, a survey by Klaus Vanselow and Klaus Ricklefs of sperm whale strandings in the North Sea even found a correlation between these and the sunspot cycle, and suggested that changes in the Earth’s magnetic field might be involved. But others are sceptical. “Their study was interesting… but the analyses they used were flawed on a number of levels,” says Evans. In the same year, she co-authored a study on Australian strandings that uncovered a completely different trend. “We analysed data from 1920 to 2002… and observed a clear periodicity in the number of whales stranded each year that coincides with a major climatic cycle.” To put it more simply, she says, in the years when strong westerly and southerly winds bring cool water rich in nutrients closer to the Australian coast, there is an increase in the number of fish. The whales follow.',
  'So what causes mass strandings? “It’s probably many different components,” says James. And he is probably right. But the point is we now know what many of those components are.',
]

const SPACE = [
  'A premier, world-class laboratory in low Earth orbit. That was how the National Aeronautics and Space Administration agency (NASA) sold the International Space Station (ISS) to the US Congress in 2001. Today no one can doubt the agency’s technological ambition. The most complex engineering project ever attempted has created an enormous set of interlinked modules that orbits the planet at more than 27,000 kilometres per hour. It might be travelling fast but, say critics, as a lab it is going nowhere. So far, it has gone through $150 billion.',
  'So where should its future priorities lie? This question was addressed at the recent 1st annual ISS research and development conference in Colorado. Among the presenters was Satoshi Iwase of Aichi Medical University in Japan who has spent several years developing an experiment that could help solve one of the key problems that humans will face in space: keeping our bodies healthy in weightlessness. One thing that physiologists have learned is that without gravity our bodies begin to lose strength, leaving astronauts with weakened bones, muscles and cardiovascular systems. To counter these effects on a long-duration mission to, say, Mars, astronauts will almost certainly need to create their own artificial gravity. This is where Iwase comes in. He leads a team designing a centrifuge for humans. In their preliminary design, an astronaut is strapped into the seat of a machine that resembles an exercise bike. Pedalling provides a workout for the astronaut’s muscles and cardiovascular system, but it also causes the seat to rotate vertically around a central axis so the rider experiences artificial gravity while exercising.',
  'The centrifuge project highlights the station’s potential as a research lab. Similar machines have flown in space aboard NASA’s shuttles, but they couldn’t be tested for long enough to prove whether they were effective. It’s been calculated that to properly assess a centrifuge’s impact on human physiology, astronauts would have to ride it for 30 minutes a day for at least two months. ‘The only way to test this is in weightlessness, and the only time we have to do that is on the space station,’ says Laurence Young, a space medicine expert at the Massachusetts Institute of Technology.',
  'There are certainly plenty of ideas for other experiments: but many projects have yet to fly. Even if the centrifuge project gets the green light, it will have to wait another five years before the station’s crew can take a spin. Lengthy delays like this are one of the key challenges for NASA, according to an April 2011 report from the US National Academy of Sciences. Its authors said they were ‘deeply concerned’ about the state of NASA’s science research, and made a number of recommendations. Besides suggesting that the agency reduces the time between approving experiments and sending them into space, it also recommended setting clearer research priorities.',
  'NASA has already begun to take action, hiring management consultants ProOrbis to develop a plan to cut through the bureaucracy. And Congress also directed NASA to hire an independent organisation, the Centre for the Advancement of Science in Space (CASIS), to help manage the station’s US lab facilities. One of CASIS’s roles is to convince public and private investors that science on the station is worth the spend because judged solely by the number of papers published, the ISS certainly seems poor value: research on the station has generated about 3,100 papers since 1998. The Hubble Space Telescope, meanwhile, has produced more than 11,300 papers in just over 20 years, yet it cost less than one-tenth of the price of the space station.',
  'Yet Mark Uhran, assistant associate administrator for the ISS, refutes the criticism that the station hasn’t done any useful research. He points to progress made on a salmonella vaccine, for example. To get the ISS research back on track, CASIS has examined more than 100 previous microgravity experiments to identify promising research themes. From this, it has opted to focus on life science and medical research, and recently called for proposals for experiments on muscle wasting, osteoporosis and the immune system. The organisation also maintains that the ISS should be used to develop products with commercial application and to test those that are either close to or already on the market. Investment from outside organisations is vital, says Uhran, and a balance between academic and commercial research will help attract this.',
  'The station needs to attract cutting-edge research, yet many scientists seem to have little idea what goes on aboard it. Jeanne DiFrancesco at ProOrbis conducted more than 200 interviews with people from organisations with potential interests in low gravity studies. Some were aware of the ISS but they didn’t know what’s going on up there, she says. “Others know there’s science, but they don’t know what kind.”',
  'According to Alan Stern, planetary scientist, the biggest public relations boost for the ISS may come from the privately funded space flight industry. Companies like SpaceX could help NASA and its partners when it comes to resupplying the ISS, as it suggests it can reduce launch costs by two-thirds. Virgin Atlantic’s SpaceShip Two or Zero2Infinity’s high-altitude balloon could also boost the space station’s fortunes. They might not come close to the ISS’s orbit, yet Stern believes they will revolutionise the way we, the public, see space. Soon everyone will be dreaming of interplanetary travel again, he predicts. More importantly, scientists are already queuing for seats on these low-gravity space-flight services so they can collect data during a few minutes of weightlessness. This demand for low-cost space flight could eventually lead to a service running on a more frequent basis, giving researchers the chance to test their ideas before submitting a proposal for experiments on the ISS. Getting flight experience should help them win a slot on the Station, says Stern.',
]

const PEOPLE = ['A Laurence Young', 'B Authors of the US National Academy of Sciences report', 'C Mark Uhran', 'D Jeanne DiFrancesco']
const WORDS = ['A safe', 'B competitive', 'C flexible', 'D real', 'E rapid', 'F regular', 'G suitable', 'H economical']
const TRACKS = ['A It is possible to get lost here.', 'B It only offers basic accommodation.', 'C It requires physical strength.']
const HISTORY = ['A website', 'B locations', 'C designs', 'D TV advertising campaigns', 'E quality', 'F values', 'G software programs']

const TASK1_SAMPLE =
  'The two pie charts compare the percentages of online sales across different retail sectors in New Zealand in the years 2003 and 2013. For three of the sectors, it is evident that over this time frame there was significant change in their proportion of online transactions.\n\nAt 36% we can see that the travel sector accounted for the majority of online sales in 2003, but this percentage had dropped to 29% by 2013. Across the same ten-year period, as an increasing number of people chose to purchase films and music online, we can see that transactions went from just 21% to 33%, making it the retail sector with the highest overall share of the online market.\n\nIn 2003, the clothing industry boasted an impressive 24% of total online sales in New Zealand. However, by 2013, the figure had fallen considerably to 16%. Interestingly, online sales of books eventually overtook sales of clothes, although books still represented only 22% of the market.'

const TASK2_SAMPLE =
  'In recent years, advances in technology have allowed governments, the police and privately owned companies to keep the public under constant surveillance. In many major cities and towns, security cameras are recording the movements of ordinary citizens. Whenever a cellphone is used, the call is logged, so the service provider knows exactly when and where the user made the call. Invisible satellites orbit the Earth, watching us whether we like it or not. Is this, however, a development we should welcome?\n\nCertainly there are benefits. In areas where there is a high crime rate, the use of security cameras may act as a deterrent to criminals: if they can see a camera, they may think twice about breaking into a building or stealing a car. If a crime is carried out, then a camera may provide useful evidence. The same is true for a cellphone; the police sometimes rely on call logs to help them trace the whereabouts of suspects or victims.\n\nOn the other hand, there are a number of concerns. In countries where human rights are ignored, the use of security cameras or listening devices may be harmful to society. People should be able to hold meetings and express their opinions without their privacy being invaded. There is also a very different issue we should consider. Nowadays, many people upload personal information and photographs onto social networking sites; they often do not realise how easy it is for other people to view this information or for the site owners to use the data or photographs for their own financial gain.\n\nIt seems inevitable that there will be more and more ways to monitor society in the future. However, it is our responsibility to evaluate new technology and decide whether it will do more harm than good. Surely our freedom is more valuable than technological progress?'

export const test5: Unit = {
  id: 'test-5',
  number: 5,
  title: 'Practice Test 5',
  summary: 'A complete Academic test: Listening, Reading, Writing and Speaking, timed like the real exam.',
  skills: ['Listening · 30 min', 'Reading · 60 min', 'Writing · 60 min', 'Speaking · 11–14 min'],
  lessons: [
    {
      id: 't5-listening',
      title: 'Listening',
      minutes: 30,
      exam: { paper: 'listening', minutes: 30 },
      blocks: [
        { type: 'heading', text: 'Section 1 · Questions 1–10' },
        { type: 'audio', track: 55, title: 'Section 1' },
        {
          type: 'quiz',
          quiz: {
            id: 't5-l1',
            title: 'Questions 1–10 · City Transport lost property enquiry',
            instructions: 'Complete the form. Write **ONE WORD AND/OR A NUMBER** for each answer. (Example: main item lost: suitcase)',
            track: 55,
            questions: [
              gap('1', 'Description of main item: black with thin {{blank}} stripes', ['white']),
              gap('2', 'Other items: a set of {{blank}} keys', ['office']),
              gap('3', 'some documents · a {{blank}} in a box', ['camera']),
              gap('4', 'a blue {{blank}}', ['umbrella']),
              gap('5', 'Date and time: 2.00–2.30 pm on {{blank}}', ['13th May', '13 May', 'thirteenth May', 'May 13', 'May 13th', 'May thirteenth']),
              gap('6', 'Basic route: caller travelled from the {{blank}} to Highbury', ['airport']),
              gap('7', 'Mode of travel: caller thinks she left the suitcase in a {{blank}}', ['taxi']),
              gap('8', 'Name: Lisa {{blank}}', ['Docherty']),
              gap('9', 'Address: 15A {{blank}} Rd, Highbury', ['River']),
              gap('10', 'Phone number: {{blank}}', ['07979605437', '07979 605437', '07979 605 437']),
            ],
          },
        },
        { type: 'heading', text: 'Section 2 · Questions 11–20' },
        { type: 'audio', track: 56, title: 'Section 2' },
        { type: 'figure', name: 't5-town' },
        {
          type: 'quiz',
          quiz: {
            id: 't5-l2',
            title: 'Questions 11–20 · A mountain town',
            instructions: 'Questions 11–15: label the map with the correct letter, **A–H**. Questions 16–20: what comment does the speaker make about each track? Choose **A, B or C**.',
            track: 56,
            optionBox: { title: 'Comments (16–20)', items: TRACKS },
            questions: [
              match('11', 'supermarket', letters(8), 'G'),
              match('12', 'climbing supplies store', letters(8), 'D'),
              match('13', 'museum', letters(8), 'A'),
              match('14', 'bike hire', letters(8), 'E'),
              match('15', 'café', letters(8), 'C'),
              match('16', 'North Point', letters(3), 'B'),
              match('17', 'Silver River', letters(3), 'A'),
              match('18', 'Valley Crossing', letters(3), 'C'),
              match('19', 'Stonebridge', letters(3), 'C'),
              match('20', 'Henderson Ridge', letters(3), 'A'),
            ],
          },
        },
        { type: 'heading', text: 'Section 3 · Questions 21–30' },
        { type: 'audio', track: 57, title: 'Section 3' },
        {
          type: 'quiz',
          quiz: {
            id: 't5-l3',
            title: 'Questions 21–30 · A case study: Furniture Rossi',
            instructions: 'Questions 21–25: choose **A, B or C**. Questions 26–30: complete the flow-chart with **A–G**.',
            track: 57,
            optionBox: { title: 'Flow-chart options (26–30)', items: HISTORY },
            questions: [
              choice('21', 'Why has James chosen to do a case study on the company Furniture Rossi?', ['It has enjoyed global success.', 'It is still in a developmental phase.', 'It is an example of a foreign company being rebranded for Australia.'], 1),
              choice('22', 'According to James, why did Luca Rossi start a furniture company?', ['Furniture-making was already a family occupation.', 'Rossi saw a need for hand-crafted furniture.', 'The work Rossi had done previously was unrewarding.'], 0),
              choice('23', 'What gave Furniture Rossi a competitive advantage over other furniture companies?', ['its staff', 'its lower prices', 'its locally sourced products'], 0),
              choice('24', 'What does the tutor recommend James does when writing the second draft of his case study?', ['provide more detailed references', 'check for written accuracy', 'add his own views'], 2),
              choice('25', 'What do the tutor and James agree was wrong with James’ last presentation?', ['It was too short.', 'It focused too much on statistics.', 'There was not enough interaction with the audience.'], 1),
              match('26', 'The product {{x}} led to a wider customer base.'.replace('{{x}}', '_____'), letters(7), 'E'),
              match('27', 'Greater customer demand meant other _____ were needed.', letters(7), 'B'),
              match('28', 'Better _____ increased overall profitability.', letters(7), 'G'),
              match('29', 'Changes to the _____ were brought on by customer complaints.', letters(7), 'A'),
              match('30', 'Furniture Rossi wants to make people more aware of its _____.', letters(7), 'F'),
            ],
          },
        },
        { type: 'heading', text: 'Section 4 · Questions 31–40' },
        { type: 'audio', track: 58, title: 'Section 4' },
        {
          type: 'quiz',
          quiz: {
            id: 't5-l4',
            title: 'Questions 31–40 · Rock art',
            instructions: 'Complete the notes and answer the questions. Write **ONE WORD ONLY** for each answer.',
            track: 58,
            questions: [
              gap('31', 'Why rock art is important: it provides evidence about evolution and {{blank}}', ['migration']),
              gap('32', 'Global similarities: humans often had large {{blank}}', ['eyes']),
              gap('33', 'Animals were common, but a {{blank}} was always drawn from the side or from above', ['lizard']),
              gap('34', 'Unlikely that contact through {{blank}} resulted in similar artistic styles', ['trade']),
              gap('35', 'Rock art was produced firstly for reasons of {{blank}}', ['survival']),
              gap('36', 'Later for social, spiritual and {{blank}} reasons', ['political']),
              gap('37', 'Which two images drawn by Aboriginal people show their contact with Europeans? (1) {{blank}}', ['ships', 'horses']),
              gap('38', '(2) {{blank}}', ['horses', 'ships'], 'Ships and horses, in either order.'),
              gap('39', 'Main human threats to Aboriginal rock art: (1) {{blank}} · vandalism', ['industry', 'tourism']),
              gap('40', '(2) {{blank}}', ['tourism', 'industry'], 'Industry and tourism, in either order.'),
            ],
          },
        },
      ],
    },
    {
      id: 't5-reading',
      title: 'Academic Reading',
      minutes: 60,
      exam: { paper: 'reading', minutes: 60, module: 'academic' },
      blocks: [
        {
          type: 'passage',
          passage: {
            id: 't5-p1',
            title: 'Reading Passage 1 · Trees in trouble',
            subtitle: 'What is causing the decline of the world’s giant forests?',
            paragraphs: [...TREES.map(([label, text]) => ({ label, text })), { text: TREES_GLOSSARY }],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't5-r1',
            title: 'Questions 1–13',
            instructions: 'Questions 1–7: choose the correct heading, **i–x**, for each paragraph. Questions 8–13: complete the sentences, **NO MORE THAN TWO WORDS** from the passage.',
            questions: [
              ...(['vi', 'x', 'ii', 'ix', 'iv', 'i', 'vii'] as const).map((h, i) => choice(String(1 + i), `Paragraph **${'ABCDEFG'[i]}**`, HEADINGS.map((t, j) => `${ROMAN[j]} ${t}`), ROMAN.indexOf(h))),
              gap('8', 'The biggest trees in the world can be found in {{blank}}.', ['North America']),
              gap('9', 'Some trees in northern Australia die because of {{blank}} made worse by gamba grass.', ['fires', 'super-hot fires', 'super hot fires']),
              gap('10', 'The Clarks believe that the release of {{blank}} from dead trees could lead to the death of more trees.', ['carbon', 'stored carbon']),
              gap('11', 'Strong {{blank}} are capable of damaging tall trees in the Amazon.', ['winds']),
              gap('12', '{{blank}} has a worse impact on tall trees than smaller ones.', ['drought']),
              gap('13', 'In western North America, a species of {{blank}} has destroyed many trees.', ['beetle', 'bark beetle']),
            ],
          },
        },
        {
          type: 'passage',
          passage: { id: 't5-p2', title: 'Reading Passage 2 · Whale Strandings', subtitle: 'Why do whales leave the ocean and become stuck on beaches?', paragraphs: WHALES.map((text) => ({ text })) },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't5-r2',
            title: 'Questions 14–26',
            instructions: 'Questions 14–21: **NO MORE THAN TWO WORDS** from the passage. Questions 22–26: TRUE, FALSE or NOT GIVEN?',
            questions: [
              gap('14', 'What do researchers often take from the bodies of whales? {{blank}}', ['skin samples', 'skin']),
              gap('15', 'What do some industries and shipping create that is harmful to whales? {{blank}}', ['noise pollution', 'noise']),
              gap('16', 'In which geographical region do most whale strandings in Australia happen? {{blank}}', ['Tasmania', 'around Tasmania']),
              gap('17', 'Which kind of whale was the subject of a study in the North Sea? {{blank}}', ['sperm', 'sperm whale', 'sperm whales']),
              gap('18', 'Diagram: because {{blank}} disappear on shallow beaches, whales don’t realise the beach is near.', ['sound waves']),
              gap('19', 'Extra {{blank}} in the water attract fish and therefore whales to South Australian coasts.', ['nutrients']),
              gap('20', 'Storms create {{blank}} which absorb whales’ clicks.', ['microbubbles']),
              gap('21', 'Sonar may result in a blocked supply of {{blank}} in whale bodies.', ['blood']),
              tfng('22', 'The aim of the research by the Pelagos Institute in 1998 was to prove that navy sonar was responsible for whale strandings.', 2),
              tfng('23', 'The whales stranded in Greece were found at different points along the coast.', 0, 'In mass atypical strandings “they are scattered over a larger area”.'),
              tfng('24', 'Rosemary Gales has questioned the research techniques used by the Greek scientists.', 2),
              tfng('25', 'According to Gales, whales are likely to try to help another whale in trouble.', 0, '“…others will try to swim to its aid.”'),
              tfng('26', 'There is now agreement amongst scientists that changes in the Earth’s magnetic fields contribute to whale strandings.', 1, '“But others are sceptical.”'),
            ],
          },
        },
        {
          type: 'passage',
          passage: {
            id: 't5-p3',
            title: 'Reading Passage 3 · Science in Space',
            subtitle: 'How will NASA transform the International Space Station from a building site into a cutting-edge research laboratory?',
            paragraphs: SPACE.map((text) => ({ text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't5-r3',
            title: 'Questions 27–40',
            instructions: 'Questions 27–30 and 40: choose **A, B, C or D**. Questions 31–35: match each opinion with the correct person, **A–D**. Questions 36–39: complete the summary with words **A–H**.',
            optionBox: { title: 'People (31–35) and words (36–39)', items: [...PEOPLE, ...WORDS] },
            questions: [
              choice('27', 'What does the writer state about the ISS in the first paragraph?', ['Its manufacture has remained within the proposed budget.', 'It is a great example of technological achievement.', 'There are doubts about the speed it has attained.', 'NASA should have described its purpose more accurately.'], 1),
              choice('28', 'What are we told about Satoshi Iwase’s experimental machine?', ['It is based on conventional exercise equipment.', 'It was originally commissioned by NASA.', 'It is designed only to work in low-gravity environments.', 'It has benefits that Iwase did not anticipate.'], 0),
              choice('29', 'The writer refers to the Hubble Space Telescope in order to', ['show why investment in space technology has decreased.', 'highlight the need to promote the ISS in a positive way.', 'explain which kind of projects are more likely to receive funding.', 'justify the time required for a space project to produce results.'], 1),
              choice('30', 'In the sixth paragraph, we are told that CASIS has', ['rejected certain applications for experiments on the ISS.', 'expressed concern about testing products used for profit.', 'questioned the benefits of some of the projects currently on the ISS.', 'invited researchers to suggest certain health-based projects.'], 3),
              match('31', 'The ISS should be available for business-related ventures.', letters(4), 'C'),
              match('32', 'There is general ignorance about what kinds of projects are possible on the ISS.', letters(4), 'D'),
              match('33', 'The process of getting accepted projects onto the ISS should be speeded up.', letters(4), 'B'),
              match('34', 'Some achievements of the ISS are underrated.', letters(4), 'C'),
              match('35', 'To properly assess new space technology, there has to be an absence of gravity.', letters(4), 'A'),
              match('36', 'Sending food and equipment to the ISS would be more _____ if a commercial craft were used.', letters(8), 'H'),
              match('37', 'Commercial flights might make the whole idea of space exploration seem _____ to ordinary people.', letters(8), 'D'),
              match('38', 'As demand for space flights increases, there is a chance of them becoming more _____.', letters(8), 'F'),
              match('39', 'By working on a commercial flight first, scientists would be more _____ if an ISS position came up.', letters(8), 'G'),
              choice('40', 'The writer’s purpose in writing this article is to', ['promote the advantages of space flight in general.', 'illustrate how the ISS could become more effective.', 'criticise the ISS for its narrow-minded attitude.', 'contrast useful and worthless space projects.'], 1),
            ],
          },
        },
      ],
    },
    {
      id: 't5-writing',
      title: 'Academic Writing',
      minutes: 60,
      blocks: [
        { type: 'text', md: 'Do both tasks in **60 minutes**: about 20 minutes on Task 1 and 40 on Task 2.' },
        {
          type: 'chart',
          chart: {
            kind: 'pie',
            title: 'Online sales for retail sectors in New Zealand',
            pies: [
              {
                label: '2003',
                slices: [
                  { name: 'Travel', value: 36 },
                  { name: 'Film/music', value: 21 },
                  { name: 'Books', value: 19 },
                  { name: 'Clothes', value: 24 },
                ],
              },
              {
                label: '2013',
                slices: [
                  { name: 'Travel', value: 29 },
                  { name: 'Film/music', value: 33 },
                  { name: 'Books', value: 22 },
                  { name: 'Clothes', value: 16 },
                ],
              },
            ],
          },
        },
        {
          type: 'write',
          task: {
            id: 't5-task1',
            title: 'Writing Task 1',
            prompt:
              '**The pie charts above show the online shopping sales for retail sectors in New Zealand in 2003 and 2013.**\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: TASK1_SAMPLE,
          },
        },
        {
          type: 'write',
          task: {
            id: 't5-task2',
            title: 'Writing Task 2',
            prompt:
              '**Nowadays technology is increasingly being used to monitor what people are saying and doing (for example, through cellphone tracking and security cameras). In many cases, the people being monitored are unaware that this is happening.**\n\nDo you think the advantages of this development outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
            minWords: 250,
            minutes: 40,
            criteria: 'task2',
            model: TASK2_SAMPLE,
          },
        },
      ],
    },
    {
      id: 't5-speaking',
      title: 'Speaking',
      minutes: 15,
      blocks: [
        {
          type: 'speak',
          task: {
            id: 't5-s1',
            title: 'Part 1 · Familiar topics',
            part: 1,
            prompt:
              '**Your life.** Do you work or are you a student?\n\n*If you work:* What job do you do? What skills do you need for your job? What do you particularly like about your job?\n\n*If you study:* What subject are you studying? Why did you want to study that subject? How long have you been studying it?\n\n**Television**\n1. How often do you watch television?\n2. What kinds of television programmes are most popular in your country?\n3. Is there anything you would like to change about television in your country? *[Why? / Why not?]*',
            talkSeconds: 270,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't5-s2',
            title: 'Part 2 · Task card',
            part: 2,
            prompt: '**Describe a restaurant you enjoyed going to.**\n\nYou should say:\n- where the restaurant was\n- who you went with\n- what type of food you ate in this restaurant\n\nand explain why you thought the restaurant was good.',
            prepSeconds: 60,
            talkSeconds: 120,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't5-s3',
            title: 'Part 3 · Discussion',
            part: 3,
            prompt:
              '**Food and society**\n1. Do you think that people eat healthier food than they did in the past? *[Why? / Why not?]*\n2. How important do you think it is for families to eat meals together?\n3. What effects has modern technology had on the food we eat?\n\n**Restaurants**\n4. Why do people go to restaurants when they want to celebrate important occasions?\n5. Do you think that food prepared at home is always better than in restaurants?\n6. Which are more popular in your country: fast food restaurants or traditional restaurants? *[Why?]*',
            talkSeconds: 270,
          },
        },
      ],
    },
  ],
}
