import type { Passage, Question, Unit } from '../types'

const purposes = ['to add more / clarify a point', 'to show contrast / the opposite view', 'to give an example', 'to draw a conclusion / introduce a result']
const devices: [string, number][] = [
  ['moreover', 0],
  ['such as', 2],
  ['although', 1],
  ['for instance', 2],
  ['indeed', 0],
  ['therefore', 3],
  ['despite', 1],
  ['consequently', 3],
  ['in spite of', 1],
  ['in addition', 0],
  ['thus', 3],
  ['as a result', 3],
  ['similarly', 0],
  ['to illustrate this', 2],
  ['nonetheless', 1],
  ['in fact', 0],
  ['whilst', 1],
  ['hence', 3],
  ['furthermore', 0],
  ['though', 1],
]

const rooks: Passage = {
  id: 'rooks',
  title: 'Aesop’s fable ‘The crow and the pitcher’ more fact than fiction',
  subtitle: 'New research indicates that rooks, members of the crow family, are able to solve complex problems using tools.',
  paragraphs: [
    {
      text: 'In Aesop’s fictional fable ‘The crow and the pitcher’, a thirsty crow uses stones to raise the level of water in a jug to quench its thirst. A recent study demonstrates that rooks, birds belonging to the corvid (or crow) family, are in fact able to solve complex problems using tools and can easily master the same technique used in the story.',
    },
    {
      text: 'Christopher Bird of the University of Cambridge, who led the study, highlighted the importance of the findings, stating: ‘Corvids are remarkably intelligent, and in many ways rival the great apes in their physical intelligence and ability to solve problems. The only other animal known to complete a similar task is the orang-utan. This is remarkable considering their brain is so different to the great apes. Although it has been speculated in folklore, empirical tests are needed to examine the extent of their intelligence and how they solve problems.’',
    },
    {
      text: 'In their first experiment, the researchers varied the height of the water in a tube and the four rooks, which were the subject of the research, used stones to raise the water level to reach a worm floating on top. The clever birds proved very adept and were highly successful, regardless of the starting level of the water or the number of the stones needed. Two of the birds were successful on their first attempt in raising the water to the correct height whilst the other two birds needed a second try.',
    },
    {
      text: 'In addition to the speed with which they completed the task, the birds were also highly accurate in their ability, adding the exact number of stones needed to reach the worm. Furthermore, rather than attempting to reach the worm after each stone was dropped in, they apparently estimated the number needed from the outset, and waited until the appropriate water level was reached before dipping their beaks into the tube.',
    },
    {
      text: 'In the second experiment, the rooks were presented with stones that varied in size. Here, the rooks selected larger stones over smaller ones (though they didn’t do this straight away). The scientists speculate that the birds quickly realised that the larger stones displaced more water, and they were thus able to obtain the reward more quickly than by using small stones.',
    },
    {
      text: 'According to the team, in the final experiment, the rooks recognised that sawdust could not be manipulated in the same manner as water. Therefore, when presented with the choice between a tube half-filled with either sawdust or water, rooks dropped the pebbles into the tube containing water and not the sawdust.',
    },
    {
      text: 'Despite the fact that the study clearly demonstrates the flexible nature of tool use in rooks, they are not believed to use tools in the wild. ‘Wild tool use appears to be dependent on motivation,’ remarked Bird. ‘Rooks do not use tools in the wild because they do not need to, not because they can’t. They have access to other food that can be acquired without using tools.’ As Bird noted, that fits nicely with Aesop’s maxim, demonstrated by the crow: ‘Necessity is the mother of invention.’',
    },
  ],
}

const words: Passage = {
  id: 'word-evolution',
  title: 'Word frequency and the evolution of language',
  subtitle: 'In a finding that parallels the evolution of genes, researchers have shown that the more frequently a word is used, the less likely it is to change over long periods of time.',
  paragraphs: [
    { text: 'The question of why some words evolve rapidly through time while others are preserved — often with the same meaning in multiple languages — has long plagued linguists. Two independent teams of researchers have tackled this question from different angles, each arriving at a remarkably similar conclusion.' },
    { text: '“The frequency with which specific words are used in everyday language exerts a general and law-like influence on their rates of evolution,” writes Mark Pagel, author of one of two studies published this week.' },
    { text: 'Anyone who has tried to learn English will have been struck by its excess of stubbornly irregular verbs, which render grammatical rules unreliable. The past tense of regular verbs is formed by adding the suffix ‘-ed’, but this luxury is not afforded to their irregular kin. Over time, however, some irregular verbs ‘regularise’. For instance, the past tense of ‘help’ used to be ‘holp’, but now it is ‘helped’.' },
    { text: 'Mathematician Erez Lieberman, from Harvard University in Massachusetts, US, performed a quantitative study of the rate at which English verbs such as ‘help’ have become more regular with time. Of the list of 177 irregular verbs they took from Old English, only 98 are still irregular today. Amazingly, the changes they observed obey a very precise mathematical description: the half-life of an irregular verb is proportional to the square root of its frequency. In other words, they found that the more an irregular verb is used, the longer it will remain irregular.' },
    { text: 'A separate group of academics, led by evolutionary biologist Mark Pagel from the University of Reading, in the UK, used a statistical modelling technique to study the evolution of words from 87 different Indo-European languages.' },
    { text: '“Throughout its 8,000-year history, all Indo-European-language speakers have used a related sound to communicate the idea of ‘two’ objects — duo, due, deux, dos, etc.,” Pagel commented. “But,” he adds, “there are many different and unrelated sounds for the idea of, for example, a bird — uccello, oiseau, pouli, pajaro, vogel, etc.”' },
    { text: 'Before now, however, nobody had proposed a mechanism for why some words should evolve more quickly than others. According to Pagel, “our research helps us to understand why we can still understand bits of Chaucer [a medieval poet]” and points out that this likely explains “why we can instinctively recognise words in other Indo-European languages, just from their sounds”.' },
    { text: 'Psychologist and language expert Russell Gray, from the University of Auckland in New Zealand, was impressed by both findings.' },
    { text: '“Despite all the vagaries and contingencies of human history, it seems that there are remarkable regularities in the processes of language change,” he commented.' },
  ],
}

export const unit5: Unit = {
  id: 'reading-5',
  number: 5,
  title: 'Discursive passages',
  summary: 'Follow arguments through cohesive devices, spot whose opinion is whose, and match features to people.',
  skills: ['Cohesive devices', 'Theories and opinions', 'Matching features', 'Matching sentence endings'],
  lessons: [
    {
      id: 'r5-1',
      title: 'Discursive passages and cohesive devices',
      minutes: 18,
      blocks: [
        {
          type: 'text',
          md: 'Later passages are harder: they may present **contrasting arguments** or explain a **complex theory**. Writers use **cohesive devices** (linking words) to show how ideas connect. Spotting them tells you whether the next idea *adds*, *contrasts*, *gives an example* or *concludes*.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-1.1',
            title: '1.1 Why would a writer use each device?',
            questions: devices.map(([w, a]): Question => ({ kind: 'choice', id: w, prompt: `**${w}**`, options: purposes, answer: a })),
          },
        },
        { type: 'passage', passage: { ...rooks, skimTimer: true } },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-1.2',
            title: '1.2 Which nine cohesive devices appear in the passage?',
            questions: [
              {
                kind: 'multi',
                id: '1',
                prompt: 'Select all nine.',
                options: ['in fact', 'although', 'moreover', 'whilst', 'in addition', 'for instance', 'furthermore', 'though', 'consequently', 'thus', 'therefore', 'nonetheless', 'despite', 'hence'],
                answer: [0, 1, 3, 4, 6, 7, 9, 10, 12],
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-1.3',
            title: '1.3 Complete the sentences',
            optionBox: {
              items: [
                'A others needed several attempts.',
                'B experts think that they don’t do this in their natural habitat.',
                'C they achieved their goal sooner.',
                'D confirmed a fictional account.',
                'E helped us to understand a mysterious event.',
                'F only scientific studies can prove this.',
                'G they were able to protect themselves.',
                'H consistently rejected one particular type.',
              ],
            },
            questions: (
              [
                ['1', 'A new study has **actually**', 3],
                ['2', 'The intelligence of birds has been suggested in stories, **but**', 5],
                ['3', 'Half of the birds in the experiment were immediately successful; **however**,', 0],
                ['4', 'The birds promptly realised the advantage of using big stones, **and so**', 2],
                ['5', 'The research showed rooks can use tools with ease, **though**', 1],
                ['6', 'The rooks worked out the properties of different materials **and as a result**,', 7],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-1.4',
            title: '1.4 Find the synonyms in the passage',
            instructions: 'Which cohesive device in the passage means the same as the bold words in 1.3?',
            questions: [
              { kind: 'gap', id: '1', prompt: '**actually** = {{blank}}', accept: ['in fact'] },
              { kind: 'gap', id: '2', prompt: '**but** = {{blank}}', accept: ['although'] },
              { kind: 'gap', id: '3', prompt: '**however** = {{blank}}', accept: ['whilst'] },
              { kind: 'gap', id: '4', prompt: '**and so** = {{blank}}', accept: ['thus'] },
              { kind: 'gap', id: '5', prompt: '**though** = {{blank}}', accept: ['despite', 'despite the fact that'] },
              { kind: 'gap', id: '6', prompt: '**and as a result** = {{blank}}', accept: ['therefore'] },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Ideas are also linked by phrases that point back: *the findings*, *This is remarkable…*, *Here, the rooks…* Noticing these links in long passages will improve your **Writing** too.',
        },
      ],
    },
    {
      id: 'r5-2',
      title: 'Identifying theories and opinions',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'Academic texts often include the **views of experts**. Direct quotes have quotation marks, but views can also be reported **indirectly** with verbs like *believes, speculates, notes* or phrases like *according to*.',
        },
        { type: 'passage', passage: rooks },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-2.1',
            title: '2.1–2.2 Reporting verbs',
            questions: [
              {
                kind: 'gap',
                id: '1',
                prompt: '*Christopher Bird… {{blank}} that Corvids are remarkably intelligent.* Which verb shows this is Bird’s view, not the writer’s?',
                accept: ['believes'],
              },
              {
                kind: 'multi',
                id: '2',
                prompt: 'Which words in the passage introduce an expert’s view? (three verbs + one preposition)',
                options: ['speculate', 'demonstrates', 'remarked', 'varied', 'noted', 'according to', 'presented with'],
                answer: [0, 2, 4, 5],
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-2.3',
            title: '2.3 Put the opinions in the order they appear',
            optionBox: {
              items: [
                'A We imagine that the rooks were soon able to appreciate the advantage of using different-sized tools.',
                'B Tool use in rooks demonstrates a common English saying.',
                'C Using tools in their natural habitat is simply not necessary for rooks.',
                'D Rooks are as intelligent as the most intelligent of animals.',
                'E In their natural setting, rooks can obtain food without using tools.',
                'F The ability of rooks is surprising, given the lack of similarities between the brains of birds and mammals.',
              ],
            },
            questions: [3, 5, 0, 2, 4, 1].map(
              (a, i): Question => ({ kind: 'match', id: String(i + 1), prompt: `Appears ${['1st', '2nd', '3rd', '4th', '5th', '6th'][i]}`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a }),
            ),
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Read the **Education, Health or Science** sections of international newspapers and magazines (*The Guardian, The Australian, The New Zealand Herald, The New Yorker, The Washington Post*) for reports on academic studies.',
        },
      ],
    },
    {
      id: 'r5-3',
      title: 'Matching features',
      minutes: 16,
      blocks: [
        {
          type: 'text',
          md: '**Matching features** tasks are used with passages that mention different **people, places, years or things**. You match statements (paraphrases) to options in a box. Sometimes you match a person to a **study or action**, not just an opinion.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'The questions are **not in passage order**, and people may appear in **several places**. Scan the whole passage and **highlight every mention** of each name. Some options may be distractors you don’t use.',
        },
        { type: 'passage', passage: words },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-3.2',
            title: '3.2 Match each statement with the correct researcher',
            optionBox: { title: 'Researchers', items: ['A Pagel', 'B Lieberman', 'C Gray'] },
            questions: (
              [
                ['1', 'We are able to recognise certain words used by people in other cultures.', 0, '“we can instinctively recognise words in other Indo-European languages”'],
                ['2', 'Regardless of what happens in the world, there appear to be fixed rules that govern the way words alter over time.', 2, '“Despite all the vagaries… remarkable regularities in the processes of language change”'],
                ['3', 'Words that don’t follow a standard pattern will remain that way if they are used often.', 1, '“the more an irregular verb is used, the longer it will remain irregular”'],
                ['4', 'Certain words have kept a similar sound across many years and many countries.', 0, '“a related sound… ‘two’… duo, due, deux, dos”'],
                ['5', 'We focused on the historical changes that have occurred in one particular language.', 1, 'Lieberman studied English verbs from Old English. You match the person to the **study**.'],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C'], answer: a, explain: why })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-3.4',
            title: '3.3–3.4 Check your technique',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which statement appears **first** in the passage?',
                options: ['5 (one particular language)', '1 (recognise words)', '2 (fixed rules)'],
                answer: 0,
                explain: 'Order in the passage: 5, 3, 4, 1, 2.',
              },
              {
                kind: 'multi',
                id: '2',
                prompt: 'Which words show that someone other than the writer expressed an idea?',
                options: ['writes', 'commented', 'adds', 'performed', 'proposed', 'according to', 'points out', 'took'],
                answer: [0, 1, 2, 4, 5, 6],
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r5-3.5',
            title: '3.5 Matching sentence endings',
            optionBox: {
              items: [
                'A regular and irregular verbs change at different rates.',
                'B there are surprising similarities in the way different languages evolve.',
                'C eventually, some irregular verbs become regular.',
                'D some words stay the same over hundreds of years while others change quite quickly.',
                'E some verbs gradually become irregular over time.',
              ],
            },
            questions: (
              [
                ['1', 'For a long time, language experts have asked why', 3],
                ['2', 'The English verb ‘help’ proves that', 2],
                ['3', 'While cultures vary a great deal around the world,', 1],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E'], answer: a })),
          },
        },
      ],
    },
  ],
}
