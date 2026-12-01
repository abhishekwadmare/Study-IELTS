import type { Question, Unit } from '../types'

const VERBS = 'lift · pour · leave · drain · add · put · tear · mix · press · soak · dry · place · slide · beat'

const PASSIVE_MODEL =
  'The diagram explains how recycled paper is made from old newspapers. First, some newspaper is torn into small pieces and put into a bowl. Then, 250 ml of water is added and it is left to soak for up to an hour. Next, using an electric mixer, the mixture is beaten for about 45 seconds until a pulp is formed. When it is ready, the pulp is poured into a shallow tray and a further 100 ml of water is added. It is mixed together by hand. After this, the pulp mixture is carefully lifted out of the tray using a piece of mesh and the water is allowed to drain. Next, an old newspaper is opened up and the pulp mixture is placed inside. Then, the paper is pressed down with a rolling pin and any excess water is forced out. Finally, the new paper is left to dry in a warm place for at least 24 hours.'

export const unit3: Unit = {
  id: 'writing-3',
  number: 3,
  title: 'Task 1: Describing diagrams',
  summary: 'Understand a process diagram, describe it in the passive with clear sequencing, and use vocabulary accurately.',
  skills: ['Understanding a diagram', 'Describing a process', 'Coherence and cohesion', 'Lexical Resource: accuracy'],
  module: 'academic',
  lessons: [
    {
      id: 'w3-1',
      title: 'Understanding a diagram',
      minutes: 12,
      blocks: [
        { type: 'text', md: 'A **diagram** is another kind of visual. Spend a little time understanding it before you write, and include **all the most relevant** information.' },
        { type: 'figure', name: 'w3-paper' },
        {
          type: 'tip',
          kind: 'test',
          md: 'You only have 20 minutes, so find the key information in a minute or two. Write the **verbs** for each stage on the diagram itself, so you don’t miss a step.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-1.2',
            title: '1.2 Which verb fits each stage?',
            instructions: `Verbs: ${VERBS}. (Several can fit some stages: type one.)`,
            questions: (
              [
                ['1', 'Stage 1', ['tear']],
                ['2', 'Stage 2', ['pour', 'add', 'soak', 'leave']],
                ['3', 'Stage 3', ['beat', 'mix']],
                ['4', 'Stage 4', ['pour', 'add']],
                ['5', 'Stage 5', ['mix']],
                ['6', 'Stage 6', ['slide']],
                ['7', 'Stage 7', ['lift', 'drain']],
                ['8', 'Stage 8', ['place', 'put', 'press']],
                ['9', 'Stage 9', ['leave', 'dry']],
              ] as const
            ).map(([id, p, accept]): Question => ({ kind: 'gap', id, prompt: `${p}: {{blank}}`, accept: [...accept] })),
          },
        },
        { type: 'text', md: 'Diagrams often include **labels** naming objects you aren’t expected to know. Use them in your description.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-1.3',
            title: '1.3 Use the labels',
            questions: [
              { kind: 'gap', id: '1a', prompt: 'You need old newspapers, a {{blank}} to hold the mixture…', accept: ['bowl'] },
              { kind: 'gap', id: '1b', prompt: '…and a {{blank}} containing 250 ml of water.', accept: ['jug'] },
              { kind: 'gap', id: '2', prompt: 'An {{blank}} is used to form the mixture into a pulp.', accept: ['electric mixer'] },
              { kind: 'gap', id: '3', prompt: 'The pulp is poured into a {{blank}}.', accept: ['tray', 'shallow tray'] },
              { kind: 'gap', id: '4', prompt: 'Some {{blank}} is used to lift the pulp out of the water.', accept: ['mesh'] },
              { kind: 'gap', id: '5', prompt: 'A {{blank}} is used to flatten the pulp and press the water out.', accept: ['rolling pin'] },
            ],
          },
        },
        { type: 'tip', kind: 'study', md: 'Draw your own diagram of an everyday machine at home (a washing machine, a kettle). Divide it into stages and describe it.' },
      ],
    },
    {
      id: 'w3-2',
      title: 'Describing a process: coherence and cohesion',
      minutes: 25,
      blocks: [
        {
          type: 'text',
          md: 'Your answer is marked for **coherence** (is it easy to understand?) and **cohesion** (are the ideas connected?). Organise ideas logically and link them. Your answer must **not** be a list of separate sentences.',
        },
        { type: 'figure', name: 'w3-paper' },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-2.1',
            title: '2.1 Put the description together',
            optionBox: {
              items: [
                'A place the pulp mixture inside.',
                'B beat the mixture for about 45 seconds until it forms a pulp.',
                'C leave your new paper to dry in a warm place for at least 24 hours.',
                'D make recycled paper from old newspapers.',
                'E tear some newspaper into small pieces and put them in a bowl.',
                'F lift the pulp mixture out of the tray, allowing the water to drain.',
                'G press the paper down and force out any excess water.',
                'H leave the paper to soak for up to an hour.',
                'I pour the pulp into a shallow tray and add a further 100 ml of water. Mix it together by hand.',
              ],
            },
            questions: (
              [
                ['1', 'The diagram explains how to', 3],
                ['2', 'First,', 4],
                ['3', 'Then, add 250 ml of water and', 7],
                ['4', 'Next, using an electric mixer,', 1],
                ['5', 'When it is ready,', 8],
                ['6', 'Then, use a piece of mesh to carefully', 5],
                ['7', 'Next, open up an old newspaper and', 0],
                ['8', 'Then, use a rolling pin to', 6],
                ['9', 'Finally,', 2],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answer: a })),
          },
        },
        {
          type: 'table',
          caption: 'Processes are usually described in the passive',
          head: ['Active', 'Passive'],
          rows: [['First, **tear** some newspaper into small pieces.', 'First, some newspaper **is torn** into small pieces.']],
        },
        {
          type: 'write',
          task: {
            id: 'w3-paper',
            title: '2.2 Rewrite the process in the passive',
            prompt:
              '**Describe how recycled paper is made from old newspapers**, using the passive voice and sequencing words (*First, Then, Next, When, After this, Finally*). Start: *The diagram explains how recycled paper is made from old newspapers. First, some newspaper is torn into small pieces and put into a bowl. Then, …*',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: PASSIVE_MODEL,
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-2.3',
            title: '2.3 Sequencing words',
            questions: [
              {
                kind: 'multi',
                id: '1',
                prompt: 'Which words start the sentences in the model description, organising and linking the stages?',
                options: ['First', 'Then', 'Next', 'When', 'After this', 'Finally', 'However', 'Because'],
                answer: [0, 1, 2, 3, 4, 5],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'w3-3',
      title: 'Lexical Resource: being accurate',
      minutes: 15,
      blocks: [
        {
          type: 'tip',
          kind: 'test',
          md: 'For a good **Lexical Resource** score, use a **wide range** of vocabulary (don’t repeat the same common words) and use it **accurately** (no mistakes).',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-3.1',
            title: '3.1 Correct the spelling mistake',
            questions: (
              [
                ['1', 'The **goverment** increased spending in 1988 and again in 1998.', 'government'],
                ['2', 'The chart shows the **persentage** of students who have access to the internet.', 'percentage'],
                ['3', 'We can see the **diffrent** sports enjoyed by each age group.', 'different'],
                ['4', 'These figures remained steady **untill** 1990, when they rose steeply.', 'until'],
                ['5', 'The charts show the energy use of four different **contries**.', 'countries'],
                ['6', 'The highest rise occurred **betwen** 1970 and 1990.', 'between'],
                ['7', 'This figure had **dicreased** by 50% by the end of this decade.', 'decreased'],
                ['8', 'The budget for transport **incresed** considerably over this time.', 'increased'],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'gap', id, prompt: `${p} → {{blank}}`, accept: [a] })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-3.2',
            title: '3.2 Choose the most accurate word',
            instructions: 'percentage · number · means · method · amount · factors · figures',
            questions: (
              [
                ['1', 'The **number** of traffic on the road continues to increase.', 'amount'],
                ['2', 'The diagram shows the **way** for making canned food.', 'method'],
                ['3', 'The **amount** of children without a computer at home is higher in Newtown.', 'number'],
                ['4', 'The chart shows figures for four different **ways** of transport.', 'means'],
                ['5', 'Another significant figure is the **percent** of the budget spent on recruiting staff.', 'percentage'],
                ['6', 'The chart clearly shows the **reasons** that led to the current energy problems.', 'factors'],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'gap', id, prompt: `${p} → {{blank}}`, accept: [a] })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w3-3.3',
            title: '3.3 Use the right form of the word',
            questions: [
              { kind: 'gap', id: '1', prompt: 'The {{blank}} between the two is only 9%. (different)', accept: ['difference'] },
              { kind: 'gap', id: '2', prompt: 'This involved a great deal of hard {{blank}}. (work)', accept: ['work'] },
              { kind: 'gap', id: '3', prompt: 'The chart shows several areas we tend to take for granted in our {{blank}}. (live)', accept: ['lives'] },
              { kind: 'gap', id: '4', prompt: 'In the older group, there was a dramatic {{blank}} in 2000. (increase)', accept: ['increase'] },
              { kind: 'gap', id: '5', prompt: 'The {{blank}} rate of women increased far more than that of men. (attend)', accept: ['attendance'] },
              { kind: 'gap', id: '6', prompt: 'There was a {{blank}} decrease from 2005 to 2010. (slight)', accept: ['slight'] },
              { kind: 'gap', id: '7', prompt: 'How many people make use of the local {{blank}} centre. (sport)', accept: ['sport', 'sports'] },
              { kind: 'gap', id: '8', prompt: 'We often go on {{blank}} trips to museums and art galleries. (education)', accept: ['educational'] },
            ],
          },
        },
      ],
    },
  ],
}
