import type { Unit } from '../types'
import { choice, gap, letters, match, tfng, two, yng } from './helpers'

const SHIRASE = [
  'For a few weeks in January 1912, Antarctica was full of explorers. Norwegian Roald Amundsen had reached the South Pole on 14 December and was speeding back to the coast. On 17 January, Robert Scott and the men of the British Antarctic expedition had arrived at the pole to find they had been beaten to it. Just then, a third man arrived; Japanese explorer Nobu Shirase. However, his part in one of the greatest adventure stories of the 20th century is hardly known outside his own country, even by fellow explorers. Yet as Scott was nearing the pole and with the rest of the world still unaware of Amundsen’s triumph, Shirase and his team sailed into Antarctica’s Bay of Whales in the smallest ship ever to try its luck in these dangerous waters.',
  'Since boyhood Shirase had dreamed of becoming a polar explorer. Like Amundsen, he initially set his sights on the North Pole. But after the American Robert Peary claimed to have reached it in 1909, both men hastily altered their plans. Instead they would aim for the last big prize: the South Pole. In January 1910, Shirase put his plans before Japanese government officials, promising to raise the flag at the South Pole within three years. For many of them, the question wasn’t could he do it but why would it be worth doing? 15 years earlier the International Geographical Congress had said that as the last unknown continent the Antarctic offered the chance to add to knowledge in almost every branch of science. So, like the British, Shirase presented his expedition as a search for knowledge: he would bring back fossils, make meteorological measurements and explore unknown parts of the continent.',
  'The response from the government was cool, however, and Shirase struggled to raise funds. Fortunately, a few months later, Japan’s former prime minister Shigenobu Okuma came to Shirase’s rescue. With Okuma’s backing, Shirase got together just enough money to buy and equip a small ship. He eventually acquired a scientist, too, called Terutaro Takeda. At the end of November 1910, his ship the Kainan Maru finally left Tokyo with 27 men and 28 Siberian dogs on board. Before leaving, Shirase confidently outlined his plans to the media. He would sail to New Zealand, then reach Antarctica in February, during the southern summer, and then proceed to the pole the following spring. This was not to be, however. Bad weather delayed the expedition and they didn’t reach New Zealand until 8 February; Amundsen and Scott had already been in Antarctica for a month, preparing for winter.',
  'In New Zealand local reporters were astonished: the ship was half the size of Amundsen’s ship. True, it was reinforced with iron plate and extra wood, but the ship had only the feeblest engine to help force its way through ice. Few doubted Shirase’s courage, but most reckoned the expedition to be ill-prepared as the Japanese had only lightweight sledges for transport across the ice, made of bamboo and wood.',
  'But Shirase’s biggest challenge was time. Antarctica is only accessible by sea for a few weeks in summer and expeditions usually aimed to arrive in January or February. ‘Even with their determination and daring, our Japanese friends are running it rather fine,’ wrote local reporters. Nevertheless, on 11 February the Kainan Maru left New Zealand and sailed straight into the worst weather the captain had ever seen. Then, on 6 March, they approached the coastline of Antarctica’s Ross Sea, looking for a place to land. The ice began to close in, threatening to trap them for the winter, an experience no one was likely to survive. With a remarkable piece of seamanship, the captain steered the ship out of the ice and turned north. They would have to wait out the winter in a warmer climate.',
  'A year later than planned, Shirase and six men finally reached Antarctica. Catching up with Scott or Amundsen was out of the question and he had said he would stick to science this time. Yet Shirase still felt the pull of the pole and eventually decided he would head southward to experience the thrills and hardships of polar exploration he had always dreamed of. With provisions for 20 days, he and four men would see how far they could get.',
  'Shirase set off on 20 January 1912 with Takeda and two dog handlers, leaving two men at the edge of the ice shelf to make meteorological measurements. For a week they struggled through one blizzard after another, holing up in their tents during the worst of the weather. The temperature fell to −25°C, and frostbite claimed some of the dogs. On 26 January, Shirase estimated there were enough provisions to continue for two more days. Two days later, he announced it was time to turn back. Takeda calculated they had reached 80° 5′ south and had travelled 250 kilometres. The men hoisted the Japanese flag.',
  'On 3 February, all the men were heading home. The ship reached Tokyo in June 1912 – and Shirase was greeted like a hero despite the fact that he never reached the pole. Nor did he contribute much to science – but then nor did Amundsen, whose only interest was in being first to the pole. Yet Shirase’s expedition was heroic. They travelled beyond 80° south, one of only four teams to have gone so far south at the time. Furthermore, they did it all without the advantages of the other teams and with no previous experience.',
]

const AGRIBOTS = [
  'The next time you stand at the supermarket checkout, spare a thought for the farmers who helped fill your shopping basket as life is hard for them right now. This, in turn, inevitably means bigger grocery bills for consumers, and greater hardship for the millions in countries where food shortages are a matter of life and death. Worse, studies suggest that the world will need twice as much food by 2050. Yet while farmers must squeeze more out of the land, they must also address the necessity of reducing their impact on the soil, waterways and atmosphere. All this means rethinking how agriculture is practiced, and taking automation to a whole new level. On the new model farms of the future, precision will be key. Why dose a whole field with chemicals if you can spray only where they are needed? Each plant could get exactly the right amount of everything, no more or less, an approach that could slash chemical use and improve yields in one move. But this is easier said than done; the largest farms in Europe and the U.S. can cover thousands of acres. That’s why automation is key to precision farming. Specifically, say agricultural engineers, precision farming needs robot farmers.',
  'One day, we might see fields with ‘agribots’ (agricultural robots) that can identify individual seedlings and encourage them along with drops of fertilizer. Other machines would distinguish problem weeds from crops and eliminate them with shots from high-power lasers or a microdot of pesticide. These machines will also be able to identify and harvest all kinds of vegetables. More than a century of mechanization has already turned farming into an industrial-scale activity in much of the world, with farms that grow cereals being the most heavily automated. But a variety of other crops, including oranges and tomatoes destined to become processed foods, are also picked mechanically, albeit to a slightly lesser extent. Yet the next wave of autonomous farm machinery is already at work. You probably haven’t even noticed, for these robots are disguised as tractors. Many are self-steering, use GPS to cross a field, and can even ‘talk’ to their implements – a plough or sprayer, for example. And the implements can talk back, telling the tractor that it’s going too fast or needs to move to the left. This kind of communication is also being developed in other farm vehicles. A new system allows a combine harvester, say, to send a call over to a tractor-trailer so the driver can unload the grain as and when necessary.',
  'However, when fully autonomous systems take to the field, they’ll look nothing like tractors. With their enormous size and weight, today’s farm machines have significant downsides: they compact the soil, reducing porosity and killing beneficial life, meaning crops don’t grow so well. Simon Blackmore, who researches agricultural technology at Harper Adams University College in England believes that fleets of lightweight autonomous robots have the potential to solve this problem and that replacing brute force with precision is key. ‘A seed only needs one cubic centimeter of soil to grow. If we cultivate just that we only put tiny amounts of energy in and the plants still grow nicely.’ There is another reason why automation may be the way forward according to Eldert van Henten, a robotics researcher at Wageningen University in the Netherlands. ‘While the population is growing and needs to be fed, a rapidly shrinking number of people are willing to work in agriculture,’ he points out. Other researchers such as Linda Calvin, an economist at the U.S. Department of Agriculture, and Philip Martin at the University of California, Davis, have studied trends in mechanization to predict how US farms might fare. Calvin and Martin have observed how rising employment costs have led to the adoption of labour-saving farm technology in the past, citing the raisin industry as an example. In 2000, a bumper harvest crashed prices and, with profits squeezed, farmers looked for a solution. With labour one of their biggest costs – 42 percent of production expenses on U.S. farms, on average – they started using a mechanical harvester adapted from a machine used by wine makers. By 2007, almost half of California’s raisins were mechanically harvested and a labour force once numbering 50,000 had shrunk to 30,000.',
  'As well as having an impact on the job market, the widespread adoption of agribots might bring changes at the supermarket. Lewis Holloway, who studies agriculture at the University of Hull, UK, says that robotic milking is likely to influence the genetics of dairy herds as farmers opt for ‘robot-friendly’ cows, with udder shape, and even attitudes, suited to automated milking. Similarly, he says, it’s conceivable that agribots could influence what fruit or vegetable varieties get to the shops, since farmers may prefer to grow those with, say, leaf shapes that are easier for their robots to discriminate from weeds. Almost inevitably, these machines will eventually alter the landscape, too. The real tipping point for robot agriculture will come when farms are being designed with agribots in mind, says Salah Sukkarieh, a robotics researcher at the Australian Center for Field Robotics, Sydney. This could mean a return to smaller fields, with crops planted in grids rather than rows and fruit trees pruned into two-dimensional shapes to make harvesting easier. This alien terrain tended by robots is still a while away, he says ‘but it will happen.’',
]

const FINDINGS = [
  'A The use of automation might impact on the development of particular animal and plant species.',
  'B We need to consider the effect on employment that increased automation will have.',
  'C We need machines of the future to be exact, not more powerful.',
  'D As farming becomes more automated the appearance of farmland will change.',
  'E New machinery may require more investment than certain farmers can afford.',
  'F There is a shortage of employees in the farming industry.',
  'G There are limits to the environmental benefits of automation.',
  'H Economic factors are often the driving force behind the development of machinery.',
]

const HOMER: [string, string][] = [
  [
    'A',
    'Until the last tick of history’s clock, cultural transmission meant oral transmission and poetry, passed from mouth to ear, was the principal medium of moving information across space and from one generation to the next. Oral poetry was not simply a way of telling lovely or important stories, or of flexing the imagination. It was, argues the classicist Eric Havelock, a “massive repository of useful knowledge, a sort of encyclopedia of ethics, politics, history and technology which the effective citizen was required to learn as the core of his educational equipment”. The great oral works transmitted a shared cultural heritage, held in common not on bookshelves, but in brains. In India, an entire class of priests was charged with memorizing the Vedas with perfect fidelity. In pre-Islamic Arabia, people known as Rawis were often attached to poets as official memorizers. The Buddha’s teachings were passed down in an unbroken chain of oral tradition for four centuries until they were committed to writing in Sri Lanka in the first century B.C.',
  ],
  [
    'B',
    'The most famous of the Western tradition’s oral works, and the first to have been systematically studied, were Homer’s Odyssey and Iliad. These two poems – possibly the first to have been written down in the Greek alphabet – had long been held up as literary archetypes. However, even as they were celebrated as the models to which all literature should aspire, Homer’s masterworks had also long been the source of scholarly unease. The earliest modern critics sensed that they were somehow qualitatively different from everything that came after – even a little strange. For one thing, both poems were oddly repetitive in the way they referred to characters. Odysseus was always “clever Odysseus”. Dawn was always “rosy-fingered”. Why would someone write that? Sometimes the epithets seemed completely off-key. Why call the murderer of Agamemnon “blameless Aegisthos”? Why refer to “swift-footed Achilles” even when he was sitting down? Or to “laughing Aphrodite” even when she was in tears? In terms of both structure and theme, the Odyssey and Iliad were also oddly formulaic, to the point of predictability. The same narrative units – gathering armies, heroic shields, challenges between rivals – pop up again and again, only with different characters and different circumstances. In the context of such finely spun, deliberate masterpieces, these quirks¹ seemed hard to explain.',
  ],
  [
    'C',
    'At the heart of the unease about these earliest works of literature were two fundamental questions: first, how could Greek literature have been born ex nihilo² with two masterpieces? Surely a few less perfect stories must have come before, and yet these two were among the first on record. And second, who exactly was their author? Or was it authors? There were no historical records of Homer, and no trustworthy biography of the man exists beyond a few self-referential hints embedded in the texts themselves.',
  ],
  [
    'D',
    'Jean-Jacques Rousseau was one of the first modern critics to suggest that Homer might not have been an author in the contemporary sense of a single person who sat down and wrote a story and then published it for others to read. In his 1781 Essay on the Origin of Languages, the Swiss philosopher suggested that the Odyssey and Iliad might have been “written only in men’s memories. Somewhat later they were laboriously collected in writing” – though that was about as far as his enquiry into the matter went.',
  ],
  [
    'E',
    'In 1795, the German philologist Friedrich August Wolf argued for the first time that not only were Homer’s works not written down by Homer, but they weren’t even by Homer. They were, rather, a loose collection of songs transmitted by generations of Greek bards³, and only redacted⁴ in their present form at some later date. In 1920, an eighteen-year-old scholar named Milman Parry took up the question of Homeric authorship as his Master’s thesis at the University of California, Berkeley. He suggested that the reason Homer’s epics seemed unlike other literature was because they were unlike other literature. Parry had discovered what Wood and Wolf had missed: the evidence that the poems had been transmitted orally was right there in the text itself. All those stylistic quirks, including the formulaic and recurring plot elements and the bizarrely repetitive epithets – “clever Odysseus” and “gray-eyed Athena” – that had always perplexed readers were actually like thumbprints left by a potter: material evidence of how the poems had been crafted. They were mnemonic⁵ aids that helped the bard(s) fit the meter and pattern of the line, and remember the essence of the poems.',
  ],
  [
    'F',
    'The greatest author of antiquity was actually, Parry argued, just “one of a long tradition of oral poets that… composed wholly without the aid of writing”. Parry realised that if you were setting out to create memorable poems, the Odyssey and the Iliad were exactly the kind of poems you’d create. It’s said that clichés⁶ are the worst sin a writer can commit, but to an oral bard, they were essential. The very reason that clichés so easily seep into our speech and writing – their insidious memorability – is exactly why they played such an important role in oral storytelling. The principles that the oral bards discovered as they sharpened their stories through telling and retelling were the same mnemonic principles that psychologists rediscovered when they began conducting their first scientific experiments on memory around the turn of the twentieth century. Words that rhyme are much more memorable than words that don’t, and concrete nouns are easier to remember than abstract ones. Finding patterns and structure in information is how our brains extract meaning from the world, and putting words to music and rhyme is a way of adding extra levels of pattern and structure to language.',
  ],
]

const GLOSSARY =
  '**Glossary** · ¹ *quirk*: a habit that seems unique to one person · ² *ex nihilo*: Latin for ‘creation out of nothing’ · ³ *bard*: a person who composed and recited long, heroic poems · ⁴ *redacted*: published · ⁵ *mnemonic*: a sentence or short poem that helps someone remember something · ⁶ *cliché*: a phrase or idea that is unoriginal because people use it very often'

const ADVANTAGES = [
  'A It should save time.',
  'B It will create new jobs.',
  'C It will benefit local communities.',
  'D It will make money.',
  'E It will encourage personal responsibility.',
  'F It will be easy to advertise.',
  'G It will involve very little cost.',
]

const TASK1_SAMPLE =
  '*(This sample treats the current year as 2013.)*\n\nThis bar chart illustrates the performance of Southland’s primary exports in 2000 and 2013. It also indicates future projections for 2025. According to the data, it seems likely that international tourism will become the dominant industry, although dairy exports will remain strong.\n\nIn 2000, we can see that tourism was the greatest export earner of the three industries, with revenue standing at just over £8 billion. This figure has increased slightly, so that now, in 2013, it has reached almost £9 billion. It is estimated that international tourism will continue to grow, so that by 2025, it will be earning around £10 billion for the country.\n\nIn 2000, dairy exports were worth around £7 billion, but since then there has been a dramatic increase, and sales for this year are approximately £10 billion. Experts are predicting that exports in this area may fall slightly, so a figure of £9.5 billion is expected for 2025.\n\nMeat products are the third key industry in Southland, but sales have dropped since 2000 and now stand at £5.5 billion. It is expected that sales will continue to decrease in the future.'

const TASK2_SAMPLE =
  'The growth of the fast food industry has, without doubt, impacted on the eating habits and the health of many societies around the world. Diabetes, high cholesterol, heart and respiratory problems are on the rise due to fatty and sugar-rich food. However, the question is whether higher tax would improve this situation or not.\n\nFrom an economic point of view, higher tax might seem sensible. In countries such as the USA, Australia and Britain, the healthcare system spends a large part of its budget on people with diet-related health problems. It could be argued that these people have caused their own illnesses because of their choice of food. In this case, why should they expect the state to pay for their treatment? The tax could help fund the healthcare system.\n\nHowever, we also need to consider which socio-economic group consumes fast food as the main part of their diet. Statistics indicate that lower income groups eat more of this food than wealthier people. One possible reason for this is that fast food is far cheaper than fresh produce. This is because many governments offer large subsidies to farmers who provide products for the fast food industry, such as corn, wheat and beef. Fruit and vegetables, on the other hand, are not subsidised. Research suggests that many families simply cannot afford to buy healthy food or pay higher taxes on fast food. For them, fast food is not a choice but a necessity.\n\nIn conclusion, imposing a higher tax on fast food does not seem to be the answer. If the government chose to do this, it would only lead to greater poverty and families facing further hardship.'

export const test4: Unit = {
  id: 'test-4',
  number: 4,
  title: 'Practice Test 4',
  summary: 'A complete Academic test: Listening, Reading, Writing and Speaking, timed like the real exam.',
  skills: ['Listening · 30 min', 'Reading · 60 min', 'Writing · 60 min', 'Speaking · 11–14 min'],
  lessons: [
    {
      id: 't4-listening',
      title: 'Listening',
      minutes: 30,
      exam: { paper: 'listening', minutes: 30 },
      blocks: [
        { type: 'heading', text: 'Section 1 · Questions 1–10' },
        { type: 'audio', track: 51, title: 'Section 1' },
        {
          type: 'quiz',
          quiz: {
            id: 't4-l1',
            title: 'Questions 1–10 · Community Centre evening classes',
            instructions: 'Questions 1–6: complete the table, **NO MORE THAN ONE WORD AND/OR A NUMBER**. Questions 7–10: complete the sentences, **ONE WORD ONLY**.',
            track: 51,
            questions: [
              gap('1', 'Painting with watercolours · in the hall · at {{blank}} pm on Tuesdays', ['7.30', '7:30', 'seven thirty']),
              gap('2', 'Bring: water jar and set of {{blank}} · £45 for four classes', ['pencils']),
              gap('3', 'Maori language · the small room at the {{blank}} of the building', ['top']),
              gap('4', 'Starts in {{blank}} · bring a small recorder · £40 for five classes', ['August']),
              gap('5', 'Digital photography · room 9 · 6 pm Wednesdays · bring the {{blank}} for the camera', ['instructions']),
              gap('6', 'Cost: £{{blank}} for eight classes', ['55', 'fifty-five', 'fifty five']),
              gap('7', 'The watercolours class suits people who are {{blank}}.', ['beginners']),
              gap('8', 'To find out about the Maori language class, contact Jason {{blank}}.', ['Kahui']),
              gap('9', 'For the photography class, check the {{blank}} for the camera.', ['battery']),
              gap('10', 'There is a trip to a local {{blank}} in the final week of the photography class.', ['show']),
            ],
          },
        },
        { type: 'heading', text: 'Section 2 · Questions 11–20' },
        { type: 'audio', track: 52, title: 'Section 2' },
        { type: 'figure', name: 't4-park' },
        {
          type: 'quiz',
          quiz: {
            id: 't4-l2',
            title: 'Questions 11–20 · Hadley Park community gardens',
            instructions: 'Questions 11–14: choose **TWO** letters for each. Questions 15–20: label the plan with the correct letter, **A–I**.',
            track: 52,
            questions: [
              two('11', '**11–12** Which TWO tasks will the volunteers in Group A be responsible for?', ['widening pathways', 'planting trees', 'picking up rubbish', 'putting up signs', 'building fences'], [1, 4]),
              two('13', '**13–14** Which TWO items should volunteers in Group A bring with them?', ['food and water', 'boots', 'gloves', 'raincoats', 'their own tools'], [1, 2]),
              match('15', 'Vegetable beds', letters(9), 'G'),
              match('16', 'Bee hives', letters(9), 'I'),
              match('17', 'Seating', letters(9), 'B'),
              match('18', 'Adventure playground', letters(9), 'E'),
              match('19', 'Sand area', letters(9), 'C'),
              match('20', 'Pond', letters(9), 'A'),
            ],
          },
        },
        { type: 'heading', text: 'Section 3 · Questions 21–30' },
        { type: 'audio', track: 53, title: 'Section 3' },
        {
          type: 'quiz',
          quiz: {
            id: 't4-l3',
            title: 'Questions 21–30 · Food waste',
            instructions: 'Questions 21–25: choose **A, B or C**. Questions 26–30: what advantage do the speakers identify for each project? Choose **A–G**.',
            track: 53,
            optionBox: { title: 'Advantages', items: ADVANTAGES },
            questions: [
              choice('21', 'What point does Robert make about the 2013 study in Britain?', ['It focused more on packaging than wasted food.', 'It proved that households produced more waste than restaurants.', 'It included liquid waste as well as solid waste.'], 2),
              choice('22', 'The speakers agree that food waste reports should emphasise the connection between carbon dioxide emissions and', ['food production.', 'transport of food to landfill sites.', 'distribution of food products.'], 0),
              choice('23', 'Television programmes now tend to focus on', ['the nutritional value of food products.', 'the origin of food products.', 'the chemicals found in food products.'], 1),
              choice('24', 'For Anna, the most significant point about food waste is', ['the moral aspect.', 'the environmental impact.', 'the economic effect.'], 2),
              choice('25', 'Anna and Robert decide to begin their presentation by', ['handing out a questionnaire.', 'providing statistical evidence.', 'showing images of wasted food.'], 0),
              match('26', 'edible patch', letters(7), 'G'),
              match('27', 'ripeness sensor', letters(7), 'A'),
              match('28', 'waste tracking technology', letters(7), 'D'),
              match('29', 'smartphone application', letters(7), 'C'),
              match('30', 'food waste composting', letters(7), 'E'),
            ],
          },
        },
        { type: 'heading', text: 'Section 4 · Questions 31–40' },
        { type: 'audio', track: 54, title: 'Section 4' },
        {
          type: 'quiz',
          quiz: {
            id: 't4-l4',
            title: 'Questions 31–40 · Kite-making by the Maori people of New Zealand',
            instructions: 'Complete the notes. Write **ONE WORD** for each answer.',
            track: 54,
            questions: [
              gap('31', 'The priests who made the kites had rules for size and scale; {{blank}} was not allowed during a kite’s preparation', ['food']),
              gap('32', 'Kites often represented a bird, a god, or a {{blank}}', ['hero']),
              gap('33', 'Frames were decorated with grasses and {{blank}}', ['feathers']),
              gap('34', 'Kites had a line of noisy {{blank}} attached to them', ['shells']),
              gap('35', 'Kites could be triangular, rectangular or {{blank}} shaped', ['diamond']),
              gap('36', 'Patterns were made from clay mixed with {{blank}} oil', ['shark']),
              gap('37', 'Some had human-head masks with {{blank}} and a tattoo', ['teeth']),
              gap('38', 'A way of sending {{blank}} to the gods', ['messages']),
              gap('39', 'A way of telling other villages that a {{blank}} was necessary', ['meeting']),
              gap('40', 'A means of {{blank}} if enemies were coming', ['escape']),
            ],
          },
        },
      ],
    },
    {
      id: 't4-reading',
      title: 'Academic Reading',
      minutes: 60,
      exam: { paper: 'reading', minutes: 60, module: 'academic' },
      blocks: [
        {
          type: 'passage',
          passage: {
            id: 't4-p1',
            title: 'Reading Passage 1 · South Pole Adventurer',
            subtitle: 'In the race to the South Pole, there was a Japanese team attempting to be first, led by heroic explorer Nobu Shirase.',
            paragraphs: SHIRASE.map((text) => ({ text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't4-r1',
            title: 'Questions 1–13',
            instructions: 'Questions 1–8: TRUE, FALSE or NOT GIVEN? Questions 9–13: choose **A, B, C or D**.',
            questions: [
              tfng('1', 'Shirase’s trip to the South Pole is well-known to other explorers.', 1, 'It is “hardly known outside his own country, even by fellow explorers”.'),
              tfng('2', 'Since Shirase arrived in Antarctica, smaller ships have also made the journey.', 1, 'His was “the smallest ship ever to try its luck in these dangerous waters”.'),
              tfng('3', 'Shirase’s original ambition was to travel to the North Pole.', 0),
              tfng('4', 'Some Japanese officials thought Shirase’s intention to travel to the South Pole was pointless.', 0, '“…the question wasn’t could he do it but why would it be worth doing?”'),
              tfng('5', 'The British team announced their decision to carry out scientific research in Antarctica before Shirase.', 2),
              tfng('6', 'Shirase found it easy to raise the money he needed for his trip to the South Pole.', 1, '“Shirase struggled to raise funds.”'),
              tfng('7', 'A previous prime minister of Japan persuaded a scientist to go with Shirase.', 2),
              tfng('8', 'The weather that slowed down Shirase’s progress to New Zealand was unusually bad for the season.', 2),
              choice('9', 'When reporters in New Zealand met Shirase, they were', ['concerned about the quality of his equipment.', 'impressed with the design of his ship.', 'certain he was unaware of the dangers ahead.', 'surprised by the bravery he demonstrated.'], 0),
              choice('10', 'What are we told about the captain of the Kainan Maru in the fifth paragraph?', ['He had given Shirase some poor advice.', 'His skill at sailing saved the boat and crew.', 'He refused to listen to the warnings of others.', 'He was originally confident they could reach Antarctica.'], 1),
              choice('11', 'After Shirase finally reached Antarctica he realised that', ['he was unsure of the direction he should follow.', 'he would have to give up on fulfilling his personal ambition.', 'he might not have enough food to get to the South Pole.', 'he still wanted to compete in the race against the other teams.'], 2),
              choice('12', 'What is the writer doing in the seventh paragraph?', ['criticising a decision concerning scientific research.', 'explaining why a particular mistake had occurred.', 'describing the conditions that the expedition faced.', 'rejecting the idea that Shirase was poorly prepared.'], 2),
              choice('13', 'What is the writer’s main point in the final paragraph?', ['Considering the problems Shirase had to deal with, his achievement was incredible.', 'In Japan, the reaction to Shirase’s adventure in Antarctica came as a surprise to him.', 'It was obvious that Amundsen would receive more attention as an explorer than Shirase.', 'Shirase had achieved more on the Antarctic expedition than even he had expected.'], 0),
            ],
          },
        },
        {
          type: 'passage',
          passage: { id: 't4-p2', title: 'Reading Passage 2 · The rise of the agribots', subtitle: 'The use of robots and automation in the farming industry', paragraphs: AGRIBOTS.map((text) => ({ text })) },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't4-r2',
            title: 'Questions 14–26',
            instructions: 'Questions 14–17: YES, NO or NOT GIVEN? Questions 18–21: **ONE WORD ONLY** from the passage. Questions 22–26: match each researcher with the correct statement, **A–H**.',
            optionBox: { title: 'Findings', items: FINDINGS },
            questions: [
              yng('14', 'Governments should do more to ensure that food is generally affordable.', 2),
              yng('15', 'Farmers need to reduce the harm they do to the environment.', 0),
              yng('16', 'In the future, farmers are likely to increase their dependency on chemicals.', 1, 'Precision farming “could slash chemical use”.'),
              yng('17', 'Farms in Europe and the US may find it hard to adapt to precision farming.', 2),
              gap('18', 'In the future, agribots will provide {{blank}} to young plants.', ['fertiliser', 'fertilizer']),
              gap('19', 'Some machines will use chemicals or {{blank}} to get rid of unwanted plants.', ['lasers']),
              gap('20', 'It is the production of {{blank}} which currently uses most machinery on farms.', ['cereals']),
              gap('21', '{{blank}} between machines such as tractors is making farming more efficient.', ['communication']),
              match('22', 'Simon Blackmore', letters(8), 'C'),
              match('23', 'Eldert van Henten', letters(8), 'F'),
              match('24', 'Linda Calvin and Philip Martin', letters(8), 'H'),
              match('25', 'Lewis Holloway', letters(8), 'A'),
              match('26', 'Salah Sukkarieh', letters(8), 'D'),
            ],
          },
        },
        {
          type: 'passage',
          passage: {
            id: 't4-p3',
            title: 'Reading Passage 3 · Homer’s Literary Legacy',
            subtitle: 'Why was the work of Homer, famous author of ancient Greece, so full of clichés?',
            paragraphs: [...HOMER.map(([label, text]) => ({ label, text })), { text: GLOSSARY }],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't4-r3',
            title: 'Questions 27–40',
            instructions:
              'Questions 27–32: which paragraph, **A–F**, contains the information? You may use any letter more than once. Questions 33–36: choose **TWO** letters for each. Questions 37–40: complete the summary, **ONE WORD ONLY** from the passage.',
            questions: [
              match('27', 'the claim that the Odyssey and Iliad were not poems in their original form', letters(6), 'E'),
              match('28', 'a theory involving the reinterpretation of the term ‘author’', letters(6), 'D'),
              match('29', 'references to the fact that little is known about Homer’s life', letters(6), 'C'),
              match('30', 'a comparison between the construction of Homer’s poems and another art form', letters(6), 'E'),
              match('31', 'examples of the kinds of people employed to recall language', letters(6), 'A'),
              match('32', 'doubts regarding Homer’s apparently inappropriate descriptions', letters(6), 'B'),
              two(
                '33',
                '**33–34** Which TWO of these points are made by the writer about the Odyssey and the Iliad?',
                ['They are sometimes historically inaccurate.', 'It is uncertain which century they were written in.', 'Their content is very similar.', 'Later writers referred to them as ideal examples of writing.', 'There are stylistic differences between them.'],
                [2, 3],
              ),
              two(
                '35',
                '**35–36** Which TWO of the following theories does the writer refer to?',
                ['Homer wrote his work during a period of captivity.', 'Neither the Odyssey nor the Iliad were written by Homer.', 'Homer created the Odyssey and Iliad without writing them down.', 'Homer may have suffered from a failing memory in later life.', 'The oral and written versions of Homer’s work may not be identical.'],
                [1, 2],
              ),
              gap('37', 'Spoken poetry was once the means by which each {{blank}} of a particular culture or community could pass on its knowledge.', ['generation']),
              gap('38', 'It was the duty of a {{blank}} to know poetry so they would be informed about subjects such as politics and history.', ['citizen']),
              gap('39', 'People may find it difficult to remember words that express {{blank}} ideas.', ['abstract']),
              gap('40', 'It is easier to remember words which sound similar or go together with {{blank}}.', ['music']),
            ],
          },
        },
      ],
    },
    {
      id: 't4-writing',
      title: 'Academic Writing',
      minutes: 60,
      blocks: [
        { type: 'text', md: 'Do both tasks in **60 minutes**: about 20 minutes on Task 1 and 40 on Task 2.' },
        {
          type: 'chart',
          chart: {
            kind: 'bar',
            title: 'Southland’s main exports (£ billion)',
            x: ['International tourism', 'Dairy products', 'Meat products'],
            series: [
              { name: '2000', values: [8.1, 6.9, 5.9] },
              { name: 'This year', values: [8.9, 10, 5.5] },
              { name: '2025 (projected)', values: [10, 9.5, 4.9] },
            ],
            yMax: 10,
            yStep: 1,
            yLabel: '£ billion',
          },
        },
        {
          type: 'write',
          task: {
            id: 't4-task1',
            title: 'Writing Task 1',
            prompt:
              '**The chart above gives information about Southland’s main exports in 2000, this year, and future projections for 2025.**\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: TASK1_SAMPLE,
          },
        },
        {
          type: 'write',
          task: {
            id: 't4-task2',
            title: 'Writing Task 2',
            prompt:
              '**In some countries an increasing number of people are suffering from health problems as a result of eating too much fast food. It is therefore necessary for governments to impose a higher tax on this kind of food.**\n\nTo what extent do you agree or disagree with this opinion?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
            minWords: 250,
            minutes: 40,
            criteria: 'task2',
            model: TASK2_SAMPLE,
          },
        },
      ],
    },
    {
      id: 't4-speaking',
      title: 'Speaking',
      minutes: 15,
      blocks: [
        {
          type: 'speak',
          task: {
            id: 't4-s1',
            title: 'Part 1 · Familiar topics',
            part: 1,
            prompt:
              '**Home town or city**\n1. What kind of place is your town/city?\n2. What’s the most interesting part of your town/city?\n3. Has your town/city changed in any way in your lifetime? *[How?]*\n4. Would you say your town/city is a good place for young people to live? *[Why? / Why not?]*\n\n**Shopping**\n5. What kind of things do you prefer shopping for?\n6. In what kind of places do you like to go shopping? *[Why?]*\n7. What effect has online shopping had in your country?\n8. What would you recommend that tourists buy from your country? *[Why?]*',
            talkSeconds: 270,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't4-s2',
            title: 'Part 2 · Task card',
            part: 2,
            prompt: '**Describe a popular teacher that you know.**\n\nYou should say:\n- what this teacher looks like\n- what sort of person this teacher is\n- what this teacher helped you to learn\n\nand explain why this teacher is popular.',
            prepSeconds: 60,
            talkSeconds: 120,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't4-s3',
            title: 'Part 3 · Discussion',
            part: 3,
            prompt:
              '**Education in school**\n1. What can schools do to help students prepare for the next stage in their lives?\n2. What advice would you give to someone who doesn’t like school?\n3. What can schools teach children that they can’t learn from their parents?\n\n**Education after school**\n4. In general, what opportunities are available to students after they leave school?\n5. How do you think school life differs from university life?\n6. How important is it for individuals to carry on learning after they have finished school and university?',
            talkSeconds: 270,
          },
        },
      ],
    },
  ],
}
