import type { Chart, Question, Unit } from '../types'

const ABC = ['true according to the data', 'incorrect according to the data', 'cannot be verified from the data']

const traffic: Chart = {
  kind: 'line',
  title: 'Traffic growth in the Netherlands since 1950',
  x: [1950, 1960, 1970, 1980, 1990, 2000],
  series: [
    { name: 'car', values: [0, 20, 60, 100, 115, 140] },
    { name: 'train', values: [0, 5, 11, 13, 17, 20] },
    { name: 'bicycle', values: [0, 4, 9, 10, 12, 15] },
    { name: 'other public transport', values: [0, 2, 3, 6, 8, 10] },
  ],
  yMax: 160,
  yStep: 20,
  unit: '%',
  xLabel: 'Year',
}

const journeys: Chart = {
  kind: 'pie',
  title: 'Proportion of journeys made in the Netherlands according to transport type',
  pies: [
    { label: '1975', slices: [{ name: 'car', value: 35 }, { name: 'train', value: 35 }, { name: 'bicycle', value: 26 }, { name: 'other', value: 4 }] },
    { label: '2000', slices: [{ name: 'car', value: 75 }, { name: 'train', value: 18 }, { name: 'bicycle', value: 5 }, { name: 'other', value: 2 }] },
  ],
}

const sports: Chart = {
  kind: 'bar',
  stacked: true,
  title: 'Sports that 100 adults, 100 boys and 100 girls in Manchester take part in',
  x: ['Basketball', 'Swimming', 'Tennis', 'Football', 'Hockey'],
  series: [
    { name: 'Adults', values: [10, 50, 40, 10, 5] },
    { name: 'Boys', values: [50, 60, 45, 60, 0] },
    { name: 'Girls', values: [25, 60, 30, 10, 85] },
  ],
  yMax: 200,
  yStep: 50,
}

const seaLevel: Chart = {
  kind: 'line',
  title: 'Sea level change: estimates of the past and projections of the future',
  x: [1800, 1850, 1900, 1950, 2000, 2050, 2100],
  series: [
    { name: 'sea level (estimates and records)', values: [-180, -180, -150, -90, 10, NaN, NaN] },
    { name: 'low projection', values: [-180, -180, -150, -90, 10, 120, 200] },
    { name: 'high projection', values: [-180, -180, -150, -90, 10, 180, 500] },
  ],
  band: { from: 'low projection', to: 'high projection', label: 'range of projections' },
  yMin: -200,
  yMax: 500,
  yStep: 100,
  xLabel: 'Year',
  yLabel: 'Sea level change (mm)',
}

const accidents: Chart = {
  kind: 'bar',
  title: 'Accident reductions per kilometre in Bridgewater after extra lanes were added to busy motorways',
  x: ['M1', 'M2', 'M3', 'M4', 'M5'],
  series: [
    { name: 'Before', values: [13, 17, 4, 7, 17] },
    { name: 'After', values: [5, 15, 2, 2, 7] },
  ],
  yMax: 18,
  yStep: 2,
}

const SPORTS_MODEL =
  'The chart shows the responses of a group consisting of 100 boys, 100 girls and 100 adults in Manchester, England, when asked whether they participated in four sports: basketball, swimming, tennis and football. From their responses, it is clear that swimming is the most popular sport among all groups, and that from these three groups, boys participated in the most sports. In fact, for three out of the four sports, boys were the major participants. The only sport not enjoyed by the boys surveyed was hockey, a sport that the vast majority of the girls who were interviewed participated in. Other sports enjoyed by girls were tennis and basketball. However, only a very small number, approximately 10 of the 100, participated in football. We can conclude from this that girls in Manchester enjoy hockey a lot and that they don’t particularly like football.'

const SPORTS_IMPROVED = SPORTS_MODEL.replace(
  ' We can conclude from this that girls in Manchester enjoy hockey a lot and that they don’t particularly like football.',
  ' When it comes to the adults surveyed, the two most popular sports were swimming and tennis, with hockey being the least popular. In fact, the team sports of football, hockey and basketball are all played less frequently by the adults who took part.',
)

export const unit1: Unit = {
  id: 'writing-1',
  number: 1,
  title: 'Task 1: Describing a chart, table or graph',
  summary: 'Read charts quickly and accurately, describe predictions, and write an overview that scores well for Task Achievement.',
  skills: ['Understanding visuals', 'Bar and pie charts', 'Describing predictions', 'Task Achievement'],
  module: 'academic',
  lessons: [
    {
      id: 'w1-0',
      title: 'How the Writing test works',
      minutes: 8,
      blocks: [
        { type: 'text', md: 'The Writing paper lasts **one hour** and has **two tasks**. **Task 2 carries more marks** than Task 1, so give it more time.' },
        {
          type: 'table',
          caption: 'The two tasks',
          head: ['', 'Task', 'Time', 'What you do'],
          rows: [
            ['Academic', '1', '20 min', 'Describe visual information (a diagram, chart, graph or table)'],
            ['Academic', '2', '40 min', 'Write an essay: give a solution, evaluate a problem, compare and contrast ideas, or challenge an argument'],
            ['General Training', '1', '20 min', 'Respond to a situation, e.g. write a letter requesting information or explaining a situation'],
            ['General Training', '2', '40 min', 'Write an essay in response to a point of view, argument or problem'],
          ],
        },
        {
          type: 'table',
          caption: 'How you are marked (each criterion counts equally)',
          head: ['Criterion', 'What the examiner checks'],
          rows: [
            ['**Task Achievement** (Task 1) / **Task Response** (Task 2)', 'Did you answer the question fully? Task 1: at least 150 words. Task 2: all parts addressed, a balanced argument supported with evidence and examples, all ideas relevant, at least 250 words.'],
            ['**Coherence and Cohesion**', 'Is your writing easy to follow? Are ideas well organised and clearly linked?'],
            ['**Lexical Resource**', 'A wide range of vocabulary, used accurately and effectively.'],
            ['**Grammatical Range and Accuracy**', 'A wide range of grammatical structures, used accurately and effectively.'],
          ],
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Practise writing **quickly and neatly**. In the exam, never use bullet points, notes, abbreviations or memorised answers.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-0.check',
            title: 'Quick check',
            questions: [
              { kind: 'choice', id: 'a', prompt: 'Which task carries more marks?', options: ['Task 1', 'Task 2', 'They are equal'], answer: 1 },
              { kind: 'choice', id: 'b', prompt: 'How long should you spend on Task 1?', options: ['20 minutes', '30 minutes', '40 minutes'], answer: 0 },
              { kind: 'choice', id: 'c', prompt: 'Minimum words for Task 2?', options: ['150', '200', '250'], answer: 2 },
            ],
          },
        },
      ],
    },
    {
      id: 'w1-1',
      title: 'Understanding graphs, tables and charts',
      minutes: 16,
      blocks: [
        { type: 'text', md: 'Academic Task 1 gives you **visual information** to describe. You only have **20 minutes**, so learn to read visuals quickly.' },
        { type: 'figure', name: 'w1-types' },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-1.1',
            title: '1.1 Name each type of visual',
            questions: [4, 3, 2, 1, 0, 5].map((a, i): Question => ({
              kind: 'choice',
              id: String(i + 1),
              prompt: `Visual **${i + 1}**`,
              options: ['diagram', 'map', 'pie chart', 'table', 'bar chart', 'graph'],
              answer: a,
            })),
          },
        },
        { type: 'chart', chart: traffic },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-1.3',
            title: '1.2–1.3 Read the graph',
            instructions: 'Spend a minute studying the graph first.',
            questions: [
              { kind: 'choice', id: '1', prompt: 'What is being measured, and how?', options: ['Traffic growth, as a percentage', 'Numbers of vehicles, in millions', 'Journey times, in minutes'], answer: 0 },
              { kind: 'choice', id: '2', prompt: 'What is the gap between each year shown?', options: ['5 years', '10 years', '20 years'], answer: 1 },
              { kind: 'choice', id: '3', prompt: 'How many types of transport are compared?', options: ['two', 'three', 'four'], answer: 2 },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'You are marked on **what information** you write as well as your language. **Incorrect or inaccurate** information lowers your score.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-1.4',
            title: '1.4 Correct the seven mistakes',
            instructions: '“The graph shows the increases in traffic in England from 1960 to 2010. During this time, car traffic increased by just over 150%, while train traffic increased by 40 percent, bicycle traffic increased by approximately 20%, and other public transport traffic actually decreased by about 20%.”',
            questions: [
              { kind: 'gap', id: '1', prompt: 'traffic in {{blank}}', accept: ['the Netherlands', 'Netherlands'] },
              { kind: 'gap', id: '2', prompt: 'from {{blank}}', accept: ['1950'] },
              { kind: 'gap', id: '3', prompt: 'to {{blank}}', accept: ['2000'] },
              { kind: 'gap', id: '4', prompt: 'car traffic increased by {{blank}}', accept: ['140%', '140', '140 percent'] },
              { kind: 'gap', id: '5', prompt: 'train traffic increased by {{blank}}', accept: ['20%', '20', '20 percent'] },
              { kind: 'gap', id: '6', prompt: 'bicycle traffic increased by approximately {{blank}}', accept: ['15%', '15', '15 percent'] },
              { kind: 'gap', id: '7', prompt: 'other public transport traffic actually {{blank}} by about 10%', accept: ['increased'] },
            ],
          },
        },
        { type: 'text', md: 'Visuals may also be **bar charts, tables or pie charts**. Describe **only** what the visual shows.' },
        { type: 'chart', chart: journeys },
        { type: 'tip', kind: 'test', md: 'Describe the information **accurately**. Don’t draw conclusions the data doesn’t support.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-1.5',
            title: '1.5 True, incorrect, or can’t be verified?',
            questions: (
              [
                ['1', 'The two pie charts tell us the number of vehicles being used in the Netherlands in 1975 and 2000.', 1, 'They show the proportion of journeys, not numbers of vehicles.'],
                ['2', 'As many people travelled by train as by car in the Netherlands in 1975.', 0, ''],
                ['3', 'Fewer people travelled by train than by bicycle in the Netherlands in 2000.', 1, 'More travelled by train than by bicycle in 2000.'],
                ['4', 'In 2000, people in the Netherlands were making most of their journeys by car.', 0, ''],
                ['5', 'A larger percentage of people bought new cars in 2000 than in 1975.', 2, 'Nothing is said about buying cars, only about journeys.'],
                ['6', 'Travelling by train and by bicycle was far less common in 2000 than in 1975.', 0, ''],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'choice', id, prompt: `${id} ${p}`, options: ABC, answer: a, ...(why ? { explain: why } : {}) })),
          },
        },
      ],
    },
    {
      id: 'w1-2',
      title: 'More complex charts',
      minutes: 14,
      blocks: [
        { type: 'text', md: 'Task 1 often asks you to **compare or contrast** information, for example in a bar chart. Sometimes you need to **estimate** the numbers.' },
        { type: 'chart', chart: sports },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-2.1',
            title: '2.1 Estimate from the stacked bar chart',
            questions: [
              { kind: 'choice', id: '1', prompt: 'Approximately how many adults play basketball?', options: ['80', '25', '10'], answer: 2, explain: '80 is the whole bar (all three groups).' },
              { kind: 'choice', id: '2', prompt: 'How many boys enjoy swimming?', options: ['about 40', 'about 60', 'about 170'], answer: 1 },
              { kind: 'choice', id: '3', prompt: 'Which sport is enjoyed by the same number of adults as girls?', options: ['basketball', 'tennis', 'football'], answer: 2 },
              { kind: 'choice', id: '4', prompt: 'Which group seems to participate in the most sport overall?', options: ['adults', 'boys', 'girls'], answer: 1 },
            ],
          },
        },
        { type: 'text', md: 'Some charts show **predictions of the future**.' },
        { type: 'chart', chart: seaLevel },
        {
          type: 'text',
          md: 'The **passive** shows you are describing the data, not giving your own ideas. For predictions use the passive of *estimate, predict* and *forecast*, often starting with **It**: *It is predicted that…*',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-2.3',
            title: '2.3 Rewrite the sentences in the passive',
            questions: [
              { kind: 'gap', id: '1', prompt: '*I predict that sea levels will continue to rise.* → {{blank}} that sea levels will continue to rise.', accept: ['It is predicted'] },
              { kind: 'gap', id: '2', prompt: '*I estimate that sea levels will have increased by 200 mm by 2050.* → {{blank}} that sea levels will have increased by 200 mm by the year 2050.', accept: ['It is estimated'] },
              { kind: 'gap', id: '3', prompt: '*I forecast that sea levels will rise more rapidly between 2050 and 2100.* → Sea levels {{blank}} to rise more rapidly between 2050 and 2100.', accept: ['are forecast', 'are forecasted'] },
              { kind: 'gap', id: '4', prompt: '*I estimate that by 2100, sea levels will be 500 mm higher.* → By 2100, sea levels {{blank}} to be 500 mm higher than they are at present.', accept: ['are estimated'] },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Whenever you see a graph or chart (in news, at work, in this course), practise picking out the **major changes**. Imagine explaining them to someone else.',
        },
      ],
    },
    {
      id: 'w1-3',
      title: 'Improving your Task Achievement score',
      minutes: 30,
      blocks: [
        {
          type: 'text',
          md: 'Task 1 always says: *Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.*',
        },
        {
          type: 'keypoints',
          title: 'For a good Task Achievement score',
          items: [
            'Give an **overview** of the main information (summarise).',
            'Describe the most **relevant and significant** information (select and report the main features).',
            'Point out key **differences and similarities** (make comparisons).',
            'Include **only** information shown in the data.',
            'Write **at least 150 words**.',
          ],
        },
        { type: 'tip', kind: 'test', md: 'Always include a **one-sentence overview** of the main trend(s). Without one, you **cannot** get a good Task Achievement score.' },
        { type: 'chart', chart: accidents },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-3.2',
            title: '3.1–3.2 Choose the best overview sentence',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which is an accurate overview of the bar chart?',
                options: [
                  'There were mixed results following the introduction of the new traffic system in Bridgewater.',
                  'On some roads the extra lanes were more popular than on others.',
                  'The roads with the largest amount of traffic are the M1 and M5.',
                  'In every case, adding an extra lane on main roads had a positive effect on traffic incidents.',
                  'All cities should incorporate this system on their main roads.',
                ],
                answer: 3,
                explain: 'A: results weren’t mixed. B: no data on popularity. C: no traffic figures. E: an opinion, not a trend.',
              },
            ],
          },
        },
        { type: 'text', md: 'Leave out **minor details**. *Main feature:* extra lanes were added to five main roads. *Minor detail:* before the new lane, almost eight cars per kilometre had accidents on the M4.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w1-3.3',
            title: '3.3 Main feature or minor detail?',
            questions: (
              [
                ['1', 'The M2 and the M3 showed the smallest reduction in accidents.', 0],
                ['2', 'Approximately four accidents per kilometre occurred on the M3 prior to the peak lane being introduced.', 1],
                ['3', 'About 17 accidents per kilometre occurred each year on the M2 following the introduction of extra lanes.', 1],
                ['4', 'The greatest reduction in accident numbers occurred on the M1, the M4 and the M5.', 0],
                ['5', 'The new system cut the number of accidents on the M1 and the M5 by half.', 0],
                ['6', 'Each year, the greatest number of accidents occur on the M1, the M2 and the M5.', 0],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `${id} ${p}`, options: ['main feature (include it)', 'minor detail (leave it out)'], answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'You lose Task Achievement marks if you **leave out important data**, **speculate on reasons**, **add information not in the data**, or write **fewer than 150 words**.',
        },
        { type: 'chart', chart: sports },
        {
          type: 'reflect',
          prompt: '**3.4–3.5** Read this answer about the sports chart. Find the overview sentence and the main features, then decide: what should be **deleted**, and what is **missing**?\n\n*' + SPORTS_MODEL + '*',
          model:
            '**Overview:** “From their responses, it is clear that swimming is the most popular sport among all groups, and that… boys participated in the most sports.”\n**Delete** the last sentence (“We can conclude…”): it draws conclusions not supported by the data.\n**Missing:** the adults are not mentioned at all. And at 143 words it is **too short**.',
        },
        {
          type: 'write',
          task: {
            id: 'w1-sports',
            title: 'Your turn: describe the sports chart',
            prompt:
              '**The stacked bar chart above shows the sports that 100 adults, 100 boys and 100 girls in Manchester take part in.**\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: SPORTS_IMPROVED,
          },
        },
      ],
    },
  ],
}
