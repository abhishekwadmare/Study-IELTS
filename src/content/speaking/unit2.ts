import type { Question, Unit } from '../types'

const HELPED_CARD =
  '**Describe a time when you helped someone.**\n\nYou should say:\n- who you helped and why\n- how you helped this person\n- what the result was\n\nand explain how you felt about helping this person.'

const INFLUENCE_CARD =
  '**Describe a person who has been an important influence in your life.**\n\nYou should say:\n- who this person is and how long you have known him or her\n- why you chose this person\n- how this person has influenced your life\n\nand explain how you feel about him or her.'

const endings = [
  'A I decided to take English lessons.',
  'B I helped him.',
  'C I could help him a little.',
  'D he couldn’t speak English at all.',
  'E it wasn’t just for him, it was also for me.',
  'F it wasn’t a good thing.',
  'G he was very friendly.',
  'H I’ve chosen to talk about Aniseto.',
]

export const unit2: Unit = {
  id: 'speaking-2',
  number: 2,
  title: 'Part 2: Giving a talk',
  summary: 'Understand the task card, make quick useful notes, keep going for two minutes and link your ideas clearly.',
  skills: ['Understanding the task', 'Keeping going', 'Fluency and Coherence', 'Organising your notes'],
  lessons: [
    {
      id: 's2-1',
      title: 'Understanding the task',
      minutes: 30,
      blocks: [
        { type: 'text', md: 'In Part 2 the examiner gives you a **booklet** with your topic and the points to cover. You get time to make notes first.' },
        { type: 'video', video: 5, title: 'Video 5 · How Part 2 works' },
        {
          type: 'quiz',
          quiz: {
            id: 's2-1.1',
            title: '1.1 The rules of Part 2',
            questions: [
              { kind: 'choice', id: '1', prompt: 'How long should you speak for?', options: ['30 seconds', '1–2 minutes, but try to talk for the full 2 minutes', '5 minutes'], answer: 1 },
              { kind: 'choice', id: '2', prompt: 'How long will you have to make notes?', options: ['No time at all', 'One minute', 'Five minutes'], answer: 1 },
              { kind: 'choice', id: '3', prompt: 'Will you need to bring paper and a pen?', options: ['Yes', 'No, the examiner will give them to you'], answer: 1 },
              { kind: 'choice', id: '4', prompt: 'Can you write on the booklet?', options: ['Yes', 'No'], answer: 1 },
              { kind: 'choice', id: '5', prompt: 'How will you know when to stop talking?', options: ['A bell rings', 'The examiner will tell you', 'You decide when you’ve finished'], answer: 1 },
            ],
          },
        },
        {
          type: 'text',
          md: 'The card has **four instructions**, and you need to address each one. You usually choose a person, place, time or thing, explain why, describe examples and talk about your feelings.',
        },
        { type: 'text', md: HELPED_CARD },
        {
          type: 'quiz',
          quiz: {
            id: 's2-1.3',
            title: '1.3 Use the key words from the card in your notes',
            questions: [
              { kind: 'gap', id: '1', prompt: 'Who I helped + {{blank}}', accept: ['why'] },
              { kind: 'gap', id: '2', prompt: 'How · {{blank}}', accept: ['result', 'the result'] },
              { kind: 'gap', id: '3', prompt: 'How I {{blank}}', accept: ['felt'] },
            ],
          },
        },
        { type: 'video', video: 6, title: 'Video 6 · Emanuele gives his talk' },
        {
          type: 'quiz',
          quiz: {
            id: 's2-1.4',
            title: '1.4–1.5 Emanuele’s talk',
            questions: (
              [
                ['who', 'Who did he help?', 0, ['his friend', 'his brother', 'a stranger']],
                ['why', 'Why did his friend need help?', 0, ['He wanted to get a girlfriend.', 'He was ill.', 'He had failed an exam.']],
                ['how', 'How did he help?', 0, ['He gave him advice.', 'He lent him money.', 'He found him a job.']],
                ['result', 'What was the result?', 0, ['They are now a couple.', 'His friend moved away.', 'Nothing changed.']],
                ['long', 'How long did Emanuele speak for?', 1, ['about 1 minute', '1 minute 40 seconds', 'over 2 minutes']],
              ] as const
            ).map(([id, p, a, o]): Question => ({ kind: 'choice', id, prompt: p, options: [...o], answer: a })),
          },
        },
        {
          type: 'reflect',
          prompt: '**1.5** What could Emanuele have added to make his talk last the full two minutes?',
          model: 'More about his friend (describe him) · describe the girlfriend and whether he knew her · more about the advice and help he gave · more about his own feelings.',
        },
        { type: 'tip', kind: 'test', md: 'As you talk, only **glance** at your notes. Don’t read from them. Notice how the candidates in the videos keep eye contact with the examiner.' },
        { type: 'video', video: 7, title: 'Video 7 · Saida runs out of ideas' },
        {
          type: 'quiz',
          quiz: {
            id: 's2-1.6',
            title: '1.6 How does the examiner help Saida?',
            questions: [
              { kind: 'choice', id: '1', prompt: 'When Saida stops after one minute, the examiner…', options: ['ends Part 2', 'prompts her: “Can you tell me any more about that?”', 'gives her a new topic'], answer: 1 },
            ],
          },
        },
        {
          type: 'keypoints',
          title: 'If you run out of ideas after one minute',
          items: ['look quickly at your **notes**', 'look at the **question** again: did you miss any details?', 'refer back to an **earlier point** and add more', 'keep talking **while you think**'],
        },
        {
          type: 'quiz',
          quiz: {
            id: 's2-1.7',
            title: '1.7 Phrases to keep you talking',
            instructions: 'add · mentioned · said · described · as · else · forgot',
            questions: [
              { kind: 'gap', id: '1', prompt: '{{blank}} I said earlier…', accept: ['As'] },
              { kind: 'gap', id: '2', prompt: 'At the beginning I {{blank}}…', accept: ['mentioned', 'said', 'described'] },
              { kind: 'gap', id: '3', prompt: 'I don’t think I’ve {{blank}}…', accept: ['mentioned', 'described', 'said'] },
              { kind: 'gap', id: '4', prompt: 'Now, what {{blank}} can I say?', accept: ['else'] },
              { kind: 'gap', id: '5', prompt: 'I’d just like to {{blank}} something about…', accept: ['add'] },
              { kind: 'gap', id: '6', prompt: 'One thing I {{blank}} to mention…', accept: ['forgot'] },
            ],
          },
        },
        { type: 'video', video: 8, title: 'Video 8 · Sanem completes the task' },
        { type: 'video', video: 9, title: 'Video 9 · Rounding-off questions' },
        {
          type: 'quiz',
          quiz: {
            id: 's2-1.8',
            title: '1.8–1.10 Sanem and Emanuele',
            questions: [
              {
                kind: 'choice',
                id: '1.8',
                prompt: 'Does Sanem cover all the points on the card?',
                options: ['Yes, all four', 'No, she doesn’t say how she felt about helping', 'No, she doesn’t say who she helped'],
                answer: 1,
              },
              {
                kind: 'choice',
                id: 'sanem',
                prompt: 'Sanem’s rounding-off question:',
                options: ['Do you like helping other people?', 'So, do your friends help you when you have a problem?', 'Should people help their neighbours?'],
                answer: 0,
              },
              {
                kind: 'choice',
                id: 'emanuele',
                prompt: 'Emanuele’s rounding-off question:',
                options: ['Do you like helping other people?', 'So, do your friends help you when you have a problem?', 'Should people help their neighbours?'],
                answer: 1,
              },
              {
                kind: 'multi',
                id: '1.10',
                prompt: 'How do they extend their answers to the rounding-off question?',
                options: ['giving examples', 'explaining why', 'repeating the question', 'describing a specific experience'],
                answer: [0, 1, 3],
                explain: 'Sanem gives examples (charities, old people) and explains why. Emanuele explains why it matters and describes when the same friend helped him.',
              },
            ],
          },
        },
        {
          type: 'speak',
          task: {
            id: 's2-helped',
            title: 'Your turn: a time you helped someone',
            part: 2,
            prompt: HELPED_CARD,
            prepSeconds: 60,
            talkSeconds: 120,
            model:
              '*(Sample talk written for this course.)*\n\nI’d like to talk about a time when I helped my neighbour, Mrs Rao, who is in her eighties and lives on her own. Last winter she slipped on some ice and broke her wrist, and because her children live abroad, there was nobody nearby to look after her.\n\nSo, for about six weeks, I helped her in a few different ways. Every evening after work I did her shopping and cooked a simple meal, and at the weekends I drove her to the hospital for her check-ups. I also set up a video call on her tablet so that she could talk to her grandchildren, which she’d never done before.\n\nAs for the result, her wrist healed well and she’s completely independent again. But actually, the best result was that we became good friends. She still invites me round for tea every Sunday and tells me stories about the town when she was young.\n\nHow did I feel? At first, to be honest, it was quite tiring, because I was busy at work too. But I felt really useful, and I learned a lot from her. I think it made me realise how lonely older people can be, and now I try to check on her even when she doesn’t need anything.',
          },
        },
      ],
    },
    {
      id: 's2-2',
      title: 'Improving Fluency and Coherence',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: '**Coherence** is how easy it is to follow your ideas. **Fluency** is how smoothly you speak: hesitant candidates say *er…* a lot. Your notes help with both.',
        },
        { type: 'video', video: 10, title: 'Video 10 · Melanie gives her talk' },
        {
          type: 'quiz',
          quiz: {
            id: 's2-2.1',
            title: '2.1 How does Melanie begin?',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'How does Melanie start her talk?',
                options: ['She repeats the examiner’s question and says who she has chosen to talk about.', 'She asks the examiner a question.', 'She starts with how she felt.'],
                answer: 0,
              },
              { kind: 'gap', id: '2', prompt: 'You {{blank}} me to describe a time when I helped someone.', accept: ['asked'] },
              { kind: 'gap', id: '3', prompt: 'To that aim, I’ve chosen to {{blank}} about Aniseto.', accept: ['talk'] },
              {
                kind: 'choice',
                id: '4',
                prompt: 'How does she use the card to organise her talk?',
                options: ['She follows its points in order to signal each new part: “Why I wanted to do that… How I helped… What was the result…”', 'She ignores it and tells a story.', 'She reads it aloud at the end.'],
                answer: 0,
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's2-2.2',
            title: '2.2 Link the extracts from Melanie’s talk',
            instructions: 'Watch again to check your answers.',
            optionBox: { items: endings },
            questions: (
              [
                ['1', 'You asked me to describe a time when I helped someone. To that aim…', 7],
                ['2', 'I went to visit my uncle just as a tourist but then…', 0],
                ['3', 'I met a Venezuelan boy and…', 3],
                ['4', 'I’m not very good at English but…', 2],
                ['5', 'So, that’s it, that’s how…', 1],
                ['6', 'I wanted to do that because…', 6],
                ['7', 'I could practise my English too, so…', 4],
                ['8', 'Some people say that now he has a French accent, so maybe…', 5],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: p, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
          },
        },
        {
          type: 'text',
          md: 'Melanie uses a good **variety** of connectors, and she also links ideas with **pronouns**: *I helped **him**… **it** wasn’t just for **him**… **he** was very friendly.*',
        },
        { type: 'video', video: 11, title: 'Video 11 · Saida’s talk' },
        {
          type: 'quiz',
          quiz: {
            id: 's2-2.6',
            title: '2.6 Saida: coherence and fluency',
            questions: [
              { kind: 'choice', id: '1', prompt: 'Which connectors does Saida use?', options: ['Only simple ones: so, and, because', 'A wide variety', 'None at all'], answer: 0 },
              {
                kind: 'multi',
                id: '2',
                prompt: 'Which could she have used to improve her score?',
                options: ['as well as that', 'because of that', 'as a result', 'consequently', 'er…'],
                answer: [0, 1, 2, 3],
              },
              { kind: 'choice', id: '3', prompt: 'Does she use pronouns?', options: ['Yes (for her, me, she…)', 'No'], answer: 0 },
              { kind: 'choice', id: '4', prompt: 'Is she fluent or hesitant?', options: ['Fluent', 'Quite hesitant: she says er… a lot'], answer: 1 },
            ],
          },
        },
      ],
    },
    {
      id: 's2-3',
      title: 'Organising your notes and your talk',
      minutes: 30,
      blocks: [
        {
          type: 'keypoints',
          title: 'Good notes help you to',
          items: ['start **thinking** about the topic', '**organise** your ideas (coherence)', '**keep going** during your talk (fluency)'],
        },
        { type: 'text', md: INFLUENCE_CARD },
        {
          type: 'table',
          caption: 'Two candidates’ notes',
          head: ['', 'Candidate 1: a list', 'Candidate 2: a mind map'],
          rows: [
            ['Who / how long', 'older brother / 36 years old / a lawyer / lives in America / not see often / known him all my life', 'My grandmother · known her all my life'],
            ['Why', 'when young had problems at school / learning difficulties / his dream: to be a lawyer / failed many times / finally succeeded', 'looked after me when young, parents working'],
            ['Influence', 'taught me to keep going / have a clear goal / don’t give up / last year: I failed important test / disappointed but didn’t give up / trying again soon', 'calm · taught me to read & write, to work hard, about my culture'],
            ['Feelings', 'grateful / admiration / proud', 'love, respect, admiration, sometimes worry!'],
          ],
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Don’t write too much. Use the minute to **think** and note key words, set out so you can find your next idea at a glance (e.g. clockwise round the page).',
        },
        {
          type: 'reflect',
          prompt:
            '**3.2** When you make notes, do you write a list, random notes, or a mind map? Single words, phrases or whole sentences? Which style would help you most in the exam?',
        },
        {
          type: 'speak',
          task: {
            id: 's2-brother',
            title: '3.3 Talk from Candidate 1’s notes',
            part: 2,
            prompt:
              'Give the talk about the **older brother**, using every detail in Candidate 1’s notes above. Connect your ideas:\n\n- *I’ve decided to talk about…*\n- *I’ve known him…*\n- *I chose him because…*\n- *I think he has influenced my life by…*\n- *When I think of him, I feel…*',
            talkSeconds: 120,
            model:
              'I’ve decided to talk about my older brother. I’ve known him all of my life. He’s 36 years old and he’s a lawyer. Unfortunately, he lives in America so I don’t see him very often.\n\nI chose him because, when he was young, he had a lot of problems at school because he had learning difficulties. But it was always his dream to be a lawyer and he didn’t let his difficulties get in his way. He failed his exams many times but he kept trying and he finally succeeded.\n\nI think he has influenced my life by teaching me to keep going. He also taught me that it’s important to have a clear goal and to never give up. Last year, I failed an important test and I was very disappointed. But I thought of my brother and decided not to give up, so I’m going to try again soon.\n\nWhen I think of my brother, I feel really grateful that I have him in my life. I also feel a lot of admiration for him and I’m very proud of what he has achieved.',
          },
        },
        {
          type: 'speak',
          task: {
            id: 's2-influence',
            title: '3.4 Your turn: a person who has influenced you',
            part: 2,
            prompt: INFLUENCE_CARD,
            prepSeconds: 60,
            talkSeconds: 120,
            model:
              '*(Here is a talk from Candidate 2’s notes.)*\n\nI’ve decided to talk about my grandmother. I’ve known her all of my life and she’s an amazing person.\n\nI chose her because, when I was young, she looked after me a lot when my parents were busy at work. So I have a lot of strong memories of her from when I was growing up.\n\nI think she has influenced my life by being such a calm person. She also taught me how to read and write, and I think it’s because of her that I work so hard now. She taught me a lot about my culture too. For example, she taught me how to cook some traditional dishes from my country.\n\nWhen I think of my grandmother, I feel very happy. I love her very much and I feel a lot of respect and admiration for her. But I also sometimes worry about her, because she is quite old now and still lives alone.',
          },
        },
        { type: 'reflect', prompt: '**3.5** Were your notes helpful? Did you write too much or not enough?' },
        {
          type: 'speak',
          task: {
            id: 's2-rounding',
            title: '3.6 The rounding-off question',
            part: 1,
            label: 'Part 2 follow-up question',
            prompt: '**Who do you think has the most influence in your life: your family or your friends? Why?**\n\nExpand your answer the way Sanem and Emanuele did: give reasons and a specific example.',
            talkSeconds: 40,
          },
        },
      ],
    },
  ],
}
