import type { Question, Unit } from '../types'

const syn: [string, number][] = [
  ['results', 3],
  ['definition', 5],
  ['challenges', 7],
  ['history', 0],
  ['advantages', 1],
  ['disadvantages', 6],
  ['answers', 2],
  ['summarise', 4],
]

export const unit8: Unit = {
  id: 'listening-8',
  number: 8,
  title: 'Contrasting ideas',
  summary: 'Use signposting words, compare and contrast ideas in a table, and let note headings guide you through a lecture.',
  skills: ['Signposting words', 'Comparing and contrasting', 'Using notes to follow a talk', 'Table and notes completion'],
  lessons: [
    {
      id: 'l8-1',
      title: 'Signposting words',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'In **Section 4** you hear a talk on an academic subject. Speakers use **signposting words** to move from one topic to the next and connect their ideas: *first of all… let’s move on to… finally…*',
        },
        { type: 'tip', kind: 'test', md: 'A **shift in topic** usually means it’s time for the **next question**. Use signposting words, and the headings in the notes, to keep your place.' },
        { type: 'audio', track: 31, title: 'Six extracts from Section 4 talks' },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-1.1',
            title: '1.1 Complete the extracts',
            track: 31,
            questions: [
              { kind: 'gap', id: '1', prompt: 'OK, {{blank}} the late 19th century, when a great deal of changes were taking place.', accept: ["let's move on to", 'lets move on to'] },
              { kind: 'gap', id: '2', prompt: 'Now, {{blank}}, I wanted to give you some background information.', accept: ['first of all'] },
              { kind: 'gap', id: '3', prompt: 'So, {{blank}} some possible reasons for this.', accept: ["let's have a look at", 'lets have a look at'] },
              { kind: 'gap', id: '4', prompt: '{{blank}}, I’d like to talk about some future projects.', accept: ['And finally', 'finally'] },
              { kind: 'gap', id: '5', prompt: 'So, {{blank}} did we reach?', accept: ['what conclusions'] },
              { kind: 'gap', id: '6', prompt: '{{blank}} what this machine can do.', accept: ["I'll begin by explaining", 'I will begin by explaining'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-1.2',
            title: '1.2 What is each signpost used for?',
            questions: [
              ['1', 'let’s move on to…', 1],
              ['2', 'first of all…', 0],
              ['3', 'let’s have a look at…', 1],
              ['4', 'And finally…', 2],
              ['5', 'what conclusions did we reach?', 2],
              ['6', 'I’ll begin by explaining…', 0],
            ].map(([id, p, a]): Question => ({
              kind: 'choice',
              id: id as string,
              prompt: `${id} *${p}*`,
              options: ['to start off a topic', 'to change to a new topic', 'to finish off a topic'],
              answer: a as number,
            })),
          },
        },
        { type: 'tip', kind: 'test', md: 'Remember, you may hear **synonyms** of the words on the question paper.' },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-1.3',
            title: '1.3 Match the synonyms',
            optionBox: { items: ['A background', 'B benefits', 'C solutions', 'D findings', 'E conclude', 'F meaning', 'G drawbacks', 'H problems'] },
            questions: syn.map(([w, a], i): Question => ({ kind: 'match', id: String(i + 1), prompt: `${i + 1} **${w}**`, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
          },
        },
      ],
    },
    {
      id: 'l8-2',
      title: 'Comparing and contrasting ideas',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'Some talks **compare or contrast** several things: what is the same, and what is different. This information is often organised as a **table** for you to complete.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'A table is always read **from left to right**, and the examples are described **in order**. Check the **title** and **column headings**: they tell you exactly what to listen for.',
        },
        {
          type: 'table',
          caption: 'Plants that changed the world',
          head: ['Plant', 'Origins', 'Positives', 'Negatives'],
          rows: [
            ['potatoes', 'Central and South America. Brought to **(1)**…… by the Spaniards in the 16th century', 'It led to: changes in **(2)**……; people moving to another country to find new **(3)**……', 'In Ireland, the **(4)**…… became dependent on potatoes. Disease led to mass **(5)**……'],
            ['tobacco', 'The Americas', 'Played an important role in US history. Known as the first **(6)**…… crop in the US', 'Led to increases in slavery. Became a cause for **(7)**……'],
            ['**(8)**……', 'China', 'Helped bring about independence in the US', 'The **(9)**…… imposed on it became a key event in the American Revolution'],
            ['White Mulberry', 'China', 'It started **(10)**…… between East and West', 'It led to increases in the spread of disease'],
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-2.1',
            title: '2.1 Study the table first',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which of the following do you think you will hear?',
                options: [
                  'the names of all the plants, then all their origins, then all the positives and negatives',
                  'a full description of one plant that refers to the other plants too',
                  'a complete analysis of one plant at a time: origins, then positives and negatives',
                ],
                answer: 2,
              },
              { kind: 'choice', id: '2', prompt: 'What type of information do you need for Question 1?', options: ['a place', 'a date', 'a person'], answer: 0 },
              { kind: 'choice', id: '3', prompt: 'Which column focuses on the benefits?', options: ['the second column', 'the third column', 'the last column'], answer: 1 },
              { kind: 'choice', id: '4', prompt: 'Which column focuses on the drawbacks?', options: ['the second column', 'the third column', 'the last column'], answer: 2 },
              { kind: 'choice', id: '5', prompt: 'What do you need to listen for in Question 8?', options: ['the name of a plant', 'a country', 'a number'], answer: 0 },
            ],
          },
        },
        { type: 'audio', track: 32, title: 'Plants that changed the world' },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-2.2',
            title: '2.2 Complete the table',
            instructions: 'Write ONE WORD ONLY for each answer.',
            track: 32,
            questions: [
              { kind: 'gap', id: '1', prompt: '1 Brought to {{blank}} by the Spaniards', accept: ['Europe'] },
              { kind: 'gap', id: '2', prompt: '2 changes in {{blank}}', accept: ['diet', 'diets'] },
              { kind: 'gap', id: '3', prompt: '3 moving to another country to find new {{blank}}', accept: ['lives'] },
              { kind: 'gap', id: '4', prompt: '4 In Ireland, the {{blank}} became dependent on potatoes', accept: ['poor'] },
              { kind: 'gap', id: '5', prompt: '5 Disease led to mass {{blank}}', accept: ['starvation'] },
              { kind: 'gap', id: '6', prompt: '6 the first {{blank}} crop in the US', accept: ['cash'] },
              { kind: 'gap', id: '7', prompt: '7 Became a cause for {{blank}}', accept: ['war'] },
              { kind: 'gap', id: '8', prompt: '8 Plant: {{blank}}', accept: ['tea'] },
              { kind: 'gap', id: '9', prompt: '9 The {{blank}} imposed on it…', accept: ['tax', 'taxes'] },
              { kind: 'gap', id: '10', prompt: '10 It started {{blank}} between East and West', accept: ['trade'] },
            ],
          },
        },
        {
          type: 'transcript',
          track: 32,
          md: 'In my talk today, I’m going to be looking at plants that have had an impact on our world and our history. Let’s start with the potato. It was originally one of the staple foods of Central and South America and when Spanish explorers travelled to the Americas some time in the 16th century the potato found its way into Europe. This had several important consequences. In particular, it almost totally altered people’s diet in many European countries. The potato is also believed to have been responsible for the start of a new trend — that of migrating to America. So you could say that the humble potato actually allowed many people to change their lives.\n\nHowever, there were also problems associated with this crop. Largely in Ireland, where the poor were very much reliant on the success of the crops. Sadly, a disease in the crop spread rapidly across the country and led to widespread potato crop failures in the mid-1800s. This meant that millions died from starvation as a result.\n\nLet’s move on to look at another plant from the same part of the world, the tobacco plant. This originated in the Americas and had an enormous influence on the way North America developed in the 1800s. It’s famed for being the original cash crop there and for funding a great deal of the development that occurred during this time. On the downside, the success of this crop resulted in a greater demand for slaves to work the crops and this eventually led to war breaking out between the Northern States and those in the South.\n\nNow, the next plant I’d like to mention is one known and used all around the world. Tea. It originated in China and in terms of its historical significance it played a large part in the US independence from Great Britain. This came about because the British government declared that the colonies had to pay a tax on the produce brought into America. It was because of the protest against these taxes that the American Revolution came about.\n\nThe final plant I’ll look at today is the White Mulberry. Again it originated in China and had an enormous influence on development in this part of the world, in particular in establishing trade between the East and the West. Sadly, the increase in trade brought with it the spread of disease and weapons.',
        },
      ],
    },
    {
      id: 'l8-3',
      title: 'Using notes to follow a talk',
      minutes: 15,
      blocks: [
        { type: 'text', md: 'The **headings in a set of notes** guide you through a talk, just like table headings do. Here the notes are organised by **date**, so listen for each date to know where you are.' },
        {
          type: 'keypoints',
          title: 'Plants that changed the world: the notes',
          items: [
            '**Prehistory: flowering plants**: arrived about 130 million years ago; became an essential source of **(1)**……',
            '**2737 BC: tea**: discovered in China; led to financial problems in Britain: a Chinese ruler insisted all tea was paid for with **(2)**……, which had to be sourced from other countries',
            '**202 BC: White Mulberry**: essential in the production of **(3)**……; trade routes led to the spread of different **(4)**…… but also made more people ill, and spread dangerous products (e.g. **(5)**……)',
            '**16th century: the potato**: brought to Europe by the **(6)**……; cheap and contained lots of **(7)**……; helped prevent one specific **(8)**……; 1845–1849 crop failure led to a million deaths in Ireland and the **(9)**…… of another million people',
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-3.1',
            title: '3.1 Before you listen',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'How is the information organised differently from the table in 2.1?',
                options: ['Chronologically (by date), taking a historical view', 'Alphabetically by plant', 'By country of origin'],
                answer: 0,
                explain: 'So you can listen for the dates to follow the talk.',
              },
              { kind: 'choice', id: '3', prompt: 'Which new topic was not in the table?', options: ['prehistory (flowering plants)', 'tobacco', 'tea'], answer: 0 },
              { kind: 'choice', id: '4', prompt: 'For which question do you need to write a nationality?', options: ['Question 2', 'Question 6', 'Question 9'], answer: 1 },
            ],
          },
        },
        { type: 'audio', track: 33, title: 'Lecture: plants in our history' },
        {
          type: 'quiz',
          quiz: {
            id: 'l8-3.2',
            title: '3.2 Complete the notes',
            instructions: 'Write ONE WORD ONLY for each answer.',
            track: 33,
            questions: [
              { kind: 'gap', id: '1', prompt: '1 became an essential source of {{blank}}', accept: ['food'] },
              { kind: 'gap', id: '2', prompt: '2 all tea was paid for with {{blank}}', accept: ['silver'] },
              { kind: 'gap', id: '3', prompt: '3 essential in the production of {{blank}}', accept: ['silk'] },
              { kind: 'gap', id: '4', prompt: '4 trade routes led to the spread of different {{blank}}', accept: ['religions'] },
              { kind: 'gap', id: '5', prompt: '5 dangerous products (e.g. {{blank}})', accept: ['gunpowder'] },
              { kind: 'gap', id: '6', prompt: '6 brought to Europe by the {{blank}}', accept: ['Spanish', 'Spaniards'] },
              { kind: 'gap', id: '7', prompt: '7 cheap and contained lots of {{blank}}', accept: ['vitamins'] },
              { kind: 'gap', id: '8', prompt: '8 helped prevent one specific {{blank}}', accept: ['disease'] },
              { kind: 'gap', id: '9', prompt: '9 a million deaths in Ireland and the {{blank}} of another million people', accept: ['emigration'] },
            ],
          },
        },
        { type: 'tip', kind: 'study', md: '**3.3** Listen once more with the notes in front of you. Notice how each **date** in the notes signals the start of a new section of the lecture.' },
        {
          type: 'transcript',
          track: 33,
          md: 'In today’s lecture, I’m going to talk about the part that plants have played in our history, something most of us probably never give any thought to. Flowers began changing the way the world looked almost as soon as they appeared on Earth about 130 million years ago. That’s relatively recent in geologic time: if all Earth’s history were compressed into an hour, flowering plants would exist for only the last 90 seconds. Without those flowering plants, it’s likely we wouldn’t be here. They are fundamental to our existence, forming a vital part of our food supplies.\n\nIf we look further on in time, to the year 2737 BC, we arrive at the discovery of tea by a Chinese emperor, when a leaf fell into a cup of hot water. This discovery eventually played a very important part in the history of China, the USA and the UK. For Britain, where demand for tea was high, there were financial implications when a Chinese emperor declared that it could only be bought with silver, which they were then forced to find overseas.\n\nA second influential plant emerged around 202 BC in the form of the White Mulberry. It became extremely sought after and it remained so until 220 AD because white mulberries provide food for the worm that creates silk. This luxurious material was responsible for establishing extremely valuable trade routes. And it was along these same routes that different religions made their way around the world. But, unfortunately, they also caused the spread of previously unknown diseases, as well as weapons of war such as gunpowder.\n\nFinally, moving into more recent history, we come to the 16th century and the potato. It originated in Central America but it was the Spanish who introduced it to the European diet. There, it quickly became popular because not only did it cost little to grow, but it was also a food source that was rich in vitamins. So much so that its arrival has been credited with ridding Britain of a disease known as scurvy. However, it is perhaps more famous now for the potato famines of the mid-1800s in Ireland. The Irish people were so dependent on the crop that its widespread failure over this period caused the deaths of over a million people and the emigration of a further million to mainland Britain, Canada and the US.',
        },
        {
          type: 'tip',
          kind: 'note',
          md: '🎉 **That’s the whole Listening course!** Next up: the Practice Tests will put all eight skills together under real exam timing.',
        },
      ],
    },
  ],
}
