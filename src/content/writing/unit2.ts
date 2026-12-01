import type { Chart, Question, Unit } from '../types'

const years = ['2000', '2001', '2002', '2003', '2004', '2005', '2006', '2007', '2008', '2009', '2010']

const netWorth: Chart = {
  kind: 'bar',
  title: 'Net worth of the UK by sector, 2000–2010 (£ billions)',
  x: years,
  series: [
    { name: 'UK total', values: [3900, 4000, 4600, 4950, 5400, 5600, 6000, 6400, 6200, 6000, 6600] },
    { name: 'Households', values: [4500, 4450, 4500, 4950, 5400, 5900, 6400, 6900, 6000, 6500, 7000] },
    { name: 'Businesses', values: [-800, -700, -100, -300, -400, -600, -800, -800, -100, -700, -200] },
    { name: 'Government', values: [150, 150, 150, 150, 150, 150, 200, 200, 150, -50, -150] },
  ],
  yMin: -1000,
  yMax: 8000,
  yStep: 1000,
  yLabel: '£ billions',
}

const tenseGaps: [string, string, string[]][] = [
  ['1a', 'The figures for UK households {{blank}} (remain) fairly steady between 2000 and 2002…', ['remained']],
  ['1b', '…then {{blank}} (begin; increase).', ['began to increase', 'began increasing']],
  ['1c', 'By 2007, UK household wealth {{blank}} (rise) from £4,500 billion to just under £7,000 billion.', ['had risen']],
  ['2a', 'Between 2000 and 2007, both the government and household wealth {{blank}} (show) positive figures…', ['showed']],
  ['2b', '…that gradually {{blank}} (increase) over time.', ['increased']],
  ['3a', 'While both the household and government net wealth {{blank}} (drop) significantly in 2008…', ['dropped']],
  ['3b', '…the government’s net worth {{blank}} (fall) so much…', ['fell']],
  ['3c', '…that it actually {{blank}} (go) into negative figures in 2010.', ['went']],
  ['4', 'Between 2000 and 2010, the total net worth of the UK {{blank}} (follow) a similar pattern to that of the households and the government.', ['followed']],
  ['5a', 'Although the net worth of businesses {{blank}} (improve) from 2000 to 2002…', ['improved']],
  ['5b', '…this trend {{blank}} (not last) long…', ["did not last", "didn't last"]],
  ['5c', '…and {{blank}} (begin; worsen) again only a year later.', ['began to worsen', 'began worsening']],
  ['6a', 'From 2005 to 2007, although the rest of the country {{blank}} (experience) continued growth…', ['experienced', 'was experiencing']],
  ['6b', '…the wealth of businesses {{blank}} (return) to the levels of 2000.', ['returned']],
  ['7a', 'The data for the business community {{blank}} (reveal) the opposite trend to that of the rest of the country.', ['revealed', 'reveals']],
  ['7b', 'At the same time that the wealth of households and the government {{blank}} (grow)…', ['was growing', 'grew']],
  ['7c', '…the wealth of businesses {{blank}} (decline).', ['was declining', 'declined']],
]

const ACADEMIC_TASK =
  '**The bar chart above shows the net worth of the UK from 2000 to 2010 according to three different sectors.**\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.'

const MODEL =
  'The bar chart illustrates how the wealth of the UK as a whole, and of three sectors within it (households, businesses and the government), changed between 2000 and 2010.\n\nOverall, the total net worth of the UK, household wealth and government wealth followed a broadly similar upward pattern, while the business sector showed the opposite trend, remaining in negative figures throughout the period.\n\nHousehold wealth remained fairly steady at around £4,500 billion between 2000 and 2002, then began to increase, and by 2007 it had risen to just under £7,000 billion. The UK total followed a similar pattern, climbing from just under £4,000 billion to a peak of about £6,400 billion in 2007. In six of the ten years, households were worth approximately 5% to 10% more than the UK total. Both figures dropped in 2008 before recovering by 2010.\n\nBy contrast, the net worth of businesses fluctuated the most. It improved sharply in 2002, 2008 and 2010, but each time this trend did not last. Government wealth, meanwhile, stayed steady and positive until 2008, but then fell so much that it went into negative figures in 2009 and 2010.'

export const unit2: Unit = {
  id: 'writing-2',
  number: 2,
  title: 'Task 1: Comparing and contrasting',
  summary: 'Avoid repetition, spot peaks, troughs and trends, use the right tenses, and write numbers accurately.',
  skills: ['Lexical Resource: avoiding repetition', 'Comparing and contrasting data', 'Tenses for trends', 'Describing numbers accurately'],
  module: 'academic',
  lessons: [
    {
      id: 'w2-1',
      title: 'Avoiding repetition',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: '**Lexical Resource** is the accuracy and range of your vocabulary. To show a wide range, don’t keep repeating your own words or the words from the question. Use **synonyms**.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-1.1',
            title: '1.1 Choose a synonym',
            optionBox: { items: ['A stay', 'B indicate', 'C information', 'D dropped', 'E rise', 'F reduction'] },
            questions: (
              [
                ['1', 'There was a sharp **decrease** in sales between 2007 and 2010.', 5],
                ['2', 'The figures **fell** steadily over the next 10 years.', 3],
                ['3', 'It is predicted that the numbers will begin to **increase** from 2025.', 4],
                ['4', 'It is predicted that the numbers will **remain** the same for the next ten years.', 0],
                ['5', 'The charts **show** how many people travelled by train in 1950 and 2000.', 1],
                ['6', 'According to the **data** in the table, 2005 was the most successful year.', 2],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a })),
          },
        },
        {
          type: 'text',
          md: 'Your **introductory statement** must use your own words, not phrases copied from the question. Use a **synonym**, or **change the form** of a word (e.g. a verb into a noun).',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-1.2',
            title: '1.2 Improve the introductions',
            instructions: 'Each candidate copied a phrase from the question. Which phrase would be a better paraphrase?',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Question: *traffic growth in the Netherlands*. Candidate: “…the changes in **traffic** in the Netherlands from 1960 to 2010.”',
                options: ['the number of vehicles on the road', 'how much people spent', 'the countries they come from'],
                answer: 0,
              },
              {
                kind: 'choice',
                id: '2',
                prompt: 'Question: *the sporting preferences of 100 adults, boys and girls*. Candidate: “…tells us the **sporting preferences of** 100 adults…”',
                options: ['have taken courses at', 'different sports preferred by', 'how many'],
                answer: 1,
              },
              {
                kind: 'choice',
                id: '3',
                prompt: 'Question: *the number of students that have attended the college*. Candidate: “…we can see **the number of students that have attended** the college since 1980…”',
                options: ['how many students have taken courses at', 'a group of people of a range of ages', 'how much people spent'],
                answer: 0,
              },
              {
                kind: 'choice',
                id: '4',
                prompt: 'Question: *their different nationalities*. Candidate: “…as well as **their different nationalities**.”',
                options: ['the number of vehicles on the road', 'the countries they come from', 'different sports preferred by'],
                answer: 1,
              },
              {
                kind: 'choice',
                id: '5',
                prompt: 'Question: *the average household expenditure in the US*. Candidate: “The pie charts reveal **the average household expenditure** in the US…”',
                options: ['how much people spent', 'how many', 'the countries they come from'],
                answer: 0,
              },
              {
                kind: 'multi',
                id: '6',
                prompt: '**1.3** Which words did the candidates already use to replace “show(s)”?',
                options: ['indicates', 'tells us', 'we can see', 'reveal', 'shows'],
                answer: [0, 1, 2, 3],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'w2-2',
      title: 'Comparing and contrasting data',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: 'When you describe a chart you are describing **patterns**. Spend one or two minutes noticing the features before you write.',
        },
        { type: 'chart', chart: netWorth },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-2.1',
            title: '2.1 Understand the chart',
            questions: [
              { kind: 'choice', id: '1', prompt: 'What do the figures on the left measure?', options: ['net worth in billions of British pounds', 'numbers of businesses', 'percentage growth'], answer: 0 },
              { kind: 'choice', id: '2', prompt: 'Why does 1,000 appear twice?', options: ['One is positive (above the line) and one is negative (below it)', 'It is a printing error', 'There are two different scales'], answer: 0 },
              { kind: 'choice', id: '3', prompt: 'Which set of figures shows the country as a whole?', options: ['Households', 'UK total', 'Government'], answer: 1 },
            ],
          },
        },
        {
          type: 'keypoints',
          title: 'Look for…',
          items: [
            '**peaks** (high points) and **troughs** (low points)',
            'periods when the figures **remain steady** (little or no change)',
            'periods when the figures **fluctuate** (a lot of changes)',
            'figures you can **compare** (similar) and **contrast** (different)',
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-2.2',
            title: '2.2 Find the patterns',
            questions: [
              { kind: 'choice', id: '1', prompt: 'Over which span of time did the UK government’s wealth remain steady?', options: ['2000–2008', '2005–2010', '2000–2004'], answer: 0 },
              { kind: 'choice', id: '2', prompt: 'Over which period did its wealth decline?', options: ['2002–2004', '2009–2010', '2006–2007'], answer: 1 },
              { kind: 'multi', id: '3', prompt: 'In which three separate years did business wealth show a marked improvement?', options: years, answer: [2, 8, 10] },
              { kind: 'multi', id: '4', prompt: 'In which two years was the total wealth of the UK worth more than household wealth?', options: years, answer: [2, 8] },
              { kind: 'multi', id: '5', prompt: 'Which three sets of data generally followed the same pattern?', options: ['UK total', 'Households', 'Businesses', 'Government'], answer: [0, 1, 3] },
              { kind: 'choice', id: '6', prompt: 'Which sector fluctuated the most between 2000 and 2010?', options: ['Households', 'Businesses', 'Government'], answer: 1 },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'For a high Task 1 score, **select and report the main features** and **make comparisons where relevant**.' },
        { type: 'text', md: 'Changes happen over time, so use the **right tense**: past simple for finished periods, past perfect for “by 2007 it **had risen**”, past continuous for things happening at the same time.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-2.3',
            title: '2.3 Use the right tense',
            questions: tenseGaps.map(([id, prompt, accept]): Question => ({ kind: 'gap', id, prompt, accept })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-2.4',
            title: '2.4 What does each sentence do?',
            instructions: 'Look at sentences 1–7 in 2.3 again.',
            questions: [
              { kind: 'multi', id: 'A', prompt: 'Which describe a pattern or trend in **one** sector?', options: ['1', '2', '3', '4', '5', '6', '7'], answer: [0, 4] },
              { kind: 'multi', id: 'B', prompt: 'Which point out **similarities** between two or more sectors?', options: ['1', '2', '3', '4', '5', '6', '7'], answer: [1, 3] },
              { kind: 'multi', id: 'C', prompt: 'Which **contrast** data from two or more sectors?', options: ['1', '2', '3', '4', '5', '6', '7'], answer: [2, 5, 6] },
            ],
          },
        },
      ],
    },
    {
      id: 'w2-3',
      title: 'Describing numbers accurately',
      minutes: 30,
      blocks: [
        {
          type: 'text',
          md: '**Grammatical Range and Accuracy** is another criterion. After your introduction and overview, you report the relevant data, so you must describe numbers and figures accurately.',
        },
        {
          type: 'keypoints',
          title: 'Numerals or words?',
          items: [
            '**Numerals:** percentages, years and large or complex numbers (305,678). Round complex numbers: *just under four million, a little over five million*.',
            '**Words:** fractions and simple numbers from one to ten: *a third, half, three and a half billion*.',
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-3.2',
            title: '3.2 Write these numbers in words',
            questions: [
              { kind: 'gap', id: '1', prompt: '(½) {{blank}} of the people who attended in 1961 had never attended a concert before.', accept: ['Half'] },
              { kind: 'gap', id: '2', prompt: 'They reduced the budget by ($1m) {{blank}} 40 years later.', accept: ['one million dollars', 'a million dollars'] },
              { kind: 'gap', id: '3', prompt: '60% of students use the library in term time only and (¼) {{blank}} of those use it at night.', accept: ['a quarter', 'one quarter'] },
              { kind: 'gap', id: '4', prompt: 'The population rose by (3½ billion) {{blank}} in the next 15 years.', accept: ['three and a half billion'] },
              { kind: 'gap', id: '5', prompt: 'Over 15 million planes landed; this is an increase of (⅓) {{blank}}.', accept: ['a third', 'one third'] },
            ],
          },
        },
        { type: 'text', md: 'A common problem: does the number or noun need an **‑s**? *three hundred thousand cars* (no ‑s on hundred/thousand after a number), but *millions of people* (‑s when there’s no number).' },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-3.3',
            title: '3.3 Plural or not?',
            questions: [
              { kind: 'gap', id: '1', prompt: 'There were approximately three hundred {{blank}} on the roads in 1970. (thousand; car)', accept: ['thousand cars'] },
              { kind: 'gap', id: '2', prompt: 'This has now risen to over twelve {{blank}}. (million)', accept: ['million'] },
              { kind: 'gap', id: '3', prompt: '{{blank}} of people travel by plane every year. (million)', accept: ['Millions'] },
              { kind: 'gap', id: '4', prompt: 'Four {{blank}} were manufactured in the factory last month. (hundred; bed)', accept: ['hundred beds'] },
              { kind: 'gap', id: '5', prompt: 'Approximately 40% of all {{blank}} admitted to working through the night. (student)', accept: ['students'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w2-3.4',
            title: '3.4 Choose the preposition',
            instructions: 'in · of · to · for · from',
            questions: [
              { kind: 'gap', id: '1', prompt: 'The increase {{blank}} car use was accompanied by a decline in public transport.', accept: ['in'] },
              { kind: 'gap', id: '2', prompt: 'The table shows the number {{blank}} students enrolled at the school.', accept: ['of'] },
              { kind: 'gap', id: '3', prompt: 'Approximately 70% {{blank}} women have experienced this…', accept: ['of'] },
              { kind: 'gap', id: '4', prompt: 'The figures {{blank}} train and bicycle use reveal a steady drop.', accept: ['for'] },
              { kind: 'gap', id: '5', prompt: 'The figures had increased {{blank}} 35% to over 60% within five years.', accept: ['from'] },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Read your answer **aloud**. Do your sentences sound very similar? Vary both the **vocabulary** and the **sentence structures**.',
        },
        { type: 'tip', kind: 'test', md: 'Leave time at the end to **check** your writing: both your **facts** and your **language** must be accurate.' },
        { type: 'chart', chart: netWorth },
        {
          type: 'write',
          task: { id: 'w2-networth', title: 'Your turn: describe the net worth chart', prompt: ACADEMIC_TASK, minWords: 150, minutes: 20, criteria: 'task1', model: MODEL },
        },
      ],
    },
  ],
}
