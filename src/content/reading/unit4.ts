import type { Passage, Question, Unit } from '../types'

const AE = ['A', 'B', 'C', 'D', 'E']

const gecko: Passage = {
  id: 'gecko',
  title: 'How geckos cope with wet feet',
  paragraphs: [
    {
      label: 'A',
      text: 'Geckos are remarkable little lizards, clinging to almost any dry surface, and Alyssa Stark, from the University of Akron, US, explains that they appear to be equally happy scampering through tropical rainforest canopies as they are in urban settings. ‘A lot of gecko studies look at the very small adhesive structures on their toes to understand how the system works at the most basic level,’ says Stark. She adds that the animals grip surfaces with microscopic hairs on the soles of their feet, which make close enough contact to be attracted to the surface by the minute forces between atoms.',
    },
    {
      label: 'B',
      text: 'However, she and her colleagues Timothy Sullivan and Peter Niewiarowski were curious about how the lizards cope on surfaces in their natural habitat. Explaining that previous studies had focused on the reptiles clinging to artificial dry surfaces, Stark says ‘We know they are in tropical environments that probably have a lot of rain and geckos don’t suddenly fall out of the trees when it’s wet.’ Yet, the animals do seem to have trouble getting a grip on smooth, wet, artificial surfaces, sliding down wet vertical glass after several steps. The team decided to find out how geckos with wet feet cope on both wet and dry surfaces.',
    },
    {
      label: 'C',
      text: 'First, they had to find out how well their geckos clung onto glass with dry feet. Fitting a tiny harness around the lizard’s pelvis and gently lowering the animal onto a plate of smooth glass, Stark and Sullivan allowed the animal to become well attached before connecting the harness to a tiny motor and gently pulling the lizard until it came unstuck. The geckos hung on tenaciously, and only came unstuck at forces of around 20N — about 20 times their own body weight. ‘In my view, the gecko attachment system is over-designed,’ says Stark.',
    },
    {
      label: 'D',
      text: 'Next, the trio sprayed the glass plate with a mist of water and re-tested the lizards, but this time the animals had problems holding tight. The droplets were interfering with the lizards’ attachment mechanism, but it wasn’t clear how. And when the team immersed the geckos in a bath of room-temperature water with a smooth glass bottom, the animals were completely unable to anchor themselves to the smooth surface. ‘The toes are super-hydrophobic,’ (i.e. water repellent) explains Stark, who could see a silvery bubble of air around their toes. But, they were unable to displace the water around their feet to make the tight contact that usually keeps the geckos in place.',
    },
    {
      label: 'E',
      text: 'Then the team tested the lizard’s adhesive forces on the dry surface when their feet had been soaking for 90 minutes, and found that the lizards could barely hold on, detaching when they were pulled with a force roughly equalling their own weight. ‘That might be the sliding behaviour that we see when the geckos climb vertically up misted glass,’ says Stark. So, geckos climbing on wet surfaces with damp feet are constantly on the verge of slipping and Stark adds that when the soggy lizards were faced with the misted and immersed horizontal surfaces, they slipped as soon as the rig started pulling. Therefore geckos can walk on wet surfaces, as long as their feet are reasonably dry. However, as soon as their feet get wet, they are barely able to hang on, and the team is keen to understand how long it takes geckos to recover from a drenching.',
    },
  ],
}

const extracts: [string, string][] = [
  ['A', 'Water is forced at pressure through a narrow pipe. The water hits the top of the water wheel, causing it to turn.'],
  ['B', 'The water is warm thanks to a natural hot spring beneath the riverbed.'],
  ['C', 'Our study looked at the surrounding environment while previous researchers have concentrated on diet.'],
  ['D', 'We achieved this by weighing the animals both before and after periods of exercise.'],
  ['E', 'They live in dark, humid areas and so tend to be found in and around tropical rainforests.'],
  ['F', 'A month later, we were able to test it again and the results showed a significant change in temperature when the insulation was used.'],
  ['G', 'After ten years, they gave up. The experiment had failed and, as a result, the public grew angry at the waste of public funds.'],
  ['H', 'It takes 35 days for the chick to leave the nest and fly.'],
]

export const unit4: Unit = {
  id: 'reading-4',
  number: 4,
  title: 'Locating and matching information',
  summary: 'Recognise types of information, find which paragraph contains each one, and match sentence endings.',
  skills: ['Types of information', 'Matching information', 'Connecting ideas', 'Matching sentence endings'],
  lessons: [
    {
      id: 'r4-1',
      title: 'Identifying types of information',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'In **matching information** tasks you find an idea in the text and match it to a phrase that **describes it**: *a reason, a method, a finding, a description…* You’re looking for a **whole idea**, not individual words.',
        },
        {
          type: 'passage',
          passage: {
            id: 'meerkats',
            title: 'Meerkats (two extracts)',
            paragraphs: [
              { label: 'A', text: 'Meerkats devote a significant part of their day to foraging for food with their sensitive noses. When they find it, they eat on the spot. Primarily, meerkats are insectivores, which means their diet is mainly made up of insects.' },
              { label: 'B', text: 'These animals are transient by nature and **move if their food is in short supply or if they’re forced out by a stronger gang**. The group’s dominant male, the alpha male, marks the group’s territory to protect the boundary from rivals and predators.' },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-1.1',
            title: '1.1–1.2 Types of information',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'What type of information is in **bold** in extract B?',
                options: ['a description of an animal’s habitat', 'the issues that can cause something to happen', 'an argument for a type of action'],
                answer: 1,
              },
              { kind: 'choice', id: '2', prompt: 'Which extract contains *two situations that force meerkats to change where they live*?', options: ['A', 'B'], answer: 1 },
              {
                kind: 'choice',
                id: '3',
                prompt: 'Which extract contains *how meerkats generally spend their time*?',
                options: ['A', 'B'],
                answer: 0,
                explain: '“Meerkats devote a significant part of their day to foraging for food.”',
              },
              { kind: 'choice', id: '4', prompt: 'For this type of question, do you look for individual words or a whole idea?', options: ['individual words', 'a whole idea'], answer: 1 },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-1.3',
            title: '1.3 Match each extract to its type of information',
            optionBox: { items: extracts.map(([k, t]) => `${k} ${t}`) },
            questions: (
              [
                ['1', 'the findings of a study', 5],
                ['2', 'the method used in a research study', 3],
                ['3', 'the reaction to something', 6],
                ['4', 'a description of a habitat', 4],
                ['5', 'the difference between current and past studies', 2],
                ['6', 'a description of how something works', 0],
                ['7', 'the cause of something', 1],
                ['8', 'the amount of time needed for something', 7],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Types of information you may need to find: a **number**, a **date**, a **measurement**, a **reason**, a **cause**, an **effect**, a **conclusion**, the **problems**, a **finding**, an **account**, a **reaction**, a **description**. Whenever you read a passage in this course, ask yourself which of these each paragraph contains.',
        },
      ],
    },
    {
      id: 'r4-2',
      title: 'Locating and matching information',
      minutes: 18,
      blocks: [
        { type: 'text', md: 'Like matching headings, matching information questions are **not in the same order** as the passage, and you may use a letter **more than once**.' },
        { type: 'passage', passage: { ...gecko, skimTimer: true } },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-2.1',
            title: '2.1 What is the main purpose of the passage?',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Skim for two minutes, then choose.',
                options: [
                  'to describe the habitat and eating habits of one specific animal',
                  'to explain the background to a proposed study into tropical animals',
                  'to argue that scientists can learn a great deal from studying nature',
                  'to give the findings of new research into an animal’s behaviour',
                ],
                answer: 3,
              },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Watch for **plurals** in the questions (*two examples of… / the different environments*). One part of the passage might mention only one of them, so find the paragraph that has **more than one**.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-2.3',
            title: '2.3 Understand what you’re looking for',
            instructions: 'Question: *visual evidence of the gecko’s ability to resist water*',
            questions: [
              { kind: 'choice', id: '1', prompt: 'What is “visual evidence”?', options: ['something the researchers believe', 'something the researchers have seen', 'something the researchers have read about'], answer: 1 },
              { kind: 'choice', id: '2', prompt: 'What does “ability to resist water” mean?', options: ['soaks up water', 'sinks in water', 'stops water getting in'], answer: 2 },
              { kind: 'choice', id: '3', prompt: 'Which paragraph contains this information?', options: AE, answer: 3, explain: '“The toes are super-hydrophobic (i.e. water repellent)… Stark, who could **see** a silvery bubble of air around their toes.”' },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-2.4',
            title: '2.4 Which paragraph contains the following information?',
            instructions: 'Write A–E. You may use any letter more than once.',
            questions: (
              [
                ['2', 'a question that is yet to be answered by the researchers', 4, '“the team is keen to understand how long it takes geckos to recover from a drenching”'],
                ['3', 'the method used to calculate the gripping power of geckos', 2, 'The harness, the motor and the gentle pulling.'],
                ['4', 'the researcher’s opinion of the gecko’s gripping ability', 2, '“In my view, the gecko attachment system is over-designed.”'],
                ['5', 'a mention of the different environments where geckos can be found', 0, '“tropical rainforest canopies… urban settings”'],
                ['6', 'the contrast between Stark’s research and the work of other researchers', 1, '“previous studies had focused on… artificial dry surfaces”'],
                ['7', 'the definition of a scientific term', 3, '“super-hydrophobic (i.e. water repellent)”'],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: AE, answer: a, explain: why })),
          },
        },
      ],
    },
    {
      id: 'r4-3',
      title: 'Matching sentence endings',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'In **matching sentence endings** you join the start of a sentence to the right ending. You need to understand **how ideas are connected** in the passage.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-3.1',
            title: '3.1 Warm-up: complete each sentence',
            optionBox: {
              items: [
                'A all came from similar economic backgrounds.',
                'B tend to need more sleep at night.',
                'C the light came on.',
                'D reported that she has been successful.',
                'E generally get more individual attention.',
                'F it melts.',
              ],
            },
            questions: (
              [
                ['1', 'When I pressed the switch,', 2],
                ['2', 'If you heat ice,', 5],
                ['3', 'The respondents to the survey', 0],
                ['4', 'Children who attend small schools', 4],
                ['5', 'Parents with overactive children', 1],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'note',
          md: 'You did that with **logic and grammar** alone. In the exam, use logic to *check* your answers, but you can’t answer without reading the passage, because several endings will be grammatically possible.',
        },
        {
          type: 'list',
          ordered: true,
          items: ['**Scan** the passage to find the information in each sentence beginning.', 'Read that part **carefully**, then choose the best ending.'],
        },
        { type: 'passage', passage: gecko },
        {
          type: 'quiz',
          quiz: {
            id: 'r4-3.2',
            title: '3.2 Gecko sentence endings',
            optionBox: {
              items: [
                'A geckos struggle to grip onto dry glass as well as wet glass.',
                'B the gripping mechanism of geckos actually works.',
                'C geckos have a weaker gripping mechanism than previously thought.',
                'D geckos are able to grip in rainforest settings.',
                'E geckos are able to recover their gripping abilities after getting wet.',
                'F geckos can grip more easily if their feet are not damp.',
              ],
            },
            questions: (
              [
                ['1', 'Other researchers have aimed to discover how', 1, '“A lot of gecko studies… understand how the system works at the most basic level.”'],
                ['2', 'The work of Stark and her team is different because they wanted to find out how', 3, '“curious about how the lizards cope on surfaces in their natural habitat”'],
                ['3', 'Stark’s experiments revealed that', 5, '“geckos can walk on wet surfaces, as long as their feet are reasonably dry”'],
                ['4', 'The researchers would still like to know when', 4, '“keen to understand how long it takes geckos to recover from a drenching”'],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a, explain: why })),
          },
        },
      ],
    },
  ],
}
