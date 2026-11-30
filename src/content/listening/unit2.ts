import type { Question, Unit } from '../types'

const ext = ['Extract 1 (Section 1 – party)', 'Extract 2 (Section 3 – project)']
const phrases: [string, string, number][] = [
  ['a', 'That’s a good idea.', 0],
  ['b', 'Actually, I think we’re better off looking online.', 1],
  ['c', 'Why don’t we … ?', 0],
  ['d', 'We could look at …', 1],
  ['e', 'What about a … ?', 0],
  ['f', 'Let’s ask them.', 1],
  ['g', 'Pizzas it is, then!', 0],
  ['h', 'Shall we go to … ?', 1],
  ['i', 'You’re right …', 1],
  ['j', 'That’s right.', 1],
  ['k', 'So we could just do that?', 1],
  ['l', 'We’d better not.', 1],
  ['m', 'We’d better start …', 0],
  ['n', 'Now, we also need to …', 0],
  ['o', 'So, what else do we need to do?', 1],
  ['p', 'But we always do that.', 0],
]

const who = ['Travel agent / receptionist / interviewer', 'Customer / guest / applicant', 'Both']

const categories = ['accommodation', 'transport', 'entertainment', 'food', 'drink']
const catWords: [string, number][] = [
  ['juice', 4],
  ['picnic', 3],
  ['tent', 0],
  ['barbecue', 3],
  ['tram', 1],
  ['coffee', 4],
  ['cabin', 0],
  ['flat', 0],
  ['theatre', 2],
  ['lemonade', 4],
  ['coach', 1],
  ['cinema', 2],
  ['buffet', 3],
  ['concert', 2],
  ['ferry', 1],
]

const candidates: [string, boolean, string][] = [
  ['two hundred and fivety computer', false, 'The number is spelt incorrectly (fifty).'],
  ['250 computer', true, 'One number + one word.'],
  ['two hundred and fifty computers', false, 'No “s”: *computer* is used like an adjective here (computer experts).'],
  ['over 250 computer', false, '“over” is not needed: *more than* is already in the sentence.'],
  ['250 computer experts', false, 'Too many words: *experts* is already in the sentence.'],
  ['over 250 experts', false, 'Too many words, and it repeats words from the sentence.'],
  ['two hundred and fifty computer', true, 'A number written in words still counts as a number.'],
  ['250', false, 'Incomplete: the type of expert (computer) is missing.'],
]

export const unit2: Unit = {
  id: 'listening-2',
  number: 2,
  title: 'Following a conversation',
  summary: 'Tell speakers apart, understand what each one is trying to do, and use table headings to follow the conversation.',
  skills: ['Identifying the speakers', 'Identifying function', 'Matching', 'Completing notes and tables'],
  lessons: [
    {
      id: 'l2-1',
      title: 'Identifying the speakers',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'In Sections 1 and 3, speakers have **different voices** (male/female, younger/older) so you can tell them apart. Both speakers talk equally, and **answers can come from either of them**.\n\nIn Section 1 there is usually one person who needs to **find out information** from the other.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Sections **1 and 3** are conversations between two or three people. Sections **2 and 4** are monologues with one main speaker, although sometimes another person introduces the talk or asks questions.',
        },
        { type: 'audio', track: 8, title: 'Three short Section 1 extracts' },
        {
          type: 'reflect',
          prompt: '**1.1** For each extract, note what makes each speaker different (age, gender) and what information they want to find out.\n\n1 travel agent / customer\n2 hotel receptionist / guest\n3 interviewer / job applicant',
          model:
            '1 Travel agent: older female. Customer: younger male. The customer would like information about (good offers on) skiing trips.\n2 Hotel receptionist: younger female. Guest: older male. The receptionist needs to find out the guest’s personal details.\n3 Interviewer: older male. Job applicant: younger male. The applicant would like to know about travel and working hours.',
        },
        { type: 'audio', track: 9, title: 'The rest of the three conversations' },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-1.2',
            title: '1.2 Listen to both speakers',
            instructions: 'Listen to the rest of the conversations and answer the questions.',
            track: 9,
            questions: [
              { kind: 'gap', id: 'c1a', prompt: 'Travel agent’s notes: No need to book the {{blank}} from the airport', accept: ['coach'], explain: 'A friend is giving him a lift, so no coach ticket is needed.' },
              { kind: 'gap', id: 'c1b', prompt: 'The customer wants me to organise {{blank}}', accept: ['insurance'] },
              { kind: 'choice', id: 'c2a', prompt: 'How many nights will the man stay?', options: ['one night', 'two nights', 'three nights'], answer: 2, explain: 'He booked two nights but asks for one extra night.' },
              { kind: 'choice', id: 'c2b', prompt: 'Which of the following is on the 10th floor?', options: ['the gym', 'the business centre', 'the restaurant'], answer: 1, explain: 'The gym and restaurant are on the ground level.' },
              { kind: 'gap', id: 'c3a', prompt: 'Which country has the applicant worked in most? {{blank}}', accept: ['America', 'the US', 'USA', 'the USA', 'United States', 'the United States'], explain: 'His longest employment was in America (five years).' },
              { kind: 'gap', id: 'c3b', prompt: 'What department would the applicant like to work in? {{blank}}', accept: ['marketing'], explain: 'He worked in sales, but wants to move into marketing.' },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-1.3',
            title: '1.3 Who gave the answer?',
            instructions: 'Listen again. Which person provided each answer? Sometimes both are possible.',
            track: 9,
            questions: [
              { kind: 'choice', id: '1', prompt: 'Conversation 1, answer 1 (coach)', options: who, answer: 0 },
              { kind: 'choice', id: '2', prompt: 'Conversation 1, answer 2 (insurance)', options: who, answer: 1 },
              { kind: 'choice', id: '3', prompt: 'Conversation 2, answer 1 (three nights)', options: who, answer: 2 },
              { kind: 'choice', id: '4', prompt: 'Conversation 2, answer 2 (business centre)', options: who, answer: 0 },
              { kind: 'choice', id: '5', prompt: 'Conversation 3, answer 1 (America)', options: who, answer: 0 },
              { kind: 'choice', id: '6', prompt: 'Conversation 3, answer 2 (marketing)', options: who, answer: 1 },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'The test uses British, American, Canadian, Australian and New Zealand accents. Find non-commercial **national radio stations** from these countries online. Talk and current-affairs programmes are perfect IELTS practice.',
        },
      ],
    },
    {
      id: 'l2-2',
      title: 'Identifying function',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'Every speaker has a **purpose**: suggesting, agreeing, correcting, checking… We call this the **function** of their language. Recognising function phrases helps you predict when an answer is coming, and whether an idea is accepted or rejected.',
        },
        { type: 'audio', track: 10, title: 'Seven short extracts' },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-2.1',
            title: '2.1 Complete the extracts',
            track: 10,
            questions: [
              { kind: 'gap', id: '1', prompt: '{{blank}} getting her a new bike?', accept: ['What about', 'How about'] },
              { kind: 'gap', id: '2', prompt: '{{blank}}. We arrive on 22nd July.', accept: ["That's right", 'That is right'] },
              { kind: 'gap', id: '3', prompt: 'That sounds great. {{blank}}.', accept: ["Let's do that", 'Let us do that'] },
              { kind: 'gap', id: '4', prompt: '{{blank}} I’d enjoy that one.', accept: ["I don't think", 'I do not think'] },
              { kind: 'gap', id: '5', prompt: 'You said you’d prefer to have the party outside, {{blank}}?', accept: ['is that right'] },
              { kind: 'gap', id: '6', prompt: '{{blank}}, it’s just gone up to $250.', accept: ['Actually'] },
              { kind: 'gap', id: '7', prompt: '{{blank}} accommodation? Where would you like to stay?', accept: ['Now, what about', 'Now what about'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-2.2',
            title: '2.2 What is the function?',
            instructions: 'Match each extract to its function. One letter is not needed.',
            optionBox: {
              title: 'Functions',
              items: ['A agreeing', 'B correcting', 'C rejecting an idea', 'D suggesting', 'E confirming', 'F moving to a new topic', 'G checking information', 'H showing anger'],
            },
            questions: [
              ['1', 'What about getting her a new bike?', 3],
              ['2', 'That’s right. We arrive on 22nd July.', 4],
              ['3', 'That sounds great. Let’s do that.', 0],
              ['4', 'I don’t think I’d enjoy that one.', 2],
              ['5', '…outside, is that right?', 6],
              ['6', 'Actually, it’s just gone up to $250.', 1],
              ['7', 'Now, what about accommodation?', 5],
            ].map(([id, prompt, answer]) => ({
              kind: 'match' as const,
              id: id as string,
              prompt: `${id} *${prompt}*`,
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
              answer: answer as number,
            })),
          },
        },
        { type: 'audio', track: 11, title: 'Two conversations: Section 1 and Section 3' },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-2.3',
            title: '2.3 Choose the correct answers',
            track: 11,
            questions: [
              { kind: 'choice', id: '1', prompt: '**Section 1** What food do the speakers decide to prepare for the party?', options: ['pizza', 'sandwiches', 'hot dogs'], answer: 0, explain: 'They reject hot dogs and sandwiches, then go back to the original idea: “Pizzas it is, then!”' },
              { kind: 'choice', id: '2', prompt: 'What will they do next?', options: ['go shopping', 'decide on the music', 'sort out the invitations'], answer: 2, explain: '“Let’s make that our priority. Have you got your laptop?”' },
              { kind: 'choice', id: '3', prompt: '**Section 3** What aspect of pollution do the students decide to concentrate on?', options: ['water pollution', 'air pollution', 'industrial pollution'], answer: 1, explain: '“The effects of fumes on air quality.” Water pollution was last year’s topic.' },
              {
                kind: 'choice',
                id: '4',
                prompt: 'What do the students decide to do next?',
                options: ['contact their tutor for more help', 'visit the library to find more resources', 'check which topic other students have chosen'],
                answer: 2,
                explain: '“We need to ask the others what they’re doing.”',
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-2.4',
            title: '2.4 Which extract?',
            instructions: 'Listen again. Is each phrase in Extract 1 or Extract 2?',
            track: 11,
            questions: phrases.map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `${id} *${p}*`, options: ext, answer: a })),
          },
        },
        {
          type: 'transcript',
          track: 11,
          md: '**Section 1**\nA: Hi Sam, we’d better start planning the party, it’s in less than two weeks, isn’t it? B: Yeah, I guess it is. There isn’t much to do, is there? A: Well, we need to sort out food, for a start. B: Why don’t we just order some pizzas? A: But we always do that. Let’s do something a bit different. Besides, it’s pretty expensive. B: What about a barbecue then, or we could just do hot dogs. A: Hmm, too much preparation involved. There are a lot coming, you know. B: Sandwiches then? That’s easy enough. A: Sandwiches? That’s a good idea. Hmm, hang on, that would be even more preparation than the barbecue! Better go back to the original idea, I suppose. B: Pizzas it is, then! A: Now, we also need to think about music, and invitations. B: Well, we don’t need to buy invitations, I think we should just do them on the computer and keep costs down. A: Good idea. And what about music? B: We can just use the same stuff we had last time. It’s fine. A: OK, well, if we don’t let people know soon there won’t be anyone there. So let’s make that our priority. Have you got your laptop? B: Yeah, told you there wasn’t much to do.\n\n**Section 3**\nA: Hi Julie, have you got time to plan our project? B: Sure, I’ve got a few minutes. We need to choose a topic based on the theme of pollution, don’t we? A: That’s right. Have you got any preferences? B: Well, I did a huge assignment on water pollution last year so we could just do that? A: Actually, the tutor did make a point of saying not to use last year’s materials. So we’d better not. B: It’s probably a bit out of date now anyway. Also, it focused specifically on industry and I think we’re supposed to take a broad view. A: That’s right. We could look at something totally different, like the effects of fumes on air quality. B: Hmm, good idea. And we could make sure we include all of the sources, like traffic and factories. A: So, what else do we need to do? Shall we go to the library and look for resources? B: Actually, I think we’d be better off looking online. The good resources in the library are often all out at this time of the year. Anyway, before we notify the tutor which topic we’ve chosen, I think we need to ask the others what they’re doing. A: You’re right. We need to make sure we’re not all doing the same thing. Let’s ask them this afternoon in the tutorial. B: Great idea.',
        },
      ],
    },
    {
      id: 'l2-3',
      title: 'Understanding categories',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'You may need to **complete a table**. The **headings** tell you what type of information to listen for, and they help you follow the talk as it moves from one category to the next.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-3.1',
            title: '3.1 Sort the words into categories',
            questions: catWords.map(([w, a]): Question => ({ kind: 'choice', id: w, prompt: `**${w}**`, options: categories, answer: a })),
          },
        },
        {
          type: 'text',
          md: 'To complete a table, notes or a sentence, you write words **you hear in the recording**. The instructions always tell you **how many words** you can write.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: '**NO MORE THAN TWO WORDS** means one or two words. **NO MORE THAN ONE WORD AND/OR A NUMBER** means that if you write two words, your answer is wrong.\n\nEach of these counts as ONE WORD AND/OR A NUMBER: *16th June · three books · 6.11.12 · twenty-four cats · $450.50*',
        },
        { type: 'audio', track: 12 },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-3.2',
            title: '3.2 Complete the sentence',
            instructions: 'Write NO MORE THAN ONE WORD AND/OR A NUMBER.',
            track: 12,
            questions: [
              {
                kind: 'gap',
                id: '1',
                prompt: 'The expo will be useful because there will be more than {{blank}} experts there.',
                accept: ['250 computer', 'two hundred and fifty computer', 'two hundred fifty computer'],
                explain: '“Over 250 specialists in that area” (computer skills) = more than 250 computer experts.',
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l2-3.3',
            title: '3.3 Mark the candidates’ answers',
            instructions: 'Different candidates wrote these answers. Which are correct?',
            questions: candidates.map(([ans, ok, why], i): Question => ({
              kind: 'choice',
              id: String(i),
              prompt: `“${ans}”`,
              options: ['✓ Correct', '✗ Wrong'],
              answer: ok ? 0 : 1,
              explain: why,
            })),
          },
        },
        {
          type: 'transcript',
          track: 12,
          md: 'A: Hi, I’m interested in buying a ticket for the small business expo next week, but I’m not sure it will be useful for me.\nB: Well, this year we wanted to focus on computer skills. So, as well as representatives from 400 small businesses, we’ve invited over 250 specialists in that area.\nA: Oh, that should be interesting.',
        },
      ],
    },
  ],
}
