import type { Question, Unit } from '../types'

const TOWN_MODEL =
  'The two maps allow us to see the changes in one small town over a 300-year period. In the 1700s, the town was relatively small and consisted of a few farms and houses gathered around a central market place and church. Transport was restricted to horses at that time so the roads were very basic. Having said that, the roads were clearly marked and the river had a bridge running across it.\n\nIn the present-day town, a great deal has changed. Perhaps the most noticeable changes are those relating to transportation. Our modern-day needs are very different and so the roads have been improved and traffic lights, a roundabout and a zebra crossing have been added, as well as an extra road. Increased traffic means that a car park has now replaced Goode Farm and the fields that are located at the top of the 1700 map. Housing is another area where many changes have been made. While in 1700 there were few houses, now there are rows of houses and a block of flats instead of the stables. A further development is the supermarket and the hotel, which has been extended.'

export const unit4: Unit = {
  id: 'writing-4',
  number: 4,
  title: 'Task 1: Describing maps',
  summary: 'Describe what is where on a map, explain how a place has changed, and get the grammar of change right.',
  skills: ['Describing a map', 'Describing changes in a place', 'Present perfect passive', 'Paragraphing'],
  module: 'academic',
  lessons: [
    {
      id: 'w4-1',
      title: 'Describing a map',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '**The following maps show the changes that have taken place in the centre of a town since 1700.** Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
        },
        { type: 'figure', name: 'w4-town' },
        { type: 'tip', kind: 'test', md: 'Work out how much space **150 of your words** take on a page, so you don’t need to count in the exam. Keep your handwriting neat and legible.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w4-1.1',
            title: '1.1 What has changed?',
            questions: (
              [
                ['1', 'Steggle Farm', 'It has been replaced by a road.', ['It has been extended.', 'It has been replaced by a road.', 'It is unchanged.']],
                ['2', 'the roads', 'They have been modernised; traffic lights, a roundabout and a zebra crossing have been added.', ['They have been modernised; traffic lights, a roundabout and a zebra crossing have been added.', 'They have been removed.', 'They are unchanged.']],
                ['3', 'the shops', 'There are more shops.', ['There are fewer shops.', 'There are more shops.', 'They became houses.']],
                ['4', 'the houses', 'There are more houses, and they are smaller.', ['There are more houses, and they are smaller.', 'There are fewer, bigger houses.', 'They are unchanged.']],
                ['5', 'Goode Farm', 'It has been replaced with a car park.', ['It has been replaced with a car park.', 'It has been replaced with a supermarket.', 'It has been extended.']],
                ['6', 'the house in St Peter’s Lane', 'It has been replaced with a supermarket.', ['It has been replaced with a block of flats.', 'It has been replaced with a supermarket.', 'It is unchanged.']],
                ['7', 'the stables', 'They have been replaced with a block of flats.', ['They have been replaced with a block of flats.', 'They have been replaced with shops.', 'They have been extended.']],
              ] as const
            ).map(([id, p, ans, opts]): Question => ({ kind: 'choice', id, prompt: `**${p}**`, options: [...opts], answer: opts.indexOf(ans as never) })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w4-1.2',
            title: '1.2–1.3 Features and locations',
            questions: [
              { kind: 'gap', id: '1', prompt: 'The {{blank}}, which is right in the centre of the town, has not changed in 300 years.', accept: ['market square'] },
              { kind: 'gap', id: '2', prompt: 'According to the 1700s map, there was a {{blank}} in the bottom right-hand corner.', accept: ['house'] },
              { kind: 'gap', id: '3', prompt: 'Another feature that has remained the same is the {{blank}}, located in the centre, to the right of the market square.', accept: ['church'] },
              { kind: 'gap', id: '4', prompt: 'The row of {{blank}} in the bottom centre of both maps has changed little.', accept: ['shops'] },
              { kind: 'gap', id: '5', prompt: 'Steggle Farm, which can be seen {{blank}} of the 1700s map, is no longer there.', accept: ['in the bottom left-hand corner', 'in the bottom left corner'] },
              { kind: 'gap', id: '6', prompt: 'To {{blank}} the market square is the hotel.', accept: ['the left of'] },
              { kind: 'gap', id: '7', prompt: 'In the {{blank}} both maps, there is a bridge.', accept: ['top left-hand corner of', 'top left corner of'] },
              { kind: 'gap', id: '8', prompt: 'In the 1700s, there were stables located {{blank}} the church.', accept: ['to the right of', 'on the right-hand side of'] },
            ],
          },
        },
      ],
    },
    {
      id: 'w4-2',
      title: 'Describing changes in a place',
      minutes: 12,
      blocks: [
        {
          type: 'quiz',
          quiz: {
            id: 'w4-2.1',
            title: '2.1 Verbs of change',
            instructions: 'add · remove · modernise · extend · replace · reconstruct · expand · improve · renovate · reduce · develop',
            questions: (
              [
                ['1', 'make something bigger', ['extend', 'expand']],
                ['2', 'make something new again', ['renovate', 'modernise']],
                ['3', 'make something modern', ['modernise', 'renovate']],
                ['4', 'take something away and put something else in its place', ['replace']],
                ['5', 'make something better', ['improve']],
                ['6', 'make something smaller', ['reduce']],
                ['7', 'build several buildings where there was nothing', ['develop']],
                ['8', 'put in something totally new', ['add']],
                ['9', 'take something away', ['remove']],
                ['10', 'build something again', ['reconstruct']],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'gap', id, prompt: `${p}: {{blank}}`, accept: [...a] })),
          },
        },
        { type: 'figure', name: 'w4-town' },
        {
          type: 'quiz',
          quiz: {
            id: 'w4-2.2',
            title: '2.2 Describe the changes',
            instructions: 'Use the correct form of the verbs from 2.1.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'Goode Farm has now been {{blank}} with a car park.', accept: ['replaced'] },
              { kind: 'gap', id: '2', prompt: 'The hotel has been {{blank}}, and is now almost twice the size it was in 1700.', accept: ['expanded', 'extended', 'developed'] },
              { kind: 'gap', id: '3', prompt: 'Though many names have remained the same, all of the roads {{blank}}.', accept: ['have been modernised', 'have been improved'] },
              { kind: 'gap', id: '4', prompt: 'The traffic lights, roundabout and zebra crossing, which were not needed in 1700, {{blank}}.', accept: ['have now been added', 'have been added'] },
              { kind: 'gap', id: '5', prompt: 'The stables {{blank}} and replaced with a block of flats.', accept: ['have been removed'] },
            ],
          },
        },
        { type: 'tip', kind: 'study', md: 'Find an old map of your own town centre and write about how it has changed.' },
      ],
    },
    {
      id: 'w4-3',
      title: 'Grammatical Accuracy',
      minutes: 30,
      blocks: [
        { type: 'text', md: 'For a good **Grammatical Accuracy** score your writing must be grammatically correct. With maps, you’ll use a lot of **present perfect passive**: *has been replaced, have been added*.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w4-3.1',
            title: '3.1 Correct the ten mistakes',
            questions: (
              [
                ['1', 'The two maps **allows** us to see the changes…', ['allow']],
                ['2', 'In the 1700s, the town was relatively small and **consists** of a few farms…', ['consisted']],
                ['3', 'Transport **restricted** to horses at that time…', ['was restricted']],
                ['4', 'In the present-day town, a great deal **changing**.', ['has changed']],
                ['5', '…and so the roads **are improving**…', ['have been improved']],
                ['6', '…and a zebra crossing **been adding**…', ['have been added']],
                ['7', 'Increased traffic means that a car park **now replaced** Goode Farm…', ['has now replaced']],
                ['8', '…the fields that **are locate** at the top of the 1700 map.', ['are located']],
                ['9', 'Housing is another area where many changes **are made**.', ['have been made']],
                ['10', '…the supermarket and the hotel, which **is extending**.', ['has been extended']],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'gap', id, prompt: `${p} → {{blank}}`, accept: [...a] })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w4-3.2',
            title: '3.2 How is the answer organised?',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'The corrected answer has two paragraphs. What does each do?',
                options: ['1: the town in 1700 · 2: the changes since then', '1: transport · 2: housing', '1: an overview · 2: a conclusion'],
                answer: 0,
              },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'Always use **paragraphs** in Task 1. They show your answer is well organised.' },
        { type: 'tip', kind: 'study', md: 'Practise writing with a **15-minute timer** to get a feel for how long that is.' },
        {
          type: 'write',
          task: {
            id: 'w4-town',
            title: 'Your turn: describe the town maps',
            prompt:
              '**The maps above show the changes that have taken place in the centre of a town since 1700.**\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: TOWN_MODEL,
          },
        },
      ],
    },
  ],
}
