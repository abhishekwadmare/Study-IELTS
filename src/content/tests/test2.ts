import type { Unit } from '../types'
import { ROMAN, choice, gap, letters, match, two, yng } from './helpers'

const FLAVOR = [
  'No matter how much we talk about tasting our favorite flavors, relishing them really depends on a combined input from our senses that we experience through mouth, tongue and nose. The taste, texture, and feel of food are what we tend to focus on, but most important are the slight puffs of air as we chew our food – what scientists call ‘retronasal smell’.',
  'Certainly, our mouths and tongues have taste buds, which are receptors for the five basic flavors: sweet, salty, sour, bitter, and umami, or what is more commonly referred to as savory. But our tongues are inaccurate instruments as far as flavor is concerned. They evolved to recognise only a few basic tastes in order to quickly identify toxins, which in nature are often quite bitter or acidly sour.',
  'All the complexity, nuance, and pleasure of flavor come from the sense of smell operating in the back of the nose. It is there that a kind of alchemy occurs when we breathe up and out the passing whiffs of our chewed food. Unlike a hound’s skull with its extra long nose, which evolved specifically to detect external smells, our noses have evolved to detect internal scents. Primates specialise in savoring the many millions of flavor combinations that they can create for their mouths.',
  'Taste without retronasal smell is not much help in recognising flavor. Smell has been the most poorly understood of our senses, and only recently has neuroscience, led by Yale University’s Gordon Shepherd, begun to shed light on its workings. Shepherd has come up with the term ‘neurogastronomy’ to link the disciplines of food science, neurology, psychology, and anthropology with the savory elements of eating, one of the most enjoyed of human experiences.',
  'In many ways, he is discovering that smell is rather like face recognition. The visual system detects patterns of light and dark and, building on experience, the brain creates a spatial map. It uses this to interpret the interrelationship of the patterns and draw conclusions that allow us to identify people and places. In the same way, we use patterns and ratios to detect both new and familiar flavors. As we eat, specialised receptors in the back of the nose detect the air molecules in our meals. From signals sent by the receptors, the brain understands smells as complex spatial patterns. Using these, as well as input from the other senses, it constructs the idea of specific flavors.',
  'This ability to appreciate specific aromas turns out to be central to the pleasure we get from food, much as our ability to recognise individuals is central to the pleasures of social life. The process is so embedded in our brains that our sense of smell is critical to our enjoyment of life at large. Recent studies show that people who lose the ability to smell become socially insecure, and their overall level of happiness plummets.',
  'Working out the role of smell in flavor interests food scientists, psychologists, and cooks alike. The relatively new discipline of molecular gastronomy, especially, relies on understanding the mechanics of aroma to manipulate flavor for maximum impact. In this discipline, chefs use their knowledge of the chemical changes that take place during cooking to produce eating pleasures that go beyond the ‘ordinary’.',
  'However, whereas molecular gastronomy is concerned primarily with the food or ‘smell’ molecules, neurogastronomy is more focused on the receptor molecules and the brain’s spatial images for smell. Smell stimuli form what Shepherd terms ‘odor objects’, stored as memories, and these have a direct link with our emotions. The brain creates images of unfamiliar smells by relating them to other more familiar smells. Go back in history and this was part of our survival repertoire; like most animals, we drew on our sense of smell, when visual information was scarce, to single out prey.',
  'Thus the brain’s flavor-recognition system is a highly complex perceptual mechanism that puts all five senses to work in various combinations. Visual and sound cues contribute, such as crunching, as does touch, including the texture and feel of food on our lips and in our mouths. Then there are the taste receptors, and finally, the smell, activated when we inhale. The engagement of our emotions can be readily illustrated when we picture some of the wide-ranging facial expressions that are elicited by various foods – many of them hard-wired into our brains at birth. Consider the response to the sharpness of a lemon and compare that with the face that is welcoming the smooth wonder of chocolate.',
  'The flavor-sensing system, ever receptive to new combinations, helps to keep our brains active and flexible. It also has the power to shape our desires and ultimately our bodies. On the horizon we have the positive application of neurogastronomy: manipulating flavor to curb our appetites.',
]

const ROBOTS: [string, string][] = [
  [
    'A',
    'At first sight it looked like a typical suburban road accident. A Land Rover approached a Chevy Tahoe estate car that had stopped at a kerb; the Land Rover pulled out and tried to pass the Tahoe just as it started off again. There was a crack of fenders and the sound of paintwork being scraped, the kind of minor mishap that occurs on roads thousands of times every day. Normally drivers get out, gesticulate, exchange insurance details and then drive off. But not on this occasion. No one got out of the cars for the simple reason that they had no humans inside them; the Tahoe and Land Rover were being controlled by computers competing in November’s DARPA (the U.S. Defence Advanced Research Projects Agency) Urban Challenge.',
  ],
  [
    'B',
    'The idea that machines could perform to such standards is startling. Driving is a complex task that takes humans a long time to perfect. Yet here, each car had its on-board computer loaded with a digital map and route plans, and was instructed to negotiate busy roads; differentiate between pedestrians and stationary objects; determine whether other vehicles were parked or moving off; and handle various parking manoeuvres, which robots turn out to be unexpectedly adept at. Even more striking was the fact that the collision between the robot Land Rover, built by researchers at the Massachusetts Institute of Technology, and the Tahoe, fitted out by Cornell University Artificial Intelligence (AI) experts, was the only scrape in the entire competition. Yet only three years earlier, at DARPA’s previous driverless car race, every robot competitor – directed to navigate across a stretch of open desert – either crashed or seized up before getting near the finishing line.',
  ],
  [
    'C',
    'It is a remarkable transition that has clear implications for the car of the future. More importantly, it demonstrates how robotics sciences and Artificial Intelligence have progressed in the past few years – a point stressed by Bill Gates, the Microsoft boss who is a convert to these causes. ‘The robotics industry is developing in much the same way the computer business did 30 years ago,’ he argues. As he points out, electronics companies make toys that mimic pets and children with increasing sophistication. ‘I can envision a future in which robotic devices will become a nearly ubiquitous part of our day-to-day lives,’ says Gates. ‘We may be on the verge of a new era, when the PC will get up off the desktop and allow us to see, hear, touch and manipulate objects in places where we are not physically present.’',
  ],
  [
    'D',
    'What is the potential for robots and computers in the near future? ‘The fact is we still have a way to go before real robots catch up with their science fiction counterparts,’ Gates says. So what are the stumbling blocks? One key difficulty is getting robots to know their place. This has nothing to do with class or etiquette, but concerns the simple issue of positioning. Humans orient themselves with other objects in a room very easily. Robots find the task almost impossible. ‘Even something as simple as telling the difference between an open door and a window can be tricky for a robot,’ says Gates. This has, until recently, reduced robots to fairly static and cumbersome roles.',
  ],
  [
    'E',
    'For a long time, researchers tried to get round the problem by attempting to re-create the visual processing that goes on in the human cortex. However, that challenge has proved to be singularly exacting and complex. So scientists have turned to simpler alternatives: ‘We have become far more pragmatic in our work,’ says Nello Cristianini, Professor of Artificial Intelligence at the University of Bristol in England and associate editor of the Journal of Artificial Intelligence Research. ‘We are no longer trying to re-create human functions. Instead, we are looking for simpler solutions with basic electronic sensors, for example.’ This approach is exemplified by vacuuming robots such as the Electrolux Trilobite. The Trilobite scuttles around homes emitting ultrasound signals to create maps of rooms, which are remembered for future cleaning. Technology like this is now changing the face of robotics, says philosopher Ron Chrisley, director of the Centre for Research in Cognitive Science at the University of Sussex in England.',
  ],
  [
    'F',
    'Last year, a new Hong Kong restaurant, Robot Kitchen, opened with a couple of sensor-laden humanoid machines directing customers to their seats. Each possesses a touch-screen on which orders can be keyed in. The robot then returns with the correct dishes. In Japan, University of Tokyo researchers recently unveiled a kitchen ‘android’ that could wash dishes, pour tea and make a few limited meals. The ultimate aim is to provide robot home helpers for the sick and the elderly, a key concern in a country like Japan where 22 per cent of the population is 65 or older. Over US$1 billion a year is spent on research into robots that will be able to care for the elderly. ‘Robots first learn basic competence – how to move around a house without bumping into things. Then we can think about teaching them how to interact with humans,’ Chrisley said. Machines such as these take researchers into the field of socialised robotics: how to make robots act in a way that does not scare or offend individuals. ‘We need to study how robots should approach people, how they should appear. That is going to be a key area for future research,’ adds Chrisley.',
  ],
]

const HEADINGS = [
  'Tackling the issue using a different approach',
  'A significant improvement on last time',
  'How robots can save human lives',
  'Examples of robots at work',
  'Not what it seemed to be',
  'Why timescales are impossible to predict',
  'The reason why robots rarely move',
  'Following the pattern of an earlier development',
  'The ethical issues of robotics',
]

const CHOICE = [
  'We are constantly required to process a wide range of information to make decisions. Sometimes, these decisions are trivial, such as what marmalade to buy. At other times, the stakes are higher, such as deciding which symptoms to report to the doctor. However, the fact that we are accustomed to processing large amounts of information does not mean that we are better at it (Chabris & Simons, 2009). Our sensory and cognitive systems have systematic ways of failing of which we are often, perhaps blissfully, unaware.',
  'Imagine that you are taking a walk in your local city park when a tourist approaches you asking for directions. During the conversation, two men carrying a door pass between the two of you. If the person asking for directions had changed places with one of the people carrying the door, would you notice? Research suggests that you might not. Harvard psychologists Simons and Levin (1998) conducted a field study using this exact set-up and found that the change in identity went unnoticed by 7 (46.6%) of the 15 participants.',
  'This phenomenon has been termed ‘change blindness’ and refers to the difficulty that observers have in noticing changes to visual scenes (e.g. the person swap), when the changes are accompanied by some other visual disturbance (e.g. the passing of the door).',
  'Over the past decade, the change blindness phenomenon has been replicated many times. Especially noteworthy is an experiment by Davies and Hine (2007) who studied whether change blindness affects eyewitness identification. Specifically, participants were presented with a video enactment of a burglary. In the video, a man entered a house, walking through the different rooms and putting valuables into a knapsack. However, the identity of the burglar changed after the first half of the film while the initial burglar was out of sight. Out of the 80 participants, 49 (61%) did not notice the change of the burglar’s identity, suggesting that change blindness may have serious implications for criminal proceedings.',
  'To most of us, it seems bizarre that people could miss such obvious changes while they are paying active attention. However, to catch those changes, attention must be targeted to the changing feature. In the study described above, participants were likely not to have been expecting the change to happen, and so their attention may have been focused on the valuables the burglar was stealing, rather than the burglar.',
  'Drawing from change blindness research, scientists have come to the conclusion that we perceive the world in much less detail than previously thought (Johansson, Hall, & Sikström, 2008). Rather than monitoring all of the visual details that surround us, we seem to focus our attention only on those features that are currently meaningful or important, ignoring those that are irrelevant to our current needs and goals. Thus at any given time, our representation of the world surrounding us is crude and incomplete, making it possible for changes or manipulations to go undetected (Chabris & Simons, 2010).',
  'Given the difficulty people have in noticing changes to visual stimuli, one may wonder what would happen if these changes concerned the decisions people make. To examine choice blindness, Hall and colleagues (2010) invited supermarket customers to sample two different kinds of jams and teas. After participants had tasted or smelled both samples, they indicated which one they preferred. Subsequently, they were purportedly given another sample of their preferred choice. On half of the trials, however, these were samples of the non-chosen jam or tea. As expected, only about one-third of the participants detected this manipulation. Based on these findings, Hall and colleagues proposed that choice blindness is a phenomenon that occurs not only for choices involving visual material, but also for choices involving gustatory and olfactory information.',
  'Recently, the phenomenon has also been replicated for choices involving auditory stimuli (Sauerland, Sagana, & Otgaar, 2012). Specifically, participants had to listen to three pairs of voices and decide for each pair which voice they found more sympathetic or more criminal. The voice was then presented again; however, the outcome was manipulated for the second voice pair and participants were presented with the non-chosen voice. Replicating the findings by Hall and colleagues, only 29% of the participants detected this change.',
  'Merckelbach, Jelicic, and Pieters (2011) investigated choice blindness for intensity ratings of one’s own psychological symptoms. Their participants had to rate the frequency with which they experienced 90 common symptoms (e.g. anxiety, lack of concentration, stress, headaches etc.) on a 5-point scale. Prior to a follow-up interview, the researchers inflated ratings for two symptoms by two points. For example, when participants had rated their feelings of shyness as 2 (i.e. occasionally), it was changed to 4 (i.e. all the time). This time, more than half (57%) of the 28 participants were blind to the symptom rating escalation and accepted it as their own symptom intensity rating. This demonstrates that blindness is not limited to recent preference selections, but can also occur for intensity and frequency.',
  'Together, these studies suggest that choice blindness can occur in a wide variety of situations and can have serious implications for medical and judicial outcomes. Future research is needed to determine how, in those situations, choice blindness can be avoided.',
]

const TASK1_SAMPLE =
  'The data provides information on average temperatures and annual hours of sunshine in London, New York and Sydney.\n\nThe temperature patterns for London and New York are similar, although New York has warmer summers and colder winters. In both cities, peaks occur in July/August, at 23° in London and 29° in New York. In contrast, Sydney’s hottest weather is in December/January when temperatures average 25°. During this period, New York’s temperatures dip to an average of around 5°, compared with 8° in London. On the other hand, Sydney’s lowest average temperatures in July are just over 15°.\n\nAs far as hours of sunshine are concerned, New York and Sydney have similar averages of 2,535 and 2,473 hours respectively. London, however, has a much lower average of 1,180 hours.\n\nClearly, London is the coldest city and has the fewest hours of sunshine. New York has the hottest summers, but Sydney enjoys the warmest overall climate.'

const TASK2_SAMPLE =
  'Over the past 50 years, people have become used to the idea that they will probably live longer than their grandparents did. However, a longer life is only desirable if you can look after yourself and be independent, otherwise there can be disadvantages for everyone.\n\nIf you walk into a hospital in my country, you are likely to see a lot more elderly people than you did in the past. In fact, this is causing significant problems as there is a shortage of beds. Medical treatment is keeping the elderly alive, but at what cost to others?\n\nOn top of this, one of the biggest medical problems these days is dementia. Even if old people are still fit, they may not be able to look after themselves. They may have to live with their children or be cared for in a home, which can be expensive. Elderly people do not like to be a burden, but their children can feel obliged to care for them.\n\nObviously, not all old people become ill. Those who remain healthy can enjoy a happy old age as long as they have saved enough money. People are much more active in their sixties and seventies than they used to be and this can only be a good thing. They have time to enjoy their retirement and do a range of activities that they could not do when they were at work. They can also help look after their grandchildren, which is a great benefit for working parents.\n\nTo sum up, I believe that we should aim to keep people as healthy as possible so that they can enjoy their old age without having to rely on others. A longer life expectancy is obviously advantageous, but no one wants to live to be 100 if they only cause problems for their family and society.'

const ATTRACTIONS = ['A Aquarium', 'B Crocodile Cave', 'C Penguin Park', 'D Seal Centre', 'E Turtle Town']

export const test2: Unit = {
  id: 'test-2',
  number: 2,
  title: 'Practice Test 2',
  summary: 'A complete Academic test: Listening, Reading, Writing and Speaking, timed like the real exam.',
  skills: ['Listening · 30 min', 'Reading · 60 min', 'Writing · 60 min', 'Speaking · 11–14 min'],
  lessons: [
    {
      id: 't2-listening',
      title: 'Listening',
      minutes: 30,
      exam: { paper: 'listening', minutes: 30 },
      blocks: [
        { type: 'heading', text: 'Section 1 · Questions 1–10' },
        { type: 'audio', track: 43, title: 'Section 1' },
        {
          type: 'quiz',
          quiz: {
            id: 't2-l1',
            title: 'Questions 1–10 · Short story competition',
            instructions: 'Questions 1–6: complete the notes, **NO MORE THAN TWO WORDS AND/OR A NUMBER**. Questions 7–10: complete the sentences, **NO MORE THAN TWO WORDS**.',
            track: 43,
            questions: [
              gap('1', 'Length of story: approximately {{blank}}', ['3,000 words', '3000 words', 'three thousand words']),
              gap('2', 'Story must include: a {{blank}}', ['surprise ending', 'surprising ending']),
              gap('3', 'Minimum age: {{blank}}', ['16', 'sixteen']),
              gap('4', 'Last entry date: 1st {{blank}}', ['August']),
              gap('5', 'Web address: www.{{blank}}.com', ['comp4ss'], 'Spelled out on the recording: C-O-M-P-4-S-S.'),
              gap('6', 'Don’t: {{blank}} the story to the organisers', ['post']),
              gap('7', 'The competition is judged by {{blank}}.', ['famous authors']),
              gap('8', 'The top five stories will be available {{blank}}.', ['online']),
              gap('9', 'The top story will be chosen by the {{blank}}.', ['public']),
              gap('10', 'The first prize is a place at a writers’ workshop in {{blank}}.', ['Spain']),
            ],
          },
        },
        { type: 'heading', text: 'Section 2 · Questions 11–20' },
        { type: 'audio', track: 44, title: 'Section 2' },
        {
          type: 'quiz',
          quiz: {
            id: 't2-l2',
            title: 'Questions 11–20 · Sea Life Centre',
            instructions: 'Questions 11–17: answer with **NO MORE THAN THREE WORDS**. Questions 18–20: what does the guide say about each attraction? Choose **A–E**.',
            track: 44,
            optionBox: { title: 'Attractions', items: ATTRACTIONS },
            questions: [
              gap('11', 'What was the Sea Life Centre previously called? {{blank}}', ['World of Water']),
              gap('12', 'What is the newest attraction called? {{blank}}', ['splash ride', 'the splash ride']),
              gap('13', 'When is the main feeding time? {{blank}}', ['noon', 'at noon', 'midday', 'at midday', '12 o’clock', "12 o'clock", '12 pm', '12pm']),
              gap('14', 'What can you do with a VIP ticket? {{blank}}', ['feed the sharks', 'feed sharks']),
              gap('15', 'What special event will the Sea Life Centre arrange for you? {{blank}}', ['birthday party', 'a birthday party']),
              gap('16', 'Where will the petition for animal conservation be sent to? {{blank}}', ['government', 'the government']),
              gap('17', 'What can you use to test what you have learnt? {{blank}}', ['quiz', 'the quiz', 'a quiz']),
              match('18', 'must not miss', letters(5), 'E'),
              match('19', 'temporarily closed', letters(5), 'C'),
              match('20', 'large queues', letters(5), 'B'),
            ],
          },
        },
        { type: 'heading', text: 'Section 3 · Questions 21–30' },
        { type: 'audio', track: 45, title: 'Section 3' },
        {
          type: 'quiz',
          quiz: {
            id: 't2-l3',
            title: 'Questions 21–30 · Starting university',
            instructions: 'Questions 21–22: choose **TWO** letters. Questions 23–26: complete the summary, **NO MORE THAN TWO WORDS**. Questions 27–30: choose **A, B or C**.',
            track: 45,
            questions: [
              two('21', '**21–22** Which TWO subjects did Martina like best before going to university?', ['Art', 'English', 'French', 'History', 'Science'], [1, 3]),
              gap('23', 'George is studying Mechanical Engineering, which involves several disciplines. He is finding {{blank}} the most difficult.', ['mathematics', 'maths', 'math']),
              gap('24', 'At the moment, his course is mainly {{blank}}.', ['theory', 'theoretical']),
              gap('25', 'He will soon have an assignment which involves a study of {{blank}}.', ['jet engines']),
              gap('26', 'He thinks there are too many {{blank}} and would like less of them.', ['seminars']),
              choice('27', 'Martina thinks the students at her university are', ['sociable.', 'intelligent.', 'energetic.'], 0),
              choice('28', 'George hopes that his tutor will help him', ['lose his shyness.', 'settle into university.', 'get to know his subject better.'], 1),
              choice('29', 'What does Martina know about her first assignment?', ['the topic', 'the length', 'the deadline'], 2),
              choice('30', 'George would like to live', ['in a hall of residence.', 'in a flat on his own.', 'with a host family.'], 2),
            ],
          },
        },
        { type: 'heading', text: 'Section 4 · Questions 31–40' },
        { type: 'audio', track: 46, title: 'Section 4' },
        {
          type: 'quiz',
          quiz: {
            id: 't2-l4',
            title: 'Questions 31–40 · Preparing and giving a presentation',
            instructions: 'Complete the notes. Write **NO MORE THAN TWO WORDS** for each answer.',
            track: 46,
            questions: [
              gap('31', 'Initial thoughts: what the audience need to know · how {{blank}} they will be · how big the audience will be', ['supportive']),
              gap('32', 'Structure: start with information that makes the audience {{blank}}', ['pay attention']),
              gap('33', 'End with {{blank}}', ['next steps']),
              gap('34', 'Design: the presentation needs to be {{blank}}', ['consistent']),
              gap('35', 'Vary content by using a mix of words and {{blank}}', ['graphics']),
              gap('36', 'Voice: vary speed and {{blank}}', ['tone']),
              gap('37', 'Occasionally add {{blank}} for greater impact', ['silence', 'silences', 'a silence']),
              gap('38', 'Do not use {{blank}} (e.g. appears, seems)', ['weak verbs']),
              gap('39', 'When asked a question, first of all you should {{blank}}', ['repeat it']),
              gap('40', 'Minimise interruptions by {{blank}} them', ['predicting']),
            ],
          },
        },
      ],
    },
    {
      id: 't2-reading',
      title: 'Academic Reading',
      minutes: 60,
      exam: { paper: 'reading', minutes: 60, module: 'academic' },
      blocks: [
        {
          type: 'passage',
          passage: {
            id: 't2-p1',
            title: 'Reading Passage 1 · The Flavor of Pleasure',
            subtitle: 'When it comes to celebrating the flavor of food, our mouth gets all the credit. But in truth, it is the nose that knows.',
            paragraphs: FLAVOR.map((text) => ({ text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't2-r1',
            title: 'Questions 1–13',
            instructions: 'Questions 1–9: **NO MORE THAN TWO WORDS** from the text. Questions 10–13: **ONE WORD** from the text.',
            questions: [
              gap('1', 'According to scientists, the term {{blank}} characterises the most critical factor in appreciating flavour.', ['retronasal smell', 'smell']),
              gap('2', '‘Savoury’ is a better-known word for {{blank}}.', ['umami']),
              gap('3', 'The tongue was originally developed to recognise the unpleasant taste of {{blank}}.', ['toxins']),
              gap('4', 'Human nasal cavities recognise {{blank}} much better than external ones.', ['internal scents', 'internal smells']),
              gap('5', 'Gordon Shepherd uses the word ‘neurogastronomy’ to draw together a number of {{blank}} related to the enjoyment of eating.', ['disciplines']),
              gap('6', 'Face recognition: patterns of dark and light are used to put faces together → a {{blank}}', ['spatial map']),
              gap('7', '…the brain identifies faces; facial recognition is key to our enjoyment of {{blank}}', ['social life']),
              gap('8', 'Smell: receptors recognise the {{blank}} in our food', ['air molecules', 'molecules']),
              gap('9', '…the brain identifies {{blank}}; smell is key to our enjoyment of food', ['flavors', 'flavours']),
              gap('10', 'In what form does the brain store ‘odor objects’? {{blank}}', ['memories']),
              gap('11', 'When seeing was difficult, what did we use our sense of smell to find? {{blank}}', ['prey']),
              gap('12', 'Which food item illustrates how flavour and positive emotion are linked? {{blank}}', ['chocolate']),
              gap('13', 'What could be controlled in the future through flavour manipulation? {{blank}}', ['appetites']),
            ],
          },
        },
        {
          type: 'passage',
          passage: {
            id: 't2-p2',
            title: 'Reading Passage 2 · Dawn of the robots',
            subtitle: 'They’re already here – driving cars, vacuuming carpets and feeding hospital patients. They may not be walking, talking, human-like sentient beings, but they are clever… and a little creepy.',
            paragraphs: ROBOTS.map(([label, text]) => ({ label, text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't2-r2',
            title: 'Questions 14–26',
            instructions: 'Questions 14–19: choose the correct heading, **i–ix**, for each paragraph. Questions 20–23: match each statement with the correct person, **A–C** (you may use any letter more than once). Questions 24–26: **NO MORE THAN THREE WORDS** from the text.',
            optionBox: { title: 'People (20–23)', items: ['A Bill Gates', 'B Nello Cristianini', 'C Ron Chrisley'] },
            questions: [
              ...(['v', 'ii', 'viii', 'vii', 'i', 'iv'] as const).map((h, i) =>
                choice(String(14 + i), `Paragraph **${'ABCDEF'[i]}**`, HEADINGS.map((t, j) => `${ROMAN[j]} ${t}`), ROMAN.indexOf(h)),
              ),
              match('20', 'An important concern for scientists is to ensure that robots do not seem frightening.', letters(3), 'C'),
              match('21', 'We have stopped trying to enable robots to perceive objects as humans do.', letters(3), 'B'),
              match('22', 'It will take considerable time for modern robots to match the ones we have created in films and books.', letters(3), 'A'),
              match('23', 'We need to enable robots to move freely before we think about trying to communicate with them.', letters(3), 'C'),
              gap('24', 'DARPA race cars: {{blank}} provides maps and plans for route', ['on-board computer', 'onboard computer', 'its on-board computer']),
              gap('25', 'Electrolux Trilobite: builds an image of a room by sending out {{blank}}', ['ultrasound signals']),
              gap('26', 'Robot Kitchen humanoids: have a {{blank}} to take orders', ['touch-screen', 'touchscreen', 'touch screen']),
            ],
          },
        },
        {
          type: 'passage',
          passage: {
            id: 't2-p3',
            title: 'Reading Passage 3 · It’s your choice! – Or is it really?',
            subtitle: 'As we move from the industrial age to the information age, societal demands on our mental capabilities are no less taxing…',
            paragraphs: CHOICE.map((text) => ({ text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't2-r3',
            title: 'Questions 27–40',
            instructions: 'Questions 27–31: YES, NO or NOT GIVEN? Questions 32–36: complete the table, **NO MORE THAN TWO WORDS** from the text. Questions 37–40: choose **TWO** letters for each.',
            questions: [
              yng('27', 'Doctors make decisions according to the symptoms that a patient describes.', 2),
              yng('28', 'Our ability to deal with a lot of input material has improved over time.', 1, 'Being used to it “does not mean that we are better at it”.'),
              yng('29', 'We tend to know when we have made an error of judgement.', 1, 'We are “often, perhaps blissfully, unaware”.'),
              yng('30', 'A legal trial could be significantly affected by change blindness.', 0, '“…serious implications for criminal proceedings.”'),
              yng('31', 'Scientists have concluded that we try to take in as much detail as possible from our surroundings.', 1, 'We perceive the world “in much less detail than previously thought”.'),
              gap('32', 'Simons & Levin, 1998 · purpose: to illustrate change blindness caused by a {{blank}} such as an object', ['visual disturbance']),
              gap('33', 'Situation for participants: giving {{blank}} to a stranger', ['directions', 'some directions']),
              gap('34', 'Focus of participants’ attention: the movement of a {{blank}}', ['door', 'a door', 'the door']),
              gap('35', 'Davies & Hine, 2007 · purpose: to assess the impact of change blindness on the {{blank}} by eyewitnesses', ['identification']),
              gap('36', 'Focus of participants’ attention: the collection of {{blank}}', ['valuables', 'the valuables', 'some valuables']),
              two(
                '37',
                '**37–38** Which TWO statements are true for both the supermarket and voice experiments?',
                ['The researchers focused on non-visual material.', 'The participants were asked to explain their preferences.', 'Some of the choices made by participants were altered.', 'The participants were influenced by each other’s choices.', 'Percentage results were surprisingly low.'],
                [0, 2],
              ),
              two(
                '39',
                '**39–40** Which TWO statements are true for the experiment by Merckelbach, Jelicic and Pieters?',
                ['The participants had to select their two most common symptoms.', 'The participants gave each symptom a 1–5 rating.', 'Shyness proved to be the most highly rated symptom.', 'The participants changed their minds about some of their ratings.', 'The researchers focused on the strength and regularity of symptoms.'],
                [1, 4],
              ),
            ],
          },
        },
      ],
    },
    {
      id: 't2-writing',
      title: 'Academic Writing',
      minutes: 60,
      blocks: [
        { type: 'text', md: 'Do both tasks in **60 minutes**: about 20 minutes on Task 1 and 40 on Task 2.' },
        {
          type: 'chart',
          chart: {
            kind: 'line',
            title: 'Average monthly temperatures (°C)',
            x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            series: [
              { name: 'London', values: [8, 9, 11, 14, 18, 21, 23, 23, 20, 15, 11, 8] },
              { name: 'New York', values: [4, 5, 8, 15, 21, 26, 29, 28, 25, 19, 12, 5] },
              { name: 'Sydney', values: [26, 26, 25, 22, 19, 17, 16, 18, 20, 22, 24, 25] },
            ],
            yMax: 35,
            yStep: 5,
            unit: '°',
          },
        },
        { type: 'table', caption: 'Total annual hours of sunshine', head: ['City', 'Hours'], rows: [['London', '1,180'], ['New York', '2,535'], ['Sydney', '2,473']] },
        {
          type: 'write',
          task: {
            id: 't2-task1',
            title: 'Writing Task 1',
            prompt:
              '**The graph and table above show the average monthly temperatures and the average number of hours of sunshine per year in three major cities.**\n\nSummarise the information by selecting and reporting the main features and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: TASK1_SAMPLE,
          },
        },
        {
          type: 'write',
          task: {
            id: 't2-task2',
            title: 'Writing Task 2',
            prompt:
              '**One of the consequences of improved medical care is that people are living longer and life expectancy is increasing.**\n\nDo you think the advantages of this development outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
            minWords: 250,
            minutes: 40,
            criteria: 'task2',
            model: TASK2_SAMPLE,
          },
        },
      ],
    },
    {
      id: 't2-speaking',
      title: 'Speaking',
      minutes: 15,
      blocks: [
        {
          type: 'speak',
          task: {
            id: 't2-s1',
            title: 'Part 1 · Familiar topics',
            part: 1,
            prompt:
              '**Home town**\n1. Is your home town a good place to live? *[Why? / Why not?]*\n2. What sort of jobs do people do in your home town?\n3. In which part of your home town do most people live?\n4. Where did you play in your home town when you were a child?\n\n**Films**\n5. How often do you go to the cinema?\n6. Do you prefer to watch a film at the cinema or at home? *[Why?]*\n7. Which film from your childhood do you remember most? *[Why?]*\n8. What’s your favourite film now? *[Why?]*',
            talkSeconds: 270,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't2-s2',
            title: 'Part 2 · Task card',
            part: 2,
            prompt:
              '**Describe an interesting place that you have visited as a tourist.**\n\nYou should say:\n- where this place is\n- why you went there\n- what you did there\n\nand explain why you thought this place was so interesting.',
            prepSeconds: 60,
            talkSeconds: 120,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't2-s3',
            title: 'Part 3 · Discussion',
            part: 3,
            prompt:
              '**Places that tourists visit**\n1. What areas of a town or city do tourists often like to visit?\n2. How important is it for local governments to look after popular tourist attractions?\n3. Should people pay to visit attractions such as museums and galleries? *[Why? / Why not?]*\n\n**Being a tourist**\n4. How should tourists behave when they are in a different country?\n5. What can local people do to help tourists enjoy their visit?\n6. What can tourists learn from visiting new places?',
            talkSeconds: 270,
          },
        },
      ],
    },
  ],
}
