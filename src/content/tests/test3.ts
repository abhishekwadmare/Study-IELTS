import type { Unit } from '../types'
import { ROMAN, choice, gap, letters, match, tfng, yng } from './helpers'

const SWARM = [
  'Insects, birds and fish tend to be the creatures that humans feel furthest from. Unlike many mammals they do not engage in human-like behaviour. The way they swarm or flock together does not usually get good press coverage either: marching like worker ants might be a common simile for city commuters, but it’s a damning, not positive, image. Yet a new school of scientific theory suggests that these swarms might have a lot to teach us.',
  'American author Peter Miller explains, ‘I used to think that individual ants knew where they were going, and what they were supposed to do when they got there. But Deborah Gordon, a biologist at Stanford University, showed me that nothing an ant does makes any sense except in terms of the whole colony. Which makes you wonder if, as individuals, we don’t serve a similar function for the companies where we work or the communities where we live.’ Ants are not intelligent by themselves. Yet as a colony, they make wise decisions. And as Gordon discovered during her research, there’s no one ant making decisions or giving orders.',
  'Take food collecting, for example. No ant decides, ‘There’s lots of food around today; lots of ants should go out to collect it.’ Instead, some forager ants go out, and as soon as they find food, they pick it up and come back to the nest. At the entrance, they brush past reserve foragers, sending a ‘go out’ signal. The faster the foragers come back, the more food there is and the faster other foragers go out, until gradually the amount of food being brought back diminishes. An organic calculation has been made to answer the question, ‘How many foragers does the colony need today?’ And if something goes wrong – a hungry lizard prowling around for an ant snack, for instance – then a rush of ants returning without food sends waiting reserves a ‘Don’t go out’ signal.',
  'But could such decentralised control work in a human organisation? Miller visited a Texas gas company that has successfully applied formulas based on ant colony behaviour to ‘optimise its factories and route its trucks’. He explains, ‘If ant colonies had worked out a reliable way to identify the best routes between their nest and food sources, the company managers figured, why not take advantage of that knowledge?’ So they came up with a computer model, based on the self-organising principles of an ant colony. Data is fed into the model about deliveries needing to be made the next day, as well as things like weather conditions, and it produces a simulation determining the best route for the delivery lorries to take.',
  'Miller explains that he first really understood the impact that swarm behaviour could have on humans when he read a study of honeybees by Tom Seeley, a biologist at Cornell University. The honeybees choose as a group which new nest to move to. First, scouts fly off to investigate multiple sites. When they return they do a ‘waggle dance’ for their spot, and other scouts will then fly off and investigate it. Many bees go out, but none tries to compare all sites. Each reports back on just one. The more they liked their nest, the more vigorous and lengthy their waggle dance and the more bees will choose to visit it. Gradually the volume of bees builds up towards one site; it’s a system that ensures that support for the best site snowballs and the decision is made in the most democratic way.',
  'Humans, too, can make clever decisions through diversity of knowledge and a little friendly competition. ‘The best example of shared decision-making that I witnessed during my research was a town meeting I attended in Vermont, where citizens met face-to-face to debate their annual budget,’ explains Miller. ‘For group decision-making to work well, you need a way to sort through the various options they propose; and you need a mechanism to narrow down these options.’ Citizens in Vermont control their municipal affairs by putting forward proposals, or backing up others’ suggestions, until a consensus is reached through a vote. As with the bees, the broad sampling of options before a decision is made will usually result in a compromise acceptable to all. The ‘wisdom of the crowd’ makes clever decisions for the good of the group – and leaves citizens feeling represented and respected.',
  'The Internet is also an area where we are increasingly exhibiting swarm behaviour, without any physical contact. Miller compares a wiki website, for example, to a termite mound. Indirect collaboration is the key principle behind information-sharing web sites, just as it underlies the complex constructions that termites build. Termites do not have an architect’s blueprint or a grand construction scheme. They simply sense changes in their environment, as for example when the mound’s wall has been damaged, altering the circulation of air. They go to the site of the change and drop a grain of soil. When the next termite finds that grain, they drop theirs too. Slowly, without any kind of direct decision-making, a new wall is built. A termite mound, in this way, is rather like a wiki website. Rather than meeting up and talking about what we want to post online, we just add to what someone – maybe a stranger on the other side of the world – already wrote. This indirect knowledge and skill-sharing is now finding its way into the corridors of power.',
]

const HIGHRISE: [string, string][] = [
  [
    'A',
    'Zhang Yue is founder and chairman of Broad Sustainable Building (otherwise known as ‘Broad’) who, on 1 January, 2012, released a time-lapse video of its 30-story achievement. It shows construction workers buzzing around like gnats while a clock in the corner of the screen marks the time. In just 360 hours, a 100-metre-tall tower called the T30 rises from an empty site to overlook Hunan’s Xiang River. At the end of the video, the camera spirals around the building overhead as the Broad logo appears on the screen: a lowercase b that wraps around itself in an imitation of the @ symbol. The company is in the process of franchising its technology to partners in India, Brazil, and Russia. What it is selling is the world’s first standardized skyscraper and with it, Zhang aims to turn Broad into the McDonald’s of the sustainable building industry. When asked why he decided to start a construction company, Zhang replies, ‘It’s not a construction company. It’s a structural revolution.’',
  ],
  [
    'B',
    'So far, Broad has built 16 structures in China, plus another in Cancun. They are fabricated at two factories in Hunan, roughly an hour’s drive from Broad Town, the sprawling headquarters. The floors and ceilings of the skyscrapers are built in sections, each measuring 15.6 by 3.9 meters with a depth of 45 centimeters. Pipes and ducts for electricity, water and waste are threaded through each floor module while it is still in the factory. The client’s choice of flooring is also pre-installed on top. Standardized truckloads carry two modules each to the site with the necessary columns, bolts and tools to connect them stacked on top of each other. Once they arrive at the location, each section is lifted by crane directly to the top of the building, which is assembled like toy Lego bricks. Workers use the materials on the module to quickly connect the pipes and wires. The unique column design has diagonal bracing at each end and tabs that bolt into the floors above and below. In the final step, heavily insulated exterior walls and windows are slotted in by crane. The result is far from pretty but the method is surprisingly safe – and phenomenally fast.',
  ],
  [
    'C',
    'Zhang attributes his success to his creativity and to his outsider perspective on technology. He started out as an art student in the 1980s, but in 1988, Zhang left the art world to found Broad. The company started out as a maker of non-pressurized boilers. His senior vice-president, Juliet Jiang, says, ‘He made his fortune on boilers. He could have kept doing this business, but… he saw the need for nonelectric air-conditioning.’ Towards the end of the decade, China’s economy was expanding past the capacity of the nation’s electricity grid, she explains. Power shortages were becoming a serious obstacle to growth. Large air-conditioning (AC) units fueled by natural gas could help companies ease their electricity load, reduce overheads, and enjoy more reliable climate control into the bargain. Today, Broad has units operating in more than 70 countries, in some of the largest buildings and airports on the planet.',
  ],
  [
    'D',
    'For two decades, Zhang’s AC business boomed. But a couple of events conspired to change his course. The first was that Zhang became an environmentalist. The second was the earthquake that hit China’s Sichuan Province in 2008, causing the collapse of poorly constructed buildings. Initially, he says, he tried to convince developers to refit existing buildings to make them both more stable and more sustainable, but he had little success. So Zhang drafted his own engineers and started researching how to build cheap, environmentally friendly structures that could also withstand an earthquake. Within six months of starting his research, Zhang had given up on traditional methods. He was frustrated by the cost of hiring designers and specialists for each new structure. The best way to cut costs, he decided, was to take building to the factory. But to create a factory-built skyscraper, Broad had to abandon the principles by which skyscrapers are typically designed. The whole load-bearing structure had to be different. To reduce the overall weight of the building, it used less concrete in the floors; that in turn enabled it to cut down on structural steel.',
  ],
  [
    'E',
    'Around the world, prefabricated and modular buildings are gaining in popularity. But modular and prefabricated buildings elsewhere are, for the most part, low-rise. Broad is alone in applying these methods to skyscrapers. For Zhang, the environmental savings alone justify the effort. According to Broad’s numbers, a traditional high-rise will produce about 3,000 tons of construction waste, while a Broad building will produce only 25 tons. Traditional buildings also require 5,000 tons of water onsite to build, while Broad buildings use none. The building process is also less dangerous. Elevator systems – the base, rails, and machine room – can be installed at the factory, eliminating the risk of injury. And instead of shipping an elevator car to the site in pieces, Broad orders a finished car and drops it into the shaft by crane. In the future, elevator manufacturers are hoping to preinstall the doors, completely eliminating any chance that a worker might fall. ‘Traditional construction is chaotic,’ he says. ‘We took construction and moved it into the factory.’ According to Zhang, his buildings will help solve the many problems of the construction industry and what’s more, they will be quicker and cheaper to build.',
  ],
]

const HEADINGS = [
  'A joint business project',
  'Other engineering achievements',
  'Examining the overall benefits',
  'A building like no other',
  'Some benefits of traditional methods',
  'A change of direction',
  'Examples of similar global brands',
  'From factory to building site',
]

const FLOW = [
  'We spend a large part of our daily life talking with other people and, consequently, we are very accustomed to the art of conversing. But why do we feel comfortable in conversations that have flow, but get nervous and distressed when a conversation is interrupted by unexpected silences? To answer this question we will first look at some of the effects of conversational flow. Then we will explain how flow can serve different social needs.',
  'The positive consequences of conversational flow show some similarities with the effects of ‘processing fluency’. Research has shown that processing fluency – the ease with which people process information – influences people’s judgments across a broad range of social dimensions. For instance, people feel that when something is easily processed, it is more true or accurate. Moreover, they have more confidence in their judgments regarding information that came to them fluently, and they like things that are easy to process more than things that are difficult to process. Research indicates that a speaker is judged to be more knowledgeable when they answer questions instantly; responding with disfluent speech markers such as ‘uh’ or ‘um’ or simply remaining silent for a moment too long can destroy that positive image.',
  'One of the social needs addressed by conversational flow is the human need for ‘synchrony’ – to be ‘in sync’ or in harmony with one another. Many studies have shown how people attempt to synchronize with their partners, by coordinating their behavior. This interpersonal coordination underlies a wide array of human activities, ranging from more complicated ones like ballroom dancing to simply walking or talking with friends.',
  'In conversations, interpersonal coordination is found when people adjust the duration of their utterances and their speech rate to one another so that they can enable turn-taking to occur, without talking over each other or experiencing awkward silences. Since people are very well-trained in having conversations, they are often able to take turns within milliseconds, resulting in a conversational flow of smoothly meshed behaviors. A lack of flow is characterized by interruptions, simultaneous speech or mutual silences. Avoiding these features is important for defining and maintaining interpersonal relationships.',
  'The need to belong has been identified as one of the most basic of human motivations and plays a role in many human behaviors. That conversational flow is related to belonging may be most easily illustrated by the consequences of flow disruptions. What happens when the positive experience of flow is disrupted by, for instance, a brief silence? We all know that silences can be pretty awkward, and research shows that even short disruptions in conversational flow can lead to a sharp rise in distress levels. In movies, silences are often used to signal non-compliance or confrontation (Piazza, 2006). Some researchers even argue that ‘silencing someone’ is one of the most serious forms of exclusion. Group membership is of elementary importance to our wellbeing and because humans are very sensitive to signals of exclusion, a silence is generally taken as a sign of rejection. In this way, a lack of flow in a conversation may signal that our relationship is not as solid as we thought it was.',
  'Another aspect of synchrony is that people often try to validate their opinions to those of others. That is, people like to see others as having similar ideas or worldviews as they have themselves, because this informs people that they are correct and their worldviews are justified. One way in which people can justify their worldviews is by assuming that, as long as their conversations run smoothly, their interaction partners probably agree with them. This idea was tested by researchers using video observations. Participants imagined being one out of three people in a video clip who had either a fluent conversation or a conversation in which flow was disrupted by a brief silence. Except for the silence, the videos were identical. After watching the video, participants were asked to what extent the people in the video agreed with each other. Participants who watched the fluent conversation rated agreement to be higher than participants watching the conversation that was disrupted by a silence, even though participants were not consciously aware of the disruption. It appears that the subjective feeling of being out of sync informs people of possible disagreements, regardless of the content of the conversation.',
  'Because people are generally so well-trained in having smooth conversations, any disruption of this flow indicates that something is wrong, either interpersonally or within the group as a whole. Consequently, people who do not talk very easily may be incorrectly understood as being less agreeable than those who have no difficulty keeping up a conversation. On a societal level, one could even imagine that a lack of conversational flow may hamper the integration of immigrants who have not completely mastered the language of their new country yet. In a similar sense, the ever-increasing number of online conversations may be disrupted by misinterpretations and anxiety that are produced by insuperable delays in the Internet connection. Keeping in mind the effects of conversational flow for feelings of belonging and validation may help one to be prepared to avoid such misunderstandings in future conversations.',
]

const ENDINGS = [
  'A provide support for each other’s ideas in order to reach the best outcome.',
  'B use detailed comments to create large and complicated systems.',
  'C use decision-making strategies based on insect communities to improve their service.',
  'D communicate with each other to decide who the leader will be.',
  'E contribute independently to the ideas of others they do not know.',
  'F repair structures they have built without directly communicating with each other.',
]

const TASK1_SAMPLE =
  'The diagrams show West Park School at three different stages in its development: 1950, 1980 and 2010.\n\nIn 1950, the school was built close to a main road and next to a number of houses. A large area behind the school was turned into a playground, while the area behind the houses was farmland.\n\nBy 1980, the houses had been demolished in order to make way for a small car park and an additional school building, which became the science block. In addition to the existing playground, the school also gained the farmland and converted it into a sports field.\n\nIn 2010, the school building remained unchanged but the car park was extended to cover the entire sports field. As a result of this, the original playground was divided into two so that it provided a smaller playground and a small sports field.\n\nDuring this period, the school has increased in size and a car park has been created and enlarged. The combined recreational areas, however, first expanded and were then reduced in size.'

const TASK2_SAMPLE =
  'Most people would agree that car ownership has increased in recent years and is causing a range of problems, particularly in built-up areas. I think there are a number of ways that governments can aim to deal with this.\n\nMany big cities in the world have traffic problems but these problems vary. For example, it is reasonably easy to drive around my city after 10 am and before 5 pm. However, outside these hours, you have to allow double the usual time to reach your destination. In some other cities, traffic is congested at all times, and there is the continual sound of car horns as people try to get wherever they want to go.\n\nOne of the best approaches governments can take in busy cities is to encourage the use of public transport. This means the transport facilities have to be well run and people must be able to afford them. Buses, trams and trains are good ways of getting around, and if they are cheap and reliable, people will use them.\n\nAnother approach is to discourage people from actually entering the city by building car parks and shopping centres on the outskirts. Many cities around the world do this quite successfully and offer passengers bus transport into the centre, if they need it.\n\nAt peak travel periods, governments can also run campaigns to encourage people to be less dependent on their cars. Apparently, a lot of car trips involve very short journeys to, say, the supermarket or local school. These are often unnecessary, but we automatically get in our cars without thinking.\n\nClearly we all have a responsibility to look after our cities. Governments can do a lot to improve the situation and part of what they do should involve encouraging individuals to consider alternatives to driving.'

const STAFF = ['A Susan', 'B Ahmed', 'C Gary', 'D Olav', 'E Monica']

export const test3: Unit = {
  id: 'test-3',
  number: 3,
  title: 'Practice Test 3',
  summary: 'A complete Academic test: Listening, Reading, Writing and Speaking, timed like the real exam.',
  skills: ['Listening · 30 min', 'Reading · 60 min', 'Writing · 60 min', 'Speaking · 11–14 min'],
  lessons: [
    {
      id: 't3-listening',
      title: 'Listening',
      minutes: 30,
      exam: { paper: 'listening', minutes: 30 },
      blocks: [
        { type: 'heading', text: 'Section 1 · Questions 1–10' },
        { type: 'audio', track: 47, title: 'Section 1' },
        {
          type: 'quiz',
          quiz: {
            id: 't3-l1',
            title: 'Questions 1–10 · Sarah’s Health & Fitness Club',
            instructions: 'Questions 1–5: complete the form, **NO MORE THAN TWO WORDS AND/OR A NUMBER**. Questions 6–10: answer the questions, **NO MORE THAN TWO WORDS**.',
            track: 47,
            questions: [
              gap('1', 'Last name: {{blank}}', ['Symonds'], 'Spelled out: S-Y-M-O-N-D-S.'),
              gap('2', 'Date of birth: 11th December, year {{blank}}', ['1996']),
              gap('3', 'Type of membership: {{blank}}', ['full-time', 'full time', 'fulltime']),
              gap('4', 'Activities: badminton and {{blank}}', ['swimming']),
              gap('5', 'Payment: total £450, to be paid {{blank}}', ['monthly']),
              gap('6', 'What exercise do you do regularly? {{blank}}', ['jogging', 'go jogging', 'do jogging']),
              gap('7', 'Do you have any injuries? has a {{blank}}', ['bad ankle']),
              gap('8', 'What is your goal or target? a better {{blank}}', ['fitness level']),
              gap('9', 'What is your occupation? a {{blank}}', ['charity worker']),
              gap('10', 'How did you hear about the club? {{blank}}', ['radio', 'on the radio', 'the radio', 'on radio']),
            ],
          },
        },
        { type: 'heading', text: 'Section 2 · Questions 11–20' },
        { type: 'audio', track: 48, title: 'Section 2' },
        {
          type: 'quiz',
          quiz: {
            id: 't3-l2',
            title: 'Questions 11–20 · Preparing a hotel event',
            instructions: 'Questions 11–14: choose **A, B or C**. Questions 15–17: who will do each job? Choose **A–E**. Questions 18–20: **NO MORE THAN THREE WORDS**.',
            track: 48,
            optionBox: { title: 'Staff', items: STAFF },
            questions: [
              choice('11', 'The next event at the hotel will be a', ['trade fair.', 'wedding.', 'party.'], 2),
              choice('12', 'The number of guests will be', ['less than 50.', 'from 50 to 100.', 'more than 100.'], 1),
              choice('13', 'Guests will start arriving at', ['7.15.', '7.30.', '7.45.'], 0),
              choice('14', 'The entertainment will be a', ['live band.', 'comedian.', 'magician.'], 1),
              match('15', 'offer drinks to guests', letters(5), 'C'),
              match('16', 'take guests’ coats and hats', letters(5), 'E'),
              match('17', 'show guests where to go', letters(5), 'A'),
              gap('18', 'In order to get the guests to move to the restaurant the hotel manager will {{blank}}.', ['ring a bell']),
              gap('19', 'Seating plans will be placed on each table and also in the {{blank}}.', ['lounge']),
              gap('20', 'There will be a total of three {{blank}}.', ['speeches', 'speakers']),
            ],
          },
        },
        { type: 'heading', text: 'Section 3 · Questions 21–30' },
        { type: 'audio', track: 49, title: 'Section 3' },
        {
          type: 'quiz',
          quiz: {
            id: 't3-l3',
            title: 'Questions 21–30 · Paper production and recycling',
            instructions: 'Questions 21–25: complete the flow-chart, **NO MORE THAN TWO WORDS**. Questions 26–30: answer the questions, **NO MORE THAN TWO WORDS**.',
            track: 49,
            questions: [
              gap('21', 'Production: get raw materials from {{blank}} → remove bark → chop wood', ['pine forests']),
              gap('22', 'Add {{blank}}, then heat and pulp mixture → paper produced in machine', ['water']),
              gap('23', '{{blank}} and distribute materials → collect used paper', ['print']),
              gap('24', 'Recycling: {{blank}} used paper', ['sort']),
              gap('25', 'Use chemicals to {{blank}} → heat and pulp recycled mixture', ['remove ink']),
              gap('26', 'What part of the assignment is Alan going to start working on? {{blank}}', ['introduction', 'the introduction']),
              gap('27', 'Where will Melanie get more information on used paper collection? {{blank}}', ['council', 'the council']),
              gap('28', 'What will they add to the assignment to make it more interesting? {{blank}}', ['data', 'some data']),
              gap('29', 'What do they agree to complete by the end of the month? {{blank}}', ['first draft', 'the first draft']),
              gap('30', 'Who will they ask to review their work? {{blank}}', ['tutor', 'their tutor', 'the tutor']),
            ],
          },
        },
        { type: 'heading', text: 'Section 4 · Questions 31–40' },
        { type: 'audio', track: 50, title: 'Section 4' },
        {
          type: 'quiz',
          quiz: {
            id: 't3-l4',
            title: 'Questions 31–40 · Hair',
            instructions: 'Complete the notes and summary. Write **ONE WORD AND/OR A NUMBER** (31–38) or **ONE WORD ONLY** (39–40).',
            track: 50,
            questions: [
              gap('31', 'Main purposes: warmth and {{blank}}', ['protection']),
              gap('32', 'Main component keratin: makes fingernails {{blank}}', ['flexible']),
              gap('33', 'A full head of hair can support a large weight, equal to two {{blank}}', ['elephants']),
              gap('34', 'Average number of strands of hair: {{blank}} for an adult', ['100,000', '100000', '100 000']),
              gap('35', 'Large amount of money spent on {{blank}} for hair in the UK', ['products']),
              gap('36', 'Bulb: like a {{blank}} over end of hair follicle', ['cap']),
              gap('37', 'Root: contains glands that supply {{blank}} to hair strand', ['oil']),
              gap('38', 'Shaft: not {{blank}}', ['active']),
              gap('39', 'Changes in diet will take longer to affect your hair than your {{blank}}.', ['skin']),
              gap('40', 'Vitamins C, D and E are all important for healthy hair and {{blank}} are one of the best sources of Vitamin C.', ['blueberries', 'blue berries', 'blue-berries']),
            ],
          },
        },
      ],
    },
    {
      id: 't3-reading',
      title: 'Academic Reading',
      minutes: 60,
      exam: { paper: 'reading', minutes: 60, module: 'academic' },
      blocks: [
        { type: 'passage', passage: { id: 't3-p1', title: 'Reading Passage 1 · Secrets of the swarm', paragraphs: SWARM.map((text) => ({ text })) } },
        {
          type: 'quiz',
          quiz: {
            id: 't3-r1',
            title: 'Questions 1–13',
            instructions: 'Questions 1–6: TRUE, FALSE or NOT GIVEN? Questions 7–9: complete each sentence with the correct ending, **A–F**. Questions 10–13: complete the flow-chart, **NO MORE THAN TWO WORDS** from the text.',
            optionBox: { title: 'Endings', items: ENDINGS },
            questions: [
              tfng('1', 'Commuters are often compared favourably with worker ants.', 1, 'It’s “a damning, not positive, image”.'),
              tfng('2', 'Some ants within a colony have leadership roles.', 1, '“…there’s no one ant making decisions or giving orders.”'),
              tfng('3', 'Forager ants tell each other how far away the food source is.', 2),
              tfng('4', 'Forager ants are able to react quickly to a dangerous situation.', 0, 'A rush of ants returning without food sends a ‘Don’t go out’ signal.'),
              tfng('5', 'Termite mounds can be damaged by the wind.', 2),
              tfng('6', 'Termites repair their mounds without directly communicating with each other.', 0, '“…without any kind of direct decision-making, a new wall is built.”'),
              match('7', 'Managers working for a Texas gas company…', letters(6), 'C'),
              match('8', 'Citizens in an annual Vermont meeting…', letters(6), 'A'),
              match('9', 'Some Internet users…', letters(6), 'E'),
              gap('10', 'How honeybees choose a new nest: honeybee {{blank}} explore possible nest sites', ['scouts']),
              gap('11', 'On their return, they perform what is known as a {{blank}}', ['waggle dance']),
              gap('12', 'Other bees go out and report back → enthusiasm and {{blank}} increase for one particular site', ['volume']),
              gap('13', 'A final choice is reached using a {{blank}} process', ['democratic']),
            ],
          },
        },
        {
          type: 'passage',
          passage: {
            id: 't3-p2',
            title: 'Reading Passage 2 · High Speed, High Rise',
            subtitle: 'A Chinese entrepreneur has figured out a way to manufacture 30-story, earthquake-proof skyscrapers that snap together in just 15 days.',
            paragraphs: HIGHRISE.map(([label, text]) => ({ label, text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't3-r2',
            title: 'Questions 14–26',
            instructions: 'Questions 14–18: choose the correct heading, **i–viii**. Questions 19–22: label the floor module, **ONE WORD ONLY** from the text. Questions 23–26: **NO MORE THAN TWO WORDS** from the text.',
            questions: [
              ...(['iv', 'viii', 'ii', 'vi', 'iii'] as const).map((h, i) => choice(String(14 + i), `Paragraph **${'ABCDE'[i]}**`, HEADINGS.map((t, j) => `${ROMAN[j]} ${t}`), ROMAN.indexOf(h))),
              gap('19', 'Floor module: pipes and ducts installed while in {{blank}}', ['factory', 'the factory']),
              gap('20', '{{blank}} chosen by customer', ['flooring', 'floor']),
              gap('21', 'Diagonal bracing at top and bottom of {{blank}}', ['columns', 'column']),
              gap('22', 'Section contains less {{blank}} than conventional buildings', ['concrete']),
              gap('23', 'Zhang refers to his business as a {{blank}}.', ['structural revolution']),
              gap('24', 'The first products Broad manufactured were {{blank}}.', ['boilers', 'non-pressurized boilers', 'non pressurized boilers']),
              gap('25', 'In the late eighties, {{blank}} were holding back industrial progress in China.', ['power shortages']),
              gap('26', 'In addition to power and cost benefits, Broad’s AC units improve {{blank}}.', ['climate control']),
            ],
          },
        },
        { type: 'passage', passage: { id: 't3-p3', title: 'Reading Passage 3 · When conversations flow', paragraphs: FLOW.map((text) => ({ text })) } },
        {
          type: 'quiz',
          quiz: {
            id: 't3-r3',
            title: 'Questions 27–40',
            instructions: 'Questions 27–32: YES, NO or NOT GIVEN? Questions 33–40: complete the summary, **NO MORE THAN TWO WORDS** from the text.',
            questions: [
              yng('27', 'Conversation occupies much of our time.', 0),
              yng('28', 'People assess information according to how readily they can understand it.', 0),
              yng('29', 'A quick response to a question is thought to show a lack of knowledge.', 1, 'Speakers who answer instantly are judged to be more knowledgeable.'),
              yng('30', 'Video observations have often been used to assess conversational flow.', 2),
              yng('31', 'People who talk less often have clearer ideas than those who talk a lot.', 2),
              yng('32', 'Delays in online chat fail to have the same negative effect as disruptions that occur in natural conversation.', 1),
              gap('33', 'There is a human desire to co-ordinate {{blank}} in an effort to be ‘in harmony’.', ['behavior', 'behaviour', 'their behavior', 'their behaviour', 'activities']),
              gap('34', 'Speakers alter the speed and extent of their speech in order to facilitate {{blank}}.', ['turn-taking', 'turn taking']),
              gap('35', 'When a conversation doesn’t flow, there are {{blank}} and silences, or people talk at the same time.', ['interruptions']),
              gap('36', 'Our desire to {{blank}} is also an important element of conversation flow.', ['belong']),
              gap('37', 'According to research, our {{blank}} increase even if silences are brief.', ['distress levels']),
              gap('38', 'Humans experience a sense of {{blank}} if silences exclude them.', ['rejection']),
              gap('39', 'Participants’ judgement of the overall {{blank}} among speakers was tested using videos.', ['agreement']),
              gap('40', 'The {{blank}} of the speakers’ discussion was less important than the perceived synchrony of the speakers.', ['content']),
            ],
          },
        },
      ],
    },
    {
      id: 't3-writing',
      title: 'Academic Writing',
      minutes: 60,
      blocks: [
        { type: 'text', md: 'Do both tasks in **60 minutes**: about 20 minutes on Task 1 and 40 on Task 2.' },
        { type: 'figure', name: 't3-school', caption: 'West Park Secondary School in 1950, 1980 and 2010' },
        {
          type: 'write',
          task: {
            id: 't3-task1',
            title: 'Writing Task 1',
            prompt:
              '**The diagrams above show the changes that have taken place at West Park Secondary School since its construction in 1950.**\n\nSummarise the information by selecting and reporting the main features and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: TASK1_SAMPLE,
          },
        },
        {
          type: 'write',
          task: {
            id: 't3-task2',
            title: 'Writing Task 2',
            prompt:
              '**Car ownership has increased so rapidly over the past thirty years that many cities in the world are now ‘one big traffic jam’.**\n\nHow true do you think this statement is?\n\nWhat measures can governments take to discourage people from using their cars?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
            minWords: 250,
            minutes: 40,
            criteria: 'task2',
            model: TASK2_SAMPLE,
          },
        },
      ],
    },
    {
      id: 't3-speaking',
      title: 'Speaking',
      minutes: 15,
      blocks: [
        {
          type: 'speak',
          task: {
            id: 't3-s1',
            title: 'Part 1 · Familiar topics',
            part: 1,
            prompt:
              '**Let’s talk about what you do.** Do you work or are you a student?\n\n*If you work:* Why did you choose your job? What are your working hours? Tell me something about the people who work with you. What don’t you like about your job?\n\n*If you study:* Why did you choose your subject(s)? When do you prefer to study on your own? Tell me something about the other students on your course. What don’t you like about your studies?\n\n**Let’s go on to talk about sport.**\n1. What sports are popular in your country?\n2. Did you learn any sports at school? *[Why? / Why not?]*\n3. How often do you watch sport? *[Why not?]*\n4. Do you participate in any sports at the moment? *[Which ones?]*',
            talkSeconds: 270,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't3-s2',
            title: 'Part 2 · Task card',
            part: 2,
            prompt:
              '**Describe a special event (e.g. a festival, carnival or other celebration) that takes place in your country.**\n\nYou should say:\n- when the event takes place\n- why it takes place\n- what people do\n\nand explain why the event is special.',
            prepSeconds: 60,
            talkSeconds: 120,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't3-s3',
            title: 'Part 3 · Discussion',
            part: 3,
            prompt:
              '**Celebrations for families and friends**\n1. What sort of occasions do families and friends like to celebrate?\n2. How important are celebrations in people’s lives? *[Why? / Why not?]*\n3. Should people have time off work for important celebrations? *[Why? / Why not?]*\n\n**National celebrations**\n4. Why do many people enjoy participating in national celebrations?\n5. Have national celebrations become more or less important over time? *[Why?]*\n6. What sort of things do you think countries will celebrate in the future?',
            talkSeconds: 270,
          },
        },
      ],
    },
  ],
}
