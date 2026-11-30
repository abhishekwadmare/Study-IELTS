import type { Question, Unit } from '../types'

const letters = ['A', 'B', 'C', 'D', 'E']
const synonyms: [string, number][] = [
  ['a price', 3],
  ['a location', 4],
  ['funding', 0],
  ['dangerous', 5],
  ['a solution', 7],
  ['to transport', 1],
  ['disadvantage', 2],
  ['an effect', 6],
]

export const unit3: Unit = {
  id: 'listening-3',
  number: 3,
  title: 'Recognising paraphrase',
  summary: 'Spot the distractors, hear the same idea in different words, and pick the right options from a list.',
  skills: ['Identifying distractors', 'Recognising paraphrase', 'Selecting from a list', 'Sentence completion'],
  lessons: [
    {
      id: 'l3-1',
      title: 'Identifying distractors',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: '**Distractors** are wrong answers that you *also hear* in the recording. For most questions you will hear two or more possible answers, but only one is correct. Spotting distractors shows you really understood what was said.',
        },
        { type: 'tip', kind: 'test', md: 'Expect to hear **more than one possible answer** for most questions. Keep listening until the speakers confirm or reject an idea.' },
        { type: 'audio', track: 13, title: 'Extracts from Sections 1–4' },
        {
          type: 'quiz',
          quiz: {
            id: 'l3-1.1',
            title: '1.1 Answer the questions',
            instructions: 'Write ONE WORD AND/OR A NUMBER.',
            track: 13,
            questions: [
              { kind: 'gap', id: '1', prompt: 'What date will they leave? {{blank}}', accept: ['18th July', '18 July', 'July 18th', 'July 18', '18th'], explain: 'The wedding is on the 21st; the 19th is a special dinner, so they fly on the 18th.' },
              { kind: 'gap', id: '2', prompt: 'What day will the tour visit a farm? {{blank}}', accept: ['Wednesday'], explain: 'Tuesday = market, Thursday = relax, Friday = leave.' },
              { kind: 'gap', id: '3', prompt: 'The students decide to do a project about {{blank}}', accept: ['recycling'], explain: '“Environment” is too broad; other groups are doing pollution.' },
              { kind: 'gap', id: '4', prompt: 'Problems: poor weather; a lack of {{blank}}', accept: ['funds', 'funding', 'money'], explain: 'They had the right equipment and many volunteers, but ran out of funds.' },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**1.2** Listen again. Write down every possible answer you hear for each question and cross out the wrong ones. These are the distractors.',
          model: '1 19th, 20th, 21st\n2 Tuesday, Thursday, Friday\n3 environment, pollution\n4 equipment, volunteers',
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'When you do the Practice Tests, try writing down **each possible answer** and crossing out the wrong ones as you listen. It trains your concentration (though you may not have time for this in the real exam).',
        },
        {
          type: 'transcript',
          track: 13,
          md: '**1** A: Right so, you need to book some flights, is that right? B: Yes, for me and my family. We’re going to Scotland for my sister’s wedding. A: Oh, lovely! When’s the wedding? B: It’s on 21st July. A: That should be wonderful, but I assume you’ll want to fly in earlier? What about the 20th or even the 19th? B: It will have to be the 18th. I’ve actually got to attend a special dinner on the 19th.\n\n**2** Welcome aboard, everyone! I hope you’ll enjoy your stay with us and get a lovely glimpse of country life. We’re going to a wonderful market on Tuesday morning; I’m sure you’ll love that with all the local farm produce on sale. Then on the Wednesday you’ll get to see where all that lovely produce comes from, as John Smith, a local farmer, has invited us to see him at work. On Thursday, you’ll have a day to relax before we leave on Friday.\n\n**3** A: So, what topic are we going to choose for our project? It’s due in three weeks. B: I know, it’s not a lot of time. I was going to suggest we do one on the environment. A: But that’s so broad a topic. We should try to narrow it down. What about recycling? B: That’s a good idea, there’s a lot of information and I think the other groups are concentrating on pollution. So this would be nice and different.\n\n**4** We encountered quite a few problems during our research. Firstly, the weather was horrendous and made our work conditions very difficult indeed. Luckily, we had the right equipment to deal with that, and could carry on regardless. Unfortunately though, in spite of having so many volunteers, we did run out of funds halfway through the project. So, we were forced to postpone the second half of our trip.',
        },
      ],
    },
    {
      id: 'l3-2',
      title: 'Recognising paraphrase',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'Speakers often use **different words** from the questions. You might hear a **synonym** (a word with a similar meaning), or a whole idea expressed in a different way. This is called **paraphrase**, and it is the key skill in IELTS Listening.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l3-2.1',
            title: '2.1 Match the synonyms',
            optionBox: { items: ['a money', 'b to carry', 'c a drawback', 'd a fee', 'e a place', 'f risky', 'g an impact', 'h an answer'] },
            questions: synonyms.map(([w, a], i): Question => ({
              kind: 'match',
              id: String(i + 1),
              prompt: `${i + 1} **${w}**`,
              options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'],
              answer: a,
            })),
          },
        },
        { type: 'audio', track: 14, title: 'Extracts from each Listening section' },
        {
          type: 'quiz',
          quiz: {
            id: 'l3-2.2',
            title: '2.2 Choose the correct answer',
            track: 14,
            questions: [
              { kind: 'choice', id: '1', prompt: 'What do they decide to organise first?', options: ['a place to stay', 'their airfares', 'car hire'], answer: 0, explain: '“Hotels will all get booked up… let’s sort that out straight away.”' },
              { kind: 'choice', id: '2', prompt: 'What change will they make in the garden?', options: ['improve the shade', 'remove plants', 'add a water feature'], answer: 0, explain: 'Plants struggle in the harsh sun, so they will plant trees.' },
              { kind: 'choice', id: '3', prompt: 'What do the students agree they need to do with their project?', options: ['do more research', 'make some cuts', 'add some visual effects'], answer: 2, explain: '“Include some of those nice graphics.”' },
              {
                kind: 'choice',
                id: '4',
                prompt: 'The scientists are studying',
                options: ['how snow forms in different conditions.', 'the effect that snow has on our climate.', 'the effect different clouds have on snow.'],
                answer: 1,
                explain: '“How snow… influences our weather patterns.”',
              },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**2.3** Listen again. For each option, write the paraphrase you heard, then explain why the wrong options are wrong.',
          model:
            '**1** A place to stay = accommodation / hotel ✓ · B airfares = flights → they’ll book them in the morning · C car hire = transport → they’ll borrow a car\n**2** A improve the shade = plant trees ✓ · B remove plants = take out → they don’t want to · C add a water feature = pond → they already have one\n**3** A do more research = find information → they have plenty · B make some cuts = reduce any of it → not at all · C add visual effects = include graphics ✓\n**4** A how snow forms = the process of how snow is created → they already know this · B the effect snow has on climate = influences weather patterns ✓ · C effect of clouds on snow = impact → they want the opposite: how snow affects clouds',
        },
        {
          type: 'transcript',
          track: 14,
          md: '**1** A: We really need to organise our trip, you know. B: I know, I was thinking the same. We need to arrange accommodation and flights. A: And we’ll need transport while we’re there — we could hire a car? B: My dad said we could borrow his. A: Well, that’s one less thing to worry about. B: I’m a bit worried that hotels will all get booked up. A: OK, let’s sort that out straight away. B: Yes, then I can contact the travel agent and book our flights in the morning. A: Great.\n\n**2** I just wanted to tell you about some of the recent changes we’ve made to the garden at the back of the complex, which we all have access to. As you know, there are some attractive and well-established plants in there and we didn’t want to take any of these out. But many of these are struggling in the harsh sun, which falls directly on that area. To solve this we’re going to plant trees along the western edge of the garden, just near the pond. This should also become a very pleasant place to sit and watch the ducks in the water.\n\n**3** A: It’s nearly there. I think we’ve found plenty of information. B: Yes, lots, in fact do you think we need to reduce any of it? A: Not at all, in fact I was thinking we could try and include some of those nice graphics you found. B: OK, it would certainly make it look a bit more interesting.\n\n**4** Studying ice cores in the South Pole can tell us a lot about the past climate, which, in turn, can help us understand how today’s climate is changing. My particular area of study is snow. While we scientists understand the process of how snow is created, very little is known about how snow interacts with the atmosphere and influences our weather patterns. One of the things we’re trying to do is to link what we already know about meteorology and clouds and determine the impact that snow has on that.',
        },
      ],
    },
    {
      id: 'l3-3',
      title: 'Selecting from a list',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'Sometimes you choose **two or three answers from a longer list**. *Every* idea in the list is mentioned, but only some are correct. Before you listen, **underline the key words**: the words in the question, and the words that make each option different.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Questions follow the **order of the recording**, but the options in a list are in **random order**. Watch for **negatives** (*isn’t, can’t*) and **adjectives**, and check what the question asks for (problems? advantages? how many?).',
        },
        {
          type: 'reflect',
          prompt: '**3.1** *What TWO disadvantages of the new mobile phone does the speaker mention?*\n\nA it isn’t very user-friendly · B it is very expensive · C it can’t take photographs · D it has a short battery life · E it is quite big\n\nWhich words would you underline before listening?',
          model: '**TWO disadvantages**, then in each option: **isn’t user-friendly**, **expensive**, **can’t take photographs**, **short battery life**, **quite big**.',
        },
        { type: 'audio', track: 15, title: 'Technology review' },
        {
          type: 'quiz',
          quiz: {
            id: 'l3-3.2',
            title: '3.2 In what order are the ideas mentioned?',
            instructions: 'Don’t answer the question yet. Just follow the list. Remember the ideas are paraphrased.',
            track: 15,
            optionBox: {
              items: ['A it isn’t very user-friendly', 'B it is very expensive', 'C it can’t take photographs', 'D it has a short battery life', 'E it is quite big'],
            },
            questions: [4, 2, 3, 0, 1].map((a, i): Question => ({ kind: 'match', id: String(i + 1), prompt: `Mentioned ${['first', 'second', 'third', 'fourth', 'fifth'][i]}`, options: letters, answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l3-3.3',
            title: '3.3 Which TWO disadvantages does the speaker mention?',
            track: 15,
            questions: [
              {
                kind: 'multi',
                id: '1',
                prompt: 'Choose **TWO** answers.',
                options: ['it isn’t very user-friendly', 'it is very expensive', 'it can’t take photographs', 'it has a short battery life', 'it is quite big'],
                answer: [1, 3],
                explain: 'A ✗ it’s “extremely easy to use” · C ✗ it takes better photos · E ✗ the bigger screen isn’t a disadvantage, it still fits in your pocket.',
              },
            ],
          },
        },
        {
          type: 'transcript',
          track: 15,
          md: 'In today’s show I’m going to be looking at what’s new in technology this week. And I’d like to start by looking at the much-awaited OP56 mobile phone from technology giants Optiware. It has some amazing features. The first thing you notice is how much slimmer and lighter it is compared to the heavier older models. It’s incredible considering that they have actually increased the screen size on this one, though it still fits neatly into your pocket. They’ve also improved the camera and you’ll find you can take much better quality photos on this model. This has an impact on the battery though, as it takes a lot of power and I found it didn’t run for very long before needing to be recharged. Despite all its amazing features, it’s extremely easy to use, but I do have to say that it is overpriced, and will be beyond the budget of most people shopping for a new phone.',
        },
      ],
    },
  ],
}
