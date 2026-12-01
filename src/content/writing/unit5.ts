import type { Question, Unit } from '../types'

const STYLES = ['informal', 'semi-formal', 'formal']
const PARTS = ['greeting', 'opening statement', 'closing statement', 'ending']
const phrases: [string, number, number][] = [
  ['Hi Mum,', 0, 0],
  ['I look forward to your reply.', 2, 2],
  ['Dear Mike,', 1, 0],
  ['Lots of love', 0, 3],
  ['I’m afraid I won’t be able to attend the meeting next week.', 1, 1],
  ['Thanks for the parcel, it just arrived!', 0, 1],
  ['Yours sincerely', 2, 3],
  ['Dear Sir or Madam,', 2, 0],
  ['Kind regards', 1, 3],
  ['I’m writing in response to your advertisement.', 2, 1],
  ['I can’t wait to see you next week.', 0, 2],
  ['I’m looking forward to getting back to work.', 1, 2],
]

const TASK =
  'You should spend about 20 minutes on this task.\n\n**You rent a four-bedroom house, which you share with two other students. However, there are several problems with this house that need fixing. You also find it expensive and would like to find another student to share the spare bedroom.**\n\nWrite a letter to the estate agency. In the letter\n• explain your situation\n• describe the problems with the house\n• say what you would like to happen\n\nWrite at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: *Dear Sir or Madam,*'

const MODEL =
  'Dear Sir or Madam,\n\nMy friends and I rent one of your properties and I am writing to inform you of some problems that we are having.\n\nThe house we are renting has four bedrooms and there are three of us sharing it. Our rent was recently increased and, as we are all students, it is a little difficult for us to afford. It’s a very nice house that suits us perfectly, but at the moment some repairs are needed.\n\nThe upstairs shower seems to be leaking into the kitchen below and this is dangerous. We’re also worried as there is no front gate, which makes the house less secure.\n\nWe would be grateful if you could get the problems fixed as soon as possible. Finally, we would like to ask if it is possible to invite a friend of ours to share the rent and occupy the spare bedroom.\n\nI look forward to hearing from you very soon.\n\nYours faithfully,'

export const unit5: Unit = {
  id: 'writing-5',
  number: 5,
  title: 'General Training Task 1: A letter',
  summary: 'Choose the right style, plan a letter around the three bullet points, and check grammar, spelling and punctuation.',
  skills: ['Letter styles', 'Planning a letter', 'Task Achievement', 'Checking and correcting'],
  module: 'general',
  lessons: [
    {
      id: 'w5-1',
      title: 'Understanding the task',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'General Training Task 1 is a **letter**, written in the right style:\n\n• **informal**: to family or friends\n• **semi-formal**: to a work colleague you know well\n• **formal**: to a business or a local newspaper',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Task 2 is worth **twice as many points** as Task 1, so spend only **20 minutes** on the letter. Take a reliable watch: phones aren’t allowed in the exam room.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-1.1',
            title: '1.1 What style is it?',
            questions: phrases.map(([p, s], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `“${p}”`, options: STYLES, answer: s })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-1.1b',
            title: '1.1 Which part of the letter is it?',
            questions: phrases.map(([p, , part], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `“${p}”`, options: PARTS, answer: part })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-1.2',
            title: '1.2 What is each sentence doing?',
            optionBox: {
              items: [
                'A request information',
                'B give personal or factual information',
                'C explain a problem or situation',
                'D explain wants or needs / make a request',
                'E complain about a service',
                'F make a suggestion or recommend something',
              ],
            },
            questions: (
              [
                ['1', 'I think it would be better if you opened at the weekend as well.', 5],
                ['2', 'Could you please send me a brochure and an application form?', 0],
                ['3', 'Because I’m a student, I need a quiet place to study at night.', 3],
                ['4', 'I’m very unhappy about the dinner we ate in your restaurant last night.', 4],
                ['5', 'I finished high school last year and I am currently taking a computer course.', 1],
                ['6', 'I’m unable to go to the meeting myself because I have to look after my son.', 2],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} *${p}*`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: a })),
          },
        },
        { type: 'text', md: TASK },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-1.4',
            title: '1.3–1.4 Read the task carefully',
            questions: [
              { kind: 'choice', id: '1', prompt: 'What style should this letter be?', options: STYLES, answer: 2, explain: 'You don’t know the reader and it’s a business letter.' },
              { kind: 'choice', id: '2', prompt: 'Can you change the details and write about your own situation?', options: ['Yes', 'No, use the information in the question'], answer: 1 },
              { kind: 'choice', id: '3', prompt: 'Should you write your own address at the top?', options: ['Yes', 'No'], answer: 1 },
            ],
          },
        },
      ],
    },
    {
      id: 'w5-2',
      title: 'Improving your score',
      minutes: 30,
      blocks: [
        {
          type: 'table',
          caption: 'How your letter is marked',
          head: ['Criterion', 'Question to ask yourself'],
          rows: [
            ['Task Achievement', 'Does my letter answer all parts of the question? Are all my ideas relevant?'],
            ['Coherence and Cohesion', 'Are my ideas well organised, clear and well connected?'],
            ['Lexical Resource', 'Have I avoided repeating words and copying from the question?'],
            ['Grammatical Range and Accuracy', 'Few mistakes, and a range of structures?'],
          ],
        },
        {
          type: 'table',
          caption: '2.1 A plan for the letter',
          head: ['Part', 'What goes here'],
          rows: [
            ['1 Greeting', 'Dear Sir or Madam,'],
            ['2 Opening statements', 'Introduce yourself, say why you are writing'],
            ['3 Explain the situation', ''],
            ['4 Describe the problems with the house', ''],
            ['5 Say what you would like to happen', ''],
            ['6 Closing statements', 'Signal the end of the letter'],
            ['7 End the letter', ''],
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-2.2',
            title: '2.2 Sort the candidate’s notes into the plan',
            instructions: 'One idea is not relevant at all.',
            questions: (
              [
                ['A', 'The upstairs shower seems to be leaking into the kitchen below and this is dangerous.', 2],
                ['B', 'We would be grateful if you could get the problems fixed as soon as possible.', 3],
                ['C', 'We’re also worried as there is no front gate, which makes the house less secure.', 2],
                ['D', 'We have exams soon and my computer is broken.', 5],
                ['E', 'I look forward to hearing from you very soon.', 4],
                ['F', 'My friends and I rent one of your properties and I am writing to inform you of some problems.', 0],
              ] as const
            ).map(([id, p, a]): Question => ({
              kind: 'choice',
              id,
              prompt: `**${id}** ${p}`,
              options: ['2 Opening', '3 Situation', '4 Problems', '5 What you’d like', '6 Closing', 'Not relevant'],
              answer: a,
            })),
          },
        },
        {
          type: 'tip',
          kind: 'note',
          md: '**2.3** Parts **3** (the situation) and **7** (the ending) still need ideas.\n\n**2.4** *“We rent a four-bedroom house. However, there are several problems with the house that need fixing and we also find it expensive.”* would get a **low mark**: it copies words and phrases straight from the question.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-2.5',
            title: '2.5 A better explanation',
            questions: [
              { kind: 'gap', id: '1', prompt: 'The house we are {{blank}} four bedrooms and there are three of us sharing it.', accept: ['renting has', 'living in has', 'renting has got', 'living in has got'] },
              { kind: 'gap', id: '2', prompt: 'Our rent was recently increased and, as we are all students, it is a little difficult for us to {{blank}}.', accept: ['afford', 'afford it'] },
              { kind: 'gap', id: '3', prompt: 'It’s a very nice house that suits us perfectly but at the moment some {{blank}} are needed.', accept: ['repairs'] },
              {
                kind: 'choice',
                id: '4',
                prompt: '**2.6** What makes this version better?',
                options: ['The writer adds believable extra details (the rent went up recently; the house suits them)', 'It is shorter', 'It uses the same words as the question'],
                answer: 0,
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-2.7',
            title: '2.7–2.8 Finish the letter',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which idea completes part 5 (what you would like to happen)?',
                options: [
                  'I would like to ask permission to invite my friends to the house.',
                  'Finally, we would like to ask if it is possible to invite a friend of ours to share the rent and occupy the spare bedroom.',
                  'To summarise, there are many problems with the house and we are unhappy with your service.',
                ],
                answer: 1,
              },
              {
                kind: 'choice',
                id: '2',
                prompt: 'You don’t know the reader’s name. Which ending is right?',
                options: ['Best wishes', 'Lots of love', 'Yours faithfully'],
                answer: 2,
                explain: '**Yours sincerely** if you know their name; **Yours faithfully** if you don’t.',
              },
            ],
          },
        },
        { type: 'write', task: { id: 'w5-house', title: 'Your turn: write the letter', prompt: TASK, minWords: 150, minutes: 20, criteria: 'letter', model: MODEL } },
      ],
    },
    {
      id: 'w5-3',
      title: 'Checking and correcting',
      minutes: 15,
      blocks: [
        { type: 'tip', kind: 'test', md: 'Leave at least **three minutes** at the end to check your **spelling, punctuation and grammar**.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-3.1',
            title: '3.1 Correct the grammar',
            questions: (
              [
                ['1', 'I hope that the above information **would** be helpful to you.', ['will']],
                ['2', 'I **will** be grateful if you could think about the situation.', ['would']],
                ['3', 'However, there **were** a few things I have to comment on.', ['are']],
                ['4', 'On the bus, I **spend** the entire journey trying to make myself warm.', ['spent']],
                ['5', 'Secondly, I **want** to describe the kind of area I like to move to.', ['would like']],
                ['6', 'I am **look** forward to hear from you.', ['looking']],
                ['7', 'My uncle is going away on holiday, so he **need** someone to help.', ['needs']],
                ['8', 'I hope that **help** you with the identification of my parcel.', ['helps', 'will help']],
                ['9', 'I **writing** you this letter regarding a computer course.', ['am writing']],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'gap', id, prompt: `${p} → {{blank}}`, accept: [...a] })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-3.2',
            title: '3.2 Choose the preposition',
            instructions: 'in · of · on · at · with · about · to · for',
            questions: [
              { kind: 'gap', id: '1', prompt: 'I had an important examination {{blank}} Marketing the following day.', accept: ['in', 'on'] },
              { kind: 'gap', id: '2', prompt: 'On the night {{blank}} last Sunday, I was playing games on the computer.', accept: ['of'] },
              { kind: 'gap', id: '3', prompt: 'Yesterday, I noticed an advertisement {{blank}} the newspaper.', accept: ['in'] },
              { kind: 'gap', id: '4', prompt: 'The main reason {{blank}} my trip is to meet my nephews.', accept: ['for'] },
              { kind: 'gap', id: '5', prompt: 'I am looking forward {{blank}} your reply.', accept: ['to'] },
              { kind: 'gap', id: '6', prompt: 'You can contact me {{blank}} my phone at home.', accept: ['on'] },
              { kind: 'gap', id: '7', prompt: 'I can support the project {{blank}} a lot of ways.', accept: ['in'] },
              { kind: 'gap', id: '8', prompt: 'I have lots of experience {{blank}} cooking and cleaning.', accept: ['of', 'in'] },
              { kind: 'gap', id: '9', prompt: 'I am really interested {{blank}} this job.', accept: ['in'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-3.3',
            title: '3.3 Correct the spelling',
            questions: (
              [
                ['becouse', 'because'],
                ['advertisment', 'advertisement'],
                ['sociaty', 'society'],
                ['avaible', 'available'],
                ['liberary', 'library'],
                ['bussiness', 'business'],
                ['resturant', 'restaurant'],
                ['neccessary', 'necessary'],
                ['sincerly', 'sincerely'],
              ] as const
            ).map(([w, a], i): Question => ({ kind: 'gap', id: String(i + 1), prompt: `${w} → {{blank}}`, accept: [a] })),
          },
        },
        { type: 'tip', kind: 'study', md: 'If these were hard to spot, they may be mistakes **you** make. Keep a list of words you often misspell and write them out many times.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w5-3.4',
            title: '3.4 Fix the punctuation',
            questions: [
              { kind: 'choice', id: '1', prompt: '“…when **i** noticed your advertisement”', options: ['…when I noticed', '…when i noticed'], answer: 0 },
              { kind: 'choice', id: '2', prompt: '“**However;** there is one thing…”', options: ['However, there is', 'However; there is'], answer: 0 },
              { kind: 'choice', id: '3', prompt: '“Yours **Sincerely**,”', options: ['Yours sincerely,', 'Yours Sincerely,'], answer: 0 },
              { kind: 'choice', id: '4', prompt: '“I would like to ask you about the party**?**”', options: ['…about the party.', '…about the party?'], answer: 0 },
              { kind: 'choice', id: '5', prompt: '“Please **dont** take a taxi”', options: ['don’t', 'dont'], answer: 0 },
              { kind: 'choice', id: '6', prompt: '“**Im** available every Monday”', options: ['I’m', 'Im'], answer: 0 },
              { kind: 'choice', id: '7', prompt: '“Dear Sir**:**”', options: ['Dear Sir,', 'Dear Sir:'], answer: 0 },
            ],
          },
        },
      ],
    },
  ],
}
