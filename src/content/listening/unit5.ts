import type { Question, Unit } from '../types'

const parts = ['a pipe', 'a wheel', 'a pump', 'a spring', 'a storage tank', 'a grille / filter']
const verbs = ['spin', 'turn', 'pop', 'hold', 'wind', 'generate', 'wrap', 'pull', 'explode', 'push', 'rotate', 'hit', 'drag', 'activate', 'force']
const heard = new Set(['turn', 'pop', 'hold', 'wind', 'generate', 'wrap', 'pull', 'explode', 'push', 'rotate', 'activate'])

export const unit5: Unit = {
  id: 'listening-5',
  number: 5,
  title: 'Listening for actions and processes',
  summary: 'Name the parts of a machine, follow how it moves, and track each step of a process.',
  skills: ['Understanding mechanical parts', 'Describing actions', 'Describing a process', 'Labelling a diagram'],
  lessons: [
    {
      id: 'l5-1',
      title: 'Understanding mechanical parts',
      minutes: 16,
      blocks: [
        { type: 'text', md: 'In **diagram completion** tasks you may need to label the parts of a machine or device while someone explains how it works.' },
        { type: 'figure', name: 'u5-parts' },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-1.1',
            title: '1.1 What machine parts can you see?',
            questions: parts.map((_, i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `Picture **${i + 1}**`, options: parts, answer: i })),
          },
        },
        { type: 'audio', track: 19, title: 'Extracts A–F from different talks' },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-1.2',
            title: '1.2 Match the extracts to the pictures',
            track: 19,
            questions: [
              ['A', 'At the bottom of the system there is a storage tank…', 4],
              ['B', 'A small spring in the centre causes the toy…', 3],
              ['C', 'The water passes through the pipe and…', 0],
              ['D', 'The water in the pool was becoming quite polluted so a pump…', 2],
              ['E', 'There is a very fine grille at different points…', 5],
              ['F', 'There is a wheel on the side, which is attached to…', 1],
            ].map(([id, p, a]): Question => ({ kind: 'match', id: id as string, prompt: `**${id}** *${p}*`, options: ['1', '2', '3', '4', '5', '6'], answer: a as number })),
          },
        },
        { type: 'figure', name: 'u5-popper' },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-1.3',
            title: '1.3 Before you listen',
            instructions: 'Parts: A cooling fan · B storage · C detonator · D party starter · E motor · F winder',
            questions: [
              { kind: 'choice', id: '1', prompt: 'There are 4 questions and 6 options. How many extra answers are there?', options: ['one', 'two', 'three'], answer: 1 },
              {
                kind: 'multi',
                id: '3',
                prompt: 'Which verbs do you think you might hear? (Pick all you expect, then listen and check in 1.6.)',
                options: verbs,
                answer: verbs.map((v, i) => (heard.has(v) ? i : -1)).filter((i) => i >= 0),
                explain: 'You hear: turn, pop, hold, wind, generate, wrap, pull, explode, push, rotate, activate. Not: spin, hit, drag, force.',
              },
            ],
          },
        },
        { type: 'audio', track: 20, title: 'The Party Popper Machine' },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-1.4',
            title: '1.4 Label the diagram',
            instructions: 'Choose the correct letter, A–F.',
            track: 20,
            optionBox: { title: 'Parts', items: ['A cooling fan', 'B storage', 'C detonator', 'D party starter', 'E motor', 'F winder'] },
            questions: [
              { kind: 'match', id: '1', prompt: 'Label 1', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 3, explain: '“The party starter… located on the top of the base at the front.”' },
              { kind: 'match', id: '2', prompt: 'Label 2', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 4, explain: '“A small motor that’s housed directly under the box at the front.”' },
              { kind: 'match', id: '3', prompt: 'Label 3', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 1, explain: '“The base… can also hold up to 10 spare party poppers.”' },
              { kind: 'match', id: '4', prompt: 'Label 4', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 2, explain: '“The spiky wheel that is attached to the loaded party popper. I call this the detonator!”' },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'note',
          md: '**1.5 The distractors:** **F winder**: he wanted one but *couldn’t find a way to attach* it. **A cooling fan**: not needed, because the legs raise the base so the motor *doesn’t overheat*.',
        },
        {
          type: 'transcript',
          track: 20,
          md: 'Hello, I’ve come along to tell you about an invention of mine called the Party Popper Machine. Here is a diagram of the machine and I’ll just explain how it works. It’s basically a set of interconnected cogs and wheels that rotate in turn and cause a party popper to pop! The process begins with what I like to call the party starter! It’s located on the top of the base at the front. I was very fond of wind-up toys when I was young, but sadly I couldn’t find a way to attach a winder to this contraption, but I think this big round button looks nice and dramatic and my children fight over getting to push it! The button activates a small motor that’s housed directly under the box at the front. It generates enough power to get everything going but not so much that it overheats and needs a cooling fan! The legs elevate the base and help with that. The base also has another use as it can also hold up to 10 spare party poppers! So you never need to worry about running out. Once the motor is running, it turns the spiky wheel that is attached to the loaded party popper. I call this the detonator! As it turns, the string of the party popper slowly wraps around it and is pulled tighter and tighter until it explodes! So much fun!',
        },
      ],
    },
    {
      id: 'l5-2',
      title: 'Describing an action or process',
      minutes: 10,
      blocks: [
        { type: 'text', md: 'When we explain how something works, we use **prepositions and adverbs of movement**: *through, along, upside down, beneath, around, upwards, diagonally…* Picture the movement as you hear it.' },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-2.1',
            title: '2.1 Complete the movement words',
            instructions: 'Word bank: inside · through · upside down · along · beneath · around · upwards · diagonally',
            questions: [
              { kind: 'gap', id: '1', prompt: '📦 Put it {{blank}} the box…', accept: ['inside'] },
              { kind: 'gap', id: '2', prompt: '🚇 The water flows {{blank}} the tunnel…', accept: ['through'] },
              { kind: 'gap', id: '3', prompt: '🔃 Turn the container {{blank}}, then…', accept: ['upside down'] },
              { kind: 'gap', id: '4', prompt: '🛤️ The trolley moves {{blank}} the tracks and…', accept: ['along'] },
              { kind: 'gap', id: '5', prompt: '⬇️ The area {{blank}} the table was…', accept: ['beneath', 'underneath', 'below'] },
              { kind: 'gap', id: '6', prompt: '🎁 The paper was then wrapped {{blank}} the…', accept: ['around'] },
              { kind: 'gap', id: '7', prompt: '⬆️ This then forces the air {{blank}}…', accept: ['upwards', 'upward'] },
              { kind: 'gap', id: '8', prompt: '✂️ Cut the paper {{blank}} (from corner to corner)…', accept: ['diagonally'] },
            ],
          },
        },
        { type: 'text', md: 'Describing machines often uses verbs you don’t see every day: *measure, calculate, weigh…*' },
        { type: 'audio', track: 21 },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-2.2',
            title: '2.2 What is each object used for?',
            track: 21,
            questions: [
              { kind: 'choice', id: 'A', prompt: '🌡️ **A** It is used to measure temperature. It’s a…', options: ['thermometer', 'calculator', 'scales', 'speedometer'], answer: 0 },
              { kind: 'choice', id: 'B', prompt: '🧮 **B** It is used to calculate / work out figures. It’s a…', options: ['thermometer', 'calculator', 'scales', 'speedometer'], answer: 1 },
              { kind: 'choice', id: 'C', prompt: '⚖️ **C** They are used to weigh things. They’re…', options: ['thermometer', 'calculator', 'scales', 'speedometer'], answer: 2 },
              { kind: 'choice', id: 'D', prompt: '🏎️ **D** It is used to measure speed. It’s a…', options: ['thermometer', 'calculator', 'scales', 'speedometer'], answer: 3 },
              { kind: 'gap', id: 'v', prompt: 'Scales are used to {{blank}} things.', accept: ['weigh'] },
            ],
          },
        },
        {
          type: 'transcript',
          track: 21,
          md: '**A** The thermometer on the end of the device allows us to measure changes in temperature.\n**B** I had to use my calculator to work out the final figure and calculate how much profit we’d made.\n**C** We put the animals on to the scales to weigh them, and recorded their weight at the beginning and end of the experiment.\n**D** We attached a speedometer so that we could measure our speed and adjust it if necessary.',
        },
      ],
    },
    {
      id: 'l5-3',
      title: 'Describing a process',
      minutes: 8,
      blocks: [
        {
          type: 'text',
          md: 'Processes are described in **stages**, and **sequencers** tell you when a new stage starts: *First… Then… Next… Then… Finally…* Listen for them to keep your place in a flow-chart.',
        },
        {
          type: 'reflect',
          prompt: '**3.1** Think about wrapping a present. What are the stages? Use *First, Then, Next, Then, neatly, Finally*.',
        },
        { type: 'audio', track: 22, title: 'How to wrap a present' },
        {
          type: 'quiz',
          quiz: {
            id: 'l5-3.2',
            title: '3.2 Complete the process',
            track: 22,
            questions: [
              { kind: 'gap', id: '1', prompt: 'Then, {{blank}} your present on the opened wrapping paper', accept: ['place', 'put'] },
              { kind: 'gap', id: '2', prompt: 'and {{blank}} a suitable amount using the scissors.', accept: ['cut'] },
              { kind: 'gap', id: '3', prompt: 'Next, {{blank}} the paper around the present', accept: ['wrap'] },
              { kind: 'gap', id: '4', prompt: 'and {{blank}} it down with sticky tape.', accept: ['stick'] },
              { kind: 'gap', id: '5', prompt: 'Then, neatly {{blank}} up each of the ends of the paper', accept: ['fold'] },
              { kind: 'gap', id: '6', prompt: 'and {{blank}} them down.', accept: ['stick'] },
              { kind: 'gap', id: '7', prompt: 'Finally, {{blank}} the ribbon around your present.', accept: ['tie'] },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Explain a process you know (making tea, charging a phone) out loud using *First, Then, Next, Finally*. Teaching it to someone else is the fastest way to remember these words.',
        },
      ],
    },
  ],
}
