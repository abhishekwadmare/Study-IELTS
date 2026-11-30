import type { Passage, Question, Unit } from '../types'

const adjectives: [string, boolean][] = [
  ['diverse', true],
  ['disastrous', false],
  ['unspoilt', true],
  ['biased', false],
  ['accomplished', true],
  ['vulnerable', false],
  ['productive', true],
  ['realistic', true],
  ['confusing', false],
  ['irrelevant', false],
  ['sophisticated', true],
  ['harsh', false],
  ['catastrophic', false],
  ['efficient', true],
  ['monotonous', false],
  ['distorted', false],
  ['thorough', true],
  ['influential', true],
  ['prominent', true],
  ['dated', false],
]

const mies: Passage = {
  id: 'living-with-mies',
  title: 'Living with Mies',
  subtitle: 'Lafayette Park is a group of modernist townhouses in the US designed by the architect Mies van der Rohe.',
  paragraphs: [
    {
      text: 'A few blocks east of downtown Detroit sits Lafayette Park, an enclave of single- and two-storey modernist townhouses set amid a forest of locust trees. Like hundreds of developments nationwide, they were the result of postwar urban renewal; unlike almost all of them, it had a trio of world-class designers behind it: Ludwig Hilbersheimer as urban planner; Alfred Caldwell as landscape designer; and Mies van der Rohe as architect.',
    },
    {
      text: 'The townhouses were built between 1958 and 1962 on land previously occupied by a working-class neighbourhood. While much of Detroit began a steep decline soon after, Lafayette Park stayed afloat, its residents bucking the trend of suburban flight. Lafayette Park today is one of the most racially integrated neighbourhoods in the city. It is economically stable, despite the fact that Detroit has suffered enormous population loss.',
    },
    {
      text: 'We wanted to know what residents think about this unique modernist environment created by a famous architect, and how they confront and adapt it to meet their needs. During our research, we were struck by the casual attitude that many residents have toward the architecture. Then again, Detroit has an abundance of beautiful housing options: one can live in a huge Victorian mansion, a beautiful arts and crafts house or a cavernous loft-conversion space in a former factory. Living in a townhouse built by a renowned architect isn’t as noteworthy as one might think. At the same time, such nonchalance is a mark of success: the homes are great because they work, not because they come affixed with a famous name.',
    },
    {
      text: 'Indeed, their beauty isn’t always obvious. There is a kind of austere uniformity to the Lafayette Park townhouses when viewed from the outside. Some visitors find them unappealing; one contractor described them as ‘bunkers’. The interior layouts are nearly identical. The units are compact in size and some people find them too small, though the floor-to-ceiling windows on the front and back of each building open the living spaces to the outside.',
    },
    {
      text: 'While they may have strong aesthetic preferences, the residents we spoke with do not necessarily favour mid-century modernism in their interiors or architecture. But they make it work: several people remarked on the way the interiors in the Lafayette Park townhouses can function as blank canvases for a variety of decorating styles. Indeed, the best design doesn’t force a personality on its residents. Instead, it helps them bring out their own.',
    },
  ],
}

const meerkats: Passage = {
  id: 'meerkat-study',
  title: 'Meerkat study',
  paragraphs: [
    {
      text: 'Dr Alex Thornton from the University of Cambridge recently led a study into meerkat society. Meerkats are highly social mongooses that live in large social groups and take turns foraging for food and standing guard to look out for predators. Research has shown that the animals have their own traditions within their group. For example, while members of one meerkat troop will consistently rise very early, those of another will emerge from their burrows much later in the morning.',
    },
    {
      text: 'In an attempt to assess whether meerkats simply copy these behaviour patterns or are taught them, Thornton and his team travelled to the Kalahari Desert and set a series of tests for a group in the wild. One test involved putting a scorpion (the meerkats’ favourite food) into a transparent container. The meerkats had to work out how to open the opaque lid of the container in order to reach the scorpion inside. The tests showed that the more subordinate juvenile members of meerkat troops are the most innovative when it comes to foraging — these low-ranking males were best at solving problems and obtaining the treat. However, Dr Thornton conceded that the meerkats didn’t ever appear to work out that it was the opaque surface of the box that they should attack in preference to the transparent ones. So, this may simply be evidence of persistence rather than actual intelligence.',
    },
  ],
}

export const unit7: Unit = {
  id: 'reading-7',
  number: 7,
  title: 'Opinions and attitudes',
  summary: 'Read argumentative texts for tone, tell views from claims, answer Yes/No/Not Given, and complete summaries.',
  skills: ['Argumentative texts', 'Views vs claims', 'Yes / No / Not Given', 'Summary completion'],
  lessons: [
    {
      id: 'r7-1',
      title: 'Argumentative texts',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'The hardest texts come in **Section 3**. They may argue **for or against** an idea, or discuss several arguments. The writer’s **choice of words**, especially adjectives, shows their **attitude**.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r7-1.1',
            title: '1.1 Positive or negative tone?',
            questions: adjectives.map(([w, pos]): Question => ({ kind: 'choice', id: w, prompt: `**${w}**`, options: ['positive', 'negative'], answer: pos ? 0 : 1 })),
          },
        },
        { type: 'passage', passage: { ...mies, skimTimer: true } },
        {
          type: 'reflect',
          prompt: '**1.2** Skim the passage in two minutes, then read again. Which adjectives suggest a personal opinion or attitude?',
          model: 'modernist · world-class · steep (decline) · (racially) integrated · (economically) stable · enormous · unique · casual · beautiful · huge · cavernous · renowned · great · famous · austere · unappealing · strong (aesthetic preferences)',
        },
      ],
    },
    {
      id: 'r7-2',
      title: 'Yes / No / Not Given',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: '**Yes / No / Not Given** questions ask whether statements match the **writer’s views or claims**. A **view** is a personal opinion. A **claim** is something the writer presents as fact.\n\nIt’s like True / False / Not Given, but T/F/NG is about **facts**, while Y/N/NG asks you to interpret **what the writer thinks**.',
        },
        { type: 'passage', passage: mies },
        {
          type: 'quiz',
          quiz: {
            id: 'r7-2.1',
            title: '2.1 View or claim?',
            questions: (
              [
                ['1', 'Like hundreds of developments nationwide, they were the result of post-war urban renewal.', 1],
                ['2', 'While much of Detroit began a steep decline soon after, Lafayette Park stayed afloat.', 1],
                ['3', 'Detroit has an abundance of beautiful housing options.', 0],
                ['4', 'There is a kind of austere uniformity to the Lafayette Park townhouses when viewed from the outside.', 0],
                ['5', 'Indeed, the best design doesn’t force a personality on its residents.', 0],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `*${p}*`, options: ['a view (opinion)', 'a claim (stated as fact)'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r7-2.2',
            title: '2.2 Yes, No or Not Given?',
            questions: (
              [
                ['1', 'It is the era in which Lafayette Park was developed that makes it special.', 1, 'Hundreds were built then; it’s the **three famous designers** that made it unique.'],
                ['2', 'Since 1962, many people have moved away from Detroit.', 0, '“much of Detroit began a steep decline… suburban flight… enormous population loss”'],
                ['3', 'Mies van der Rohe’s designs influenced other architects in Detroit.', 2, 'We’re only told Mies designed Lafayette Park; nothing about other architects.'],
                ['4', 'The exterior of each building in Lafayette Park has a distinct style.', 1, 'There is “a kind of **austere uniformity**”: they all look alike.'],
                ['5', 'Good architecture allows its occupants to reveal their identity.', 0, '“the best design… helps them bring out their own [personality]”'],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'choice', id, prompt: `${id} ${p}`, options: ['Yes', 'No', 'Not Given'], answer: a, explain: why })),
          },
        },
      ],
    },
    {
      id: 'r7-3',
      title: 'Summary completion',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'There are two types of **summary completion**: with a **box of answers** (words from the passage or synonyms), and **without a box** (you copy words from the passage). Either way, grammar is your best friend: work out **what type of word** each gap needs.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'A summary is made of **complete, connected sentences**, not notes. So: read and understand the summary → decide the word type for each gap → find and read the matching part of the passage → choose the word that fits **exactly**.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r7-3.1',
            title: '3.1 What type of word is it?',
            questions: (
              [
                ['A', 'settled', ['verb or adjective', 'noun', 'adverb'], 0],
                ['B', 'adapt', ['noun', 'verb', 'adjective'], 1],
                ['C', 'neutral', ['verb', 'adjective', 'adverb'], 1],
                ['D', 'poor', ['adjective or noun', 'verb', 'adverb'], 0],
                ['E', 'afford', ['adjective', 'noun', 'verb'], 2],
                ['F', 'strongly', ['adjective', 'adverb', 'verb'], 1],
              ] as const
            ).map(([id, w, opts, a]): Question => ({ kind: 'choice', id, prompt: `**${id}** ${w}`, options: [...opts], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r7-3.3',
            title: '3.3 The residents of Lafayette Park',
            instructions: 'Complete the summary using the list of words A–F.',
            optionBox: { items: ['A settled', 'B adapt', 'C neutral', 'D poor', 'E afford', 'F strongly'] },
            questions: (
              [
                ['1', 'Lafayette Park was originally quite a **(1)**…… area of Detroit.', 3, '“previously occupied by a working-class neighbourhood”'],
                ['2', 'Nowadays, the area is unusual because its residents are more **(2)**…… than those in other areas of the city.', 0, 'They stayed while others left (“bucking the trend of suburban flight”).'],
                ['3', 'In general, the residents feel quite **(3)**…… about the famous architecture they live in.', 2, '“the casual attitude that many residents have toward the architecture”'],
                ['4', 'But the residents do appreciate the fact that they can **(4)**…… the townhouses and make them their own.', 1, '“how they confront and adapt it to meet their needs”'],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'match', id, prompt: p, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a, explain: why })),
          },
        },
        { type: 'tip', kind: 'test', md: 'Use the **title of the summary** to find the part of the passage you need. In word-from-the-passage tasks, a **hyphenated word** (e.g. *long-term*) counts as **one word**.' },
        { type: 'passage', passage: { ...meerkats, skimTimer: true } },
        {
          type: 'quiz',
          quiz: {
            id: 'r7-3.6',
            title: '3.5–3.6 Summary without a box',
            instructions: 'Choose ONE WORD ONLY from the text for each answer.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'A recent study at Cambridge University discovered that different meerkat groups {{blank}} at different times of the day. *(verb)*', accept: ['rise', 'emerge'] },
              { kind: 'gap', id: '2', prompt: 'Young, male meerkats were more {{blank}} than other members of their social groups when it came to problem solving. *(adjective)*', accept: ['innovative'] },
              { kind: 'gap', id: '3', prompt: 'If they opened the container, they were rewarded with a {{blank}}. *(noun)*', accept: ['treat', 'scorpion'] },
              { kind: 'gap', id: '4', prompt: 'The meerkats never learned that it was the {{blank}} part of the container that they needed to open. *(adjective)*', accept: ['opaque'] },
            ],
          },
        },
      ],
    },
  ],
}
