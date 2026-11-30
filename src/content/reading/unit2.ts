import type { Passage, Unit } from '../types'

const ochre: Passage = {
  id: 'ochre',
  title: 'Ochre find reveals ancient knowledge of chemistry',
  subtitle: 'The oldest ochre-processing toolkits and workshop ever found have been unearthed, indicating that as far back as 100,000 years ago, humans had an understanding of chemistry.',
  paragraphs: [
    {
      text: 'South Africa’s Blombos Cave lies within a limestone cliff on the southern Cape coast, 300 km east of Cape Town. It’s known for its 75,000-year-old rich deposits of artefacts such as beads, bone tools and ochre engravings. Some engravings date as far back as 100,000 years.',
    },
    {
      text: 'Archaeologist Christopher S. Henshilwood from the University of Witwatersrand in Johannesburg and University of Bergen, Norway has been excavating at the site since 1992, and has reported the discovery of a mixture, rich in ochre, stored in two abalone shells. It dates back to the Middle Stone Age — 100,000 years ago. Ochre is a term used to describe a piece of earth or rock containing red or yellow oxides or hydroxides of iron. It can be used to make pigments, or paints, ranging from golden-yellow and light yellow-brown to a rich red. Its use spans the history of humans — from those living more than 200,000 years ago, to modern indigenous communities.',
    },
    {
      text: 'Made from an array of materials, this mixture, which could have functioned as wall, object and skin decoration or skin protection (acting in a similar way to modern-day sunscreen), indicates the early developments that occurred in the people who originally used the site.',
    },
    {
      text: '‘[Judging from] the complexity of the material that has been collected from different parts of the landscape and brought to the site, they [the people] must have had an elementary knowledge of chemistry to be able to combine these materials to produce this form. It’s not a straightforward process,’ said Henshilwood.',
    },
  ],
}

const ochre2: Passage = {
  id: 'ochre-2',
  title: 'Ochre find (continued)',
  paragraphs: [
    {
      text: 'The Blombos Cave discovery is the earliest-known example of a pigment- or paint-producing workshop. All of the materials were discovered at the same site, and they included an array of raw materials including samples of bone and charcoal, as well as pigment-producing equipment such as grindstones and hammerstones. Judging by the equipment, which shows signs of wear, Henshilwood and his team were able to deduce the process used to produce the ochre mixture.',
    },
    {
      text: 'First, the pieces of ochre were rubbed on quartzite slabs and crushed to produce a red powder. This was combined with ground-up mammal bone, the traces of which show signs that it was heated before being ground. The ochre powder and the bone pieces were mixed with charcoal, stone chips, quartz grains and a liquid (perhaps water) and was then transferred to abalone shells to be gently stirred before being ready for application.',
    },
  ],
}

const hydro: Passage = {
  id: 'hydropower',
  title: 'The power of water',
  paragraphs: [
    {
      text: 'Most hydropower plants rely on a dam that holds back water, creating a large reservoir behind it. Often, this reservoir is used as a recreational lake and is also known as the intake. Gates on the dam open and gravity pulls the water through the penstock, a line of pipe that leads to the turbine. Water builds up pressure as it flows through this pipe. The water strikes and turns the large blades of a turbine, which is attached to a generator above it by way of a shaft. As the turbine blades turn, so do a series of magnets inside the generator, producing alternating current (AC) by moving electrons. The transformer, located inside the powerhouse, takes the AC and converts it to higher-voltage current.',
    },
  ],
}

export const unit2: Unit = {
  id: 'reading-2',
  number: 2,
  title: 'Descriptive passages',
  summary: 'Scan for details, copy words from the passage correctly, and complete sentences, flow-charts, notes and diagrams.',
  skills: ['Scanning for detail', 'Short-answer questions', 'Sentence completion', 'Flow-chart, notes and diagram completion'],
  lessons: [
    {
      id: 'r2-1',
      title: 'Scanning for detail',
      minutes: 8,
      blocks: [
        { type: 'text', md: 'Passages get harder through the test: Section 1 is the easiest. Start every passage with a quick **skim** for the main idea.' },
        { type: 'passage', passage: { ...ochre, skimTimer: true } },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-1.1',
            title: '1.1 What is the main topic?',
            instructions: 'Skim for one minute, then choose.',
            questions: [{ kind: 'choice', id: '1', prompt: 'The passage is mainly about…', options: ['new discoveries in chemistry', 'the discovery of ancient objects', 'how international scientific teams work'], answer: 1 }],
          },
        },
        {
          type: 'text',
          md: '**Scanning** means searching the text quickly for **one specific piece of information**: a number, a name, a key word. Your eyes jump across the text looking only for that.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-1.2',
            title: '1.2 Scan for these words and numbers',
            instructions: 'Find each one in the passage as fast as you can, then answer.',
            questions: [
              { kind: 'choice', id: '1', prompt: 'What is **75,000** years old?', options: ['the deposits of artefacts', 'the ochre mixture', 'the oldest engravings'], answer: 0 },
              { kind: 'choice', id: '2', prompt: 'What dates back **100,000** years?', options: ['the beads only', 'some engravings and the ochre mixture', 'Blombos Cave itself'], answer: 1 },
              { kind: 'choice', id: '3', prompt: '**200,000** years ago…', options: ['people already used ochre', 'the cave was formed', 'abalone shells first appeared'], answer: 0 },
              { kind: 'multi', id: '4', prompt: 'Which **artefacts** are listed?', options: ['beads', 'bone tools', 'pottery', 'ochre engravings', 'coins'], answer: [0, 1, 3] },
            ],
          },
        },
      ],
    },
    {
      id: 'r2-2',
      title: 'Using words from the passage',
      minutes: 14,
      blocks: [
        {
          type: 'keypoints',
          title: 'Rules for “write words from the passage” questions',
          items: [
            'You’re told the **maximum number of words**: never go over it.',
            'Use **only words that are in the passage**, and copy the **spelling** exactly.',
            'You don’t need to change the words or join them together.',
            'Too many words or a spelling mistake = **wrong**.',
          ],
        },
        {
          type: 'tip',
          kind: 'test',
          md: '**TWO WORDS AND/OR A NUMBER** can be: one word · one word + a number · two words · two words + a number. A number written as a word still counts as a number (*twenty five trees* = one word and a number).\n\n*What TWO colours did the painter use?* → **black, white** (not *black-and-white*).',
        },
        {
          type: 'text',
          md: '**Short-answer questions** test whether you can find specific details. Use the **key words** in the question to find the right part of the passage, and check exactly **which detail** the question asks for.',
        },
        { type: 'passage', passage: ochre },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-2.1',
            title: '2.1 Short answers',
            instructions: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'Which of the **artefacts** mentioned are the **oldest**? {{blank}}', accept: ['engravings', 'ochre engravings', 'the engravings'] },
              { kind: 'gap', id: '2', prompt: 'When was the **material Henshilwood found** originally **made**? {{blank}}', accept: ['100,000 years ago', '100000 years ago', 'the Middle Stone Age', 'Middle Stone Age'] },
              { kind: 'gap', id: '3', prompt: 'What **two common materials** did ancient humans use to **obtain their ochre**? {{blank}}', accept: ['earth, rock', 'earth and rock', 'earth rock', 'rock, earth', 'rock and earth'], explain: 'You need both: earth AND rock.' },
              { kind: 'gap', id: '4', prompt: 'What did the ancient people use to **keep** their ochre mixture **in**? {{blank}}', accept: ['shells', 'abalone shells', 'two shells', 'two abalone shells'], explain: '“keep… in” = **stored in**' },
              { kind: 'gap', id: '5', prompt: '**Nowadays**, who makes use of ochre? {{blank}}', accept: ['indigenous communities', 'modern indigenous communities'], explain: '“nowadays” = **modern**' },
              { kind: 'gap', id: '6', prompt: 'Apart from painting, what else might ancient humans have **used ochre for**? {{blank}}', accept: ['skin protection'], explain: '“used for” = **functioned as**' },
            ],
          },
        },
      ],
    },
    {
      id: 'r2-3',
      title: 'Sentence and flow-chart completion',
      minutes: 16,
      blocks: [
        {
          type: 'text',
          md: 'Completion tasks test **paraphrase**. The sentence uses different words from the passage, but includes details that help you find the right place. Read **before and after** the words you find.',
        },
        { type: 'passage', passage: { ...ochre2, skimTimer: true } },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-3.4',
            title: '3.3–3.4 Sentence completion',
            instructions: 'Write NO MORE THAN THREE WORDS from the passage for each answer.',
            questions: [
              { kind: 'gap', id: '1a', prompt: 'Two **ingredients** used to make **paint** found in the cave were {{blank}}…', accept: ['bone', 'mammal bone', 'bone samples', 'bone pieces', 'charcoal'] },
              { kind: 'gap', id: '1b', prompt: '…and {{blank}}.', accept: ['charcoal', 'bone', 'mammal bone', 'bone samples', 'bone pieces'] },
              { kind: 'gap', id: '2a', prompt: 'Two examples of **tools** used to **make the paint** were {{blank}}…', accept: ['grindstones', 'hammerstones'] },
              { kind: 'gap', id: '2b', prompt: '…and {{blank}}.', accept: ['hammerstones', 'grindstones'] },
              { kind: 'gap', id: '3', prompt: 'The **scientists** used the {{blank}} on the equipment to help **work out** how the paint was made.', accept: ['signs of wear'], explain: 'scientists = Henshilwood and his team · work out = deduce' },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Take **highlighter pens** into the exam. Use a different colour for each task to mark the important parts of the text. It saves time when you check your answers.',
        },
        {
          type: 'text',
          md: 'A **flow-chart** shows the steps of a process. The information may **not** be in the same order as the passage. Before reading, decide what **type of word** each gap needs (noun? verb? plural?).',
        },
        {
          type: 'tip',
          kind: 'test',
          md: '**ONE WORD ONLY** means exactly that. Don’t add adjectives, adverbs or articles: *bone tools*, *abalone shells*, *gently stirred* and *the ochre* are all wrong.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-3.7',
            title: '3.7 How pigment was made in ancient times',
            instructions: 'Complete the flow-chart. Choose ONE WORD ONLY from the passages.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'A colourful {{blank}} was created by rubbing the ochre against pieces of quartzite.', accept: ['powder'], explain: 'colourful = red · created = produced · pieces of = slabs' },
              { kind: 'gap', id: '2', prompt: '⬇ Animal bones were {{blank}} and then crushed and added to the ochre.', accept: ['heated'], explain: 'crushed = ground up' },
              { kind: 'gap', id: '3', prompt: '⬇ The bones and ochre were mixed with other solids and the researchers believe {{blank}} was then added.', accept: ['liquid', 'water'] },
              { kind: 'gap', id: '4', prompt: '⬇ The mixture was poured into {{blank}} then mixed by hand.', accept: ['shells'], explain: 'poured into = transferred · mixed = stirred. Not “abalone shells”: that’s two words.' },
              { kind: 'gap', id: '5', prompt: '⬇ The final mixture was ready to use for either {{blank}} of walls…', accept: ['decoration'] },
              { kind: 'gap', id: '6', prompt: '…or as an early type of {{blank}} for the body.', accept: ['sunscreen'], explain: 'the body = skin' },
            ],
          },
        },
      ],
    },
    {
      id: 'r2-4',
      title: 'Note completion',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: '**Note completion** is like a flow-chart but can cover a **bigger part** of the passage, again not always in order. Use the **headings** in the notes to find your way.',
        },
        { type: 'passage', passage: ochre },
        { type: 'passage', passage: ochre2 },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-3.9',
            title: '3.9 Blombos Cave discovery',
            instructions: 'Complete the notes. Choose NO MORE THAN ONE WORD AND/OR A NUMBER from the passages.',
            questions: [
              { kind: 'gap', id: '1', prompt: '**Background**: location South Africa · the date digging began: {{blank}}', accept: ['1992'] },
              { kind: 'gap', id: '2', prompt: 'Previous ancient objects found in this area: {{blank}}', accept: ['beads', 'tools', 'engravings'], explain: 'Any of beads / tools / engravings. NOT “bone tools” or “ochre engravings” (two words).' },
              { kind: 'gap', id: '3', prompt: '…and {{blank}}', accept: ['tools', 'beads', 'engravings'] },
              { kind: 'gap', id: '4', prompt: '…and {{blank}}', accept: ['engravings', 'beads', 'tools'] },
              { kind: 'gap', id: '5', prompt: '**Recent findings**: a mixture containing a substance called {{blank}} (used to provide colour)', accept: ['ochre'] },
              { kind: 'gap', id: '6', prompt: 'equipment · a range of additional {{blank}} including animal bone and charcoal', accept: ['materials'] },
              { kind: 'gap', id: '7', prompt: '**Conclusion**: in prehistoric times, humans knew basic {{blank}}', accept: ['chemistry'] },
            ],
          },
        },
      ],
    },
    {
      id: 'r2-5',
      title: 'Diagram completion',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'In **diagram labelling** tasks you see a diagram and read a description of how it works. First study the diagram and imagine how it works: **how are the parts connected?** Then find each part in the text.',
        },
        { type: 'figure', name: 'r2-hydro', caption: 'Write NO MORE THAN ONE WORD from the text for each answer.' },
        { type: 'passage', passage: hydro },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-3.12',
            title: '3.12 Label the diagram',
            instructions: 'Write NO MORE THAN ONE WORD from the text for each answer.',
            questions: [
              { kind: 'gap', id: '1', prompt: '1 Reservoir or {{blank}}', accept: ['intake'] },
              { kind: 'gap', id: '2', prompt: '2 Generator containing {{blank}}', accept: ['magnets'] },
              { kind: 'gap', id: '3', prompt: '3 (the building around the transformer) {{blank}}', accept: ['powerhouse'] },
              { kind: 'gap', id: '4', prompt: '4 (connects the turbine to the generator) {{blank}}', accept: ['shaft'] },
              { kind: 'gap', id: '5', prompt: '5 (the pipe from the gate to the turbine) {{blank}}', accept: ['penstock'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r2-3.13',
            title: '3.13 Find the paraphrases',
            instructions: 'Which words in the text replace the words in bold?',
            questions: [
              { kind: 'gap', id: '1', prompt: 'The dam **helps contain** the water… → {{blank}}', accept: ['holds back'] },
              { kind: 'gap', id: '2', prompt: '…and **produces** a reservoir. → {{blank}}', accept: ['creating', 'creates'] },
              { kind: 'gap', id: '3', prompt: 'The water moves through a pipe and **increases in** pressure. → {{blank}}', accept: ['builds up'] },
              { kind: 'gap', id: '4', prompt: 'The water **rotates** the blades of a turbine… → {{blank}}', accept: ['turns'] },
              { kind: 'gap', id: '5', prompt: '…that is **connected** to a generator. → {{blank}}', accept: ['attached'] },
              { kind: 'gap', id: '6', prompt: 'The transformer **changes** the AC current **into** a more powerful one. → {{blank}}', accept: ['converts', 'converts to', 'converts it to'] },
            ],
          },
        },
      ],
    },
  ],
}
