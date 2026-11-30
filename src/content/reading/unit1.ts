import type { Passage, Question, Unit } from '../types'

const features = ['footnote', 'heading', 'subheading', 'column', 'figure / illustration', 'caption', 'paragraph']

const tea: Passage = {
  id: 'health-tea',
  title: 'Health-Tea',
  subtitle: 'Sid Cowans looks at the health properties of a favourite drink',
  paragraphs: [
    {
      text: 'If you are a tea drinker you have probably heard of tannins, which are plant-based chemicals found in tea. They are responsible for the astringent bitter taste sometimes associated with tea. When you drink a cup of tea, it usually dissolves and remains clear unless the water is too cold or too alkaline¹.',
    },
    {
      text: 'Tannins occur in many different types of plants and food, but are especially present in oak galls², which have been used for centuries in Chinese medicine due to their health-giving properties. Tannins are often present in drinks and medicine because they are soluble in water, but how much they dissolve depends on factors like temperature and the chemical make-up of the liquid.',
    },
    { text: '🖼️ *[Photo of a cup of tea]* Caption: **Tannins exist in all types of tea**' },
  ],
  footnotes: ['In chemistry, an alkali is the opposite of an acid.', 'Abnormal growths on oak trees.'],
}

const diets: Passage = {
  id: 'childrens-diets',
  title: 'How children’s bodies have changed',
  skimTimer: true,
  paragraphs: [
    {
      label: 'A',
      text: 'The diets of children have changed dramatically over the last century due to the effect of technologies (such as improved transport, canning and refrigeration), social changes (such as the establishment of boarding schools) and evolving ideas about the nutritional needs of growing bodies. Before World War I, the meals of children and adults alike would typically consist of vegetables (often potatoes), large amounts of bread (often 0.5 kg/day) and soups with small amounts of meat.',
    },
    {
      label: 'B',
      text: 'Imagine a 12-year-old Australian boy from 1970 standing next to a 12-year-old boy from 2010. The boy from 2010 will probably be 3–5 cm taller and 7 kg heavier than his counterpart in 1970. He will also be 25% fatter. A lot of that fat will be around the waist. The 2010 school trousers won’t fit the boy from 1970: they will be 10 cm too big around the waist. Now imagine that the two boys have a running race of over 1,600 metres: the boy from 1970 will finish 300 metres ahead of his mate from 40 years in the future.',
    },
    {
      label: 'C',
      text: 'There are two chances in three that the boy from 1970 walked to school each day; there are three chances in four that the boy from 2010 is driven to school by mum or dad. There are four chances in five that in 1970 the boy was allowed to play unsupervised in the neighbourhood; there is only one chance in four that in 2010 the boy will be allowed to go down to the park on his own. The boy in 1970 probably played three or four different sports; the boy from 2010 plays one or none. It is 30 times more likely that the local river was the favourite play space of the boy from 1970 than it is for the boy today.',
    },
    {
      label: 'D',
      text: 'What has caused these dramatic changes in the space of a single generation? There are two main theories. Increasing overweight is caused by an energy imbalance: either energy intake (food) increases, or energy expenditure decreases, or both. The ‘Gluttony Theory’ argues that children are fatter because they are eating more than they used to, and more bad food (high energy density, high in fat and sugar, high in saturated fats). The ‘Sloth Theory’ argues that children are fatter because they are less active than they used to be. The two theories have battled it out in nutrition and physical activity journals for the last 10 years.',
    },
  ],
}

export const unit1: Unit = {
  id: 'reading-1',
  number: 1,
  title: 'Reading strategies',
  summary: 'Use the features of a passage, understand explanations, skim at exam speed and answer global questions.',
  skills: ['Features of a passage', 'Understanding explanations', 'Skimming and speed reading', 'Global understanding'],
  lessons: [
    {
      id: 'r1-0',
      title: 'How the Reading test works',
      minutes: 8,
      blocks: [
        {
          type: 'text',
          md: 'There are **two different Reading tests**: one for **Academic** and one for **General Training** candidates. Both last **60 minutes**, with **three sections** and **40 questions**. There is **no extra time** to copy answers onto the answer sheet, so that has to fit inside the hour.',
        },
        {
          type: 'table',
          caption: 'What you read',
          head: ['Module', 'Texts'],
          rows: [
            ['Academic', 'Three long texts of an academic nature, each harder than the one before'],
            ['General Training', 'A mix of long and short texts on general topics, including texts about work'],
          ],
        },
        {
          type: 'keypoints',
          title: 'The Reading paper tests whether you can…',
          items: [
            'identify the writer’s **overall purpose**',
            'follow **key arguments**',
            'identify **opinions and attitudes**',
            'locate **specific information**',
            'tell **main ideas** from supporting details',
            'take information from a text to complete a **diagram, summary, table or notes**',
          ],
        },
        {
          type: 'table',
          caption: 'Question types (12–13 questions per section, 1–3 types per section)',
          head: ['You write words or numbers', 'You choose a letter / option'],
          rows: [
            ['Sentence completion', 'Multiple choice'],
            ['Summary, note, table, flow-chart completion', 'Matching information / headings / features'],
            ['Short-answer questions', 'Matching sentence endings'],
            ['Diagram label completion', 'Summary completion (from a box)'],
            ['', 'True / False / Not Given · Yes / No / Not Given'],
          ],
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Read a wide **variety of texts** in English: news, science magazines, blogs. Speed matters as much as understanding, so practise reading quickly every day.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-0.check',
            title: 'Quick check',
            questions: [
              { kind: 'choice', id: 'a', prompt: 'How long is the Reading paper?', options: ['40 minutes', '60 minutes', '60 minutes + 10 minutes to transfer answers'], answer: 1 },
              { kind: 'choice', id: 'b', prompt: 'How many questions are there in total?', options: ['30', '40', '45'], answer: 1 },
              { kind: 'choice', id: 'c', prompt: 'Is the Reading test the same for Academic and General Training?', options: ['Yes', 'No, they are different tests'], answer: 1 },
            ],
          },
        },
      ],
    },
    {
      id: 'r1-1',
      title: 'Using the features of a passage',
      minutes: 14,
      blocks: [
        { type: 'text', md: 'Every Reading passage has features that help you before you read a single paragraph: the **heading**, **subheading**, **figures**, **captions** and **footnotes**.' },
        { type: 'passage', passage: tea },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-1.1',
            title: '1.1 Name the features',
            instructions: 'What is each part of the passage called? One feature (column) is not needed.',
            questions: (
              [
                ['1', '“Health-Tea”', 1],
                ['2', '“Sid Cowans looks at the health properties of a favourite drink”', 2],
                ['3', 'The block of text starting “If you are a tea drinker…”', 6],
                ['4', 'The photo of a cup of tea', 4],
                ['5', '“Tannins exist in all types of tea” (under the photo)', 5],
                ['6', '“¹ In chemistry, an alkali is the opposite of an acid.”', 0],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: p, options: features, answer: a })),
          },
        },
        { type: 'text', md: 'The **subheading** gives you the **context**, so it helps you predict what kind of information the passage contains.' },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-1.2',
            title: '1.2 Match headings to subheadings',
            instructions: 'One subheading is not needed.',
            optionBox: {
              items: [
                '1 Researchers disagree about whether social media is making us more isolated.',
                '2 Climatologists are assessing the impact of climate change on high-altitude bodies of water.',
                '3 James Clegg identifies two current trends that are expanding the role of science in high schools.',
                '4 Alan Parker outlines a recent breakthrough in technology.',
                '5 In the 19th century, a schoolgirl and a former travelling salesman helped turn the humble soap bar into an $18 billion industry.',
              ],
            },
            questions: (
              [
                ['A', 'Alpine Glacial Lakes', 1],
                ['B', 'Clean Dream', 4],
                ['C', 'Virtual Connections', 0],
                ['D', 'Creating Young Scientists', 2],
              ] as const
            ).map(([id, h, a]): Question => ({ kind: 'match', id, prompt: `**${id}** ${h}`, options: ['1', '2', '3', '4', '5'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-1.3',
            title: '1.3 Predict the content',
            instructions: 'Which passage (A–D above) would contain each type of information? You can use a letter more than once.',
            questions: (
              [
                ['1', 'arguments put forward by several different experts', 2],
                ['2', 'a description of a project in mountainous areas', 0],
                ['3', 'a discussion about the impact of technology on society', 2],
                ['4', 'research linked to trends in weather patterns', 0],
                ['5', 'a historical look at a successful business venture', 1],
                ['6', 'an argument presented from one expert’s point of view', 3],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D'], answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: '**Timing is everything.** Aim to finish each section in **under 20 minutes**:\n1. Skim the passage quickly (up to 3 min).\n2. Look at the questions to see what to find (up to 1 min).\n3. Read in detail and answer (12–13 min). If a question takes too long, move on.\n4. Use the last 3–4 minutes to transfer and check your answers.',
        },
        { type: 'text', md: 'Passages may include **footnotes** to explain technical terms. Other terms are explained **in the text itself**, or you can work them out from the **surrounding context**.' },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-1.4',
            title: '1.4 What do the terms mean?',
            optionBox: {
              items: ['A a taste similar to a lemon', 'B a chemical found in certain plants', 'C able to dissolve in liquid', 'D the opposite of acidic', 'E becoming cloudy', 'F a problem found on a type of tree'],
            },
            questions: (
              [
                ['1', 'tannin', 1],
                ['2', 'astringent', 0],
                ['3', 'alkaline', 3],
                ['4', 'oak gall', 5],
                ['5', 'soluble', 2],
              ] as const
            ).map(([id, t, a]): Question => ({ kind: 'match', id, prompt: `${id} **${t}**`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-1.5',
            title: '1.5 What helped you find each meaning?',
            questions: (
              [
                ['1', 'tannin', 1, '“tannins, which are plant-based chemicals found in tea”'],
                ['2', 'astringent', 1, '“the astringent bitter taste”'],
                ['3', 'alkaline', 0, 'Footnote 1'],
                ['4', 'oak gall', 0, 'Footnote 2'],
                ['5', 'soluble', 2, '“they are soluble in water, but how much they dissolve…”'],
              ] as const
            ).map(([id, t, a, why]): Question => ({
              kind: 'choice',
              id,
              prompt: `**${t}**`,
              options: ['a footnote', 'an explanation in the text', 'the surrounding context'],
              answer: a,
              explain: why,
            })),
          },
        },
      ],
    },
    {
      id: 'r1-2',
      title: 'Skimming and speed reading',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: '**Skimming** means reading quickly, concentrating on **content words** (nouns and verbs), to find the **main points**. It is *not* reading for detail. It also shows you how the information is organised, so you can find things faster later.\n\nIn the exam, aim to skim **100 words in 30 seconds**.',
        },
        {
          type: 'tip',
          kind: 'study',
          md: '**2.1** Press **Start**, skim each paragraph for about 30 seconds, then jump to the next one. Press **Done!** when you finish and see how you did against the target.',
        },
        { type: 'passage', passage: diets },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-2.2',
            title: '2.2 Where was it? (from memory!)',
            instructions: 'Without looking back at the passage, was this information near the beginning, in the middle, or near the end?',
            questions: (
              [
                ['1', 'a comparison of children now and in the past', 1],
                ['2', 'different hypotheses for the changes in weight', 2],
                ['3', 'a list of factors that brought about changes in our diet', 0],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: p, options: ['near the beginning', 'in the middle', 'near the end'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-2.3',
            title: '2.3 Which paragraph(s)?',
            instructions: 'Each idea in 2.2 is the main idea of one or more paragraphs. Now check the passage.',
            questions: [
              { kind: 'multi', id: '1', prompt: 'a comparison of children now and in the past', options: ['A', 'B', 'C', 'D'], answer: [1, 2] },
              { kind: 'multi', id: '2', prompt: 'different hypotheses for the changes in weight', options: ['A', 'B', 'C', 'D'], answer: [3] },
              { kind: 'multi', id: '3', prompt: 'a list of factors that brought about changes in our diet', options: ['A', 'B', 'C', 'D'], answer: [0] },
            ],
          },
        },
      ],
    },
    {
      id: 'r1-3',
      title: 'Global understanding',
      minutes: 6,
      blocks: [
        {
          type: 'text',
          md: 'Some questions are about the **whole passage**, for example choosing the best **title**, or describing the writer’s **tone** or attitude. Skimming gives you the overall picture you need.',
        },
        { type: 'tip', kind: 'note', md: 'Use the **📄 Passage** button to read the children’s diet passage again while you answer.' },
        { type: 'passage', passage: { ...diets, id: 'childrens-diets-2', skimTimer: false } },
        {
          type: 'quiz',
          quiz: {
            id: 'r1-3.1',
            title: '3.1 Choose the best title',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which title would be the most suitable for the passage?',
                options: [
                  'Children’s eating patterns mimic those of their parents',
                  'The rapid transformation occurring in children’s body size',
                  'A demonstrated positive link between diet and health in children',
                  'The impact of modern technology on today’s food production',
                ],
                answer: 1,
                explain: 'The passage is about how much children’s bodies have changed in one generation, and why.',
              },
              {
                kind: 'choice',
                id: '2',
                prompt: '**3.2** Which describes the writer’s tone?',
                options: [
                  'He is giving a neutral account of recent scientific research.',
                  'He is shocked that so many children are becoming overweight.',
                  'He feels enthusiastic about the progress that is being made.',
                  'He is doubtful that the situation will change in the near future.',
                ],
                answer: 0,
                explain: 'He reports facts and two competing theories without giving his own feelings.',
              },
            ],
          },
        },
      ],
    },
  ],
}
