import type { Question, Unit } from '../types'

const QUESTIONS = [
  'A Can you tell me some of the practical things that people can do to help their neighbours?',
  'B Why should neighbours help each other?',
  'C Do you think that people in small towns help each other more than people in cities?',
  'D So why don’t they do the same in cities?',
  'E Some people don’t want to help other people. Why do you think that is?',
  'F Do you think that governments have a responsibility to help people?',
  'G But doesn’t that sometimes mean that people think it’s only the government’s responsibility?',
  'H Do you think that some people deserve more help than others?',
]

const TECHNIQUES = [
  'A stating or explaining your own view',
  'B giving relevant examples',
  'C explaining how or why something happens',
  'D saying what would, could, should or might happen',
  'E suggesting a solution to a problem',
  'F explaining another side to the issue',
]

const AGREE = ['Strongly disagree', 'Disagree to some extent', 'Neither agree nor disagree', 'Agree to some extent', 'Strongly agree']

export const unit3: Unit = {
  id: 'speaking-3',
  number: 3,
  title: 'Part 3: Abstract topics',
  summary: 'Give and expand your opinion on general questions, agree and disagree politely, and widen your vocabulary.',
  skills: ['Talking about abstract topics', 'Giving your opinion', 'Agreeing and disagreeing', 'Lexical Resource'],
  lessons: [
    {
      id: 's3-1',
      title: 'Talking about abstract topics',
      minutes: 30,
      blocks: [
        {
          type: 'text',
          md: 'Parts 1 and 2 are about **you**. In Part 3 the questions are more **general and abstract**, and they gradually get more difficult. The examiner has a list of topics but adapts the questions to your answers.',
        },
        { type: 'video', video: 12, title: 'Video 12 · The examiner introduces Part 3' },
        {
          type: 'quiz',
          quiz: {
            id: 's3-1.1',
            title: '1.1 Complete the examiner’s introduction',
            questions: [
              { kind: 'gap', id: '1', prompt: 'We’ve been talking about {{blank}}, …', accept: ['a time when you helped someone'] },
              { kind: 'gap', id: '2', prompt: '…and I’d like to {{blank}} one or two more…', accept: ['discuss with you'] },
              { kind: 'gap', id: '3', prompt: '…one or two more {{blank}}.', accept: ['general questions related to this'] },
              { kind: 'gap', id: '4', prompt: 'So, let’s consider first of all {{blank}}.', accept: ['helping neighbours', 'helping neighbors'] },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'Answer every question as **fully** as possible, so the examiner can hear the range of your language. Expand on your answers.' },
        { type: 'video', video: 13, title: 'Video 13 · Emanuele answers Part 3 questions' },
        { type: 'list', items: QUESTIONS },
        {
          type: 'quiz',
          quiz: {
            id: 's3-1.3',
            title: '1.3 Which question (A–H) was Emanuele answering?',
            questions: (
              [
                ['1', 'I think governments should create… the right base.', 5],
                ['2', 'But sometimes I understand that it’s difficult to help some people.', 7],
                ['3', 'You may have a problem some day and if there is someone that can help you, it’s a good thing.', 1],
                ['4', 'I think the most common action you can do would be to lend him something he doesn’t have.', 0],
                ['5', 'Life in cities is quite stressful.', 3],
                ['6', 'I think that everyone should help each other first, then the government can create the structure…', 6],
                ['7', 'I think it depends on the country. For example, the experience I had here in England showed me that people are much more helpful here.', 2],
                ['8', 'You should always try to be helpful because you can’t base your attitude on a past experience.', 4],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `*${p}*`, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
          },
        },
        { type: 'keypoints', title: '1.4 Ways to expand your answers in Part 3', items: TECHNIQUES },
        {
          type: 'quiz',
          quiz: {
            id: 's3-1.5',
            title: '1.5 Which technique does each beginning introduce?',
            optionBox: { items: TECHNIQUES },
            questions: (
              [
                ['1', 'For instance, when we…', [1]],
                ['2', 'If that happened, then…', [3, 4]],
                ['3', 'Well, I think…', [0]],
                ['4', 'On the other hand, some people believe…', [5]],
                ['5', 'This happens because…', [2]],
                ['6', 'One way of dealing with this is…', [4]],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'multi', id, prompt: `*${p}*`, options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: [...a], explain: a.length > 1 ? 'Either technique fits.' : undefined })),
          },
        },
        {
          type: 'speak',
          task: {
            id: 's3-opinions',
            title: '1.7 Your turn: give and expand your opinion',
            part: 3,
            prompt:
              '1. Do you think it’s more important to earn a large salary or to be happy in your job?\n2. Do you think some people spend too much time on their computers these days? *[Why?]*\n3. Should the government try to control the internet, or should people be able to write whatever they want?\n4. Pollution is a problem in many countries. What can governments do about it?\n5. Do you think newspapers and books will eventually disappear?\n\nUse at least two techniques from 1.4 in each answer.',
            talkSeconds: 240,
            model:
              '*(Sample answers written for this course.)*\n\n**1** Well, I think being happy matters more, as long as you earn enough to live comfortably. We spend most of our lives at work, so if you hate your job, a big salary won’t make up for it. On the other hand, some people believe money gives you freedom, and I can see their point if they have a family to support.\n\n**2** Yes, definitely. For instance, when I travel by train, almost everyone is looking at a screen. This happens because phones and laptops are designed to keep our attention. If it continues, I think we might lose some of our ability to concentrate.\n\n**3** It depends what you mean by control. I don’t think governments should decide what people can say, but one way of dealing with harmful content would be to make the big companies responsible for removing it quickly.\n\n**4** The most effective thing would be to invest in public transport, because traffic is the main cause of pollution in cities. They could also give people incentives, such as lower taxes on electric cars.\n\n**5** I doubt it. Printed newspapers are definitely declining, but people still love the feel of a real book. Actually, in my country, book sales went up last year, so I think they’ll survive alongside e-books.',
          },
        },
      ],
    },
    {
      id: 's3-2',
      title: 'Agreeing and disagreeing',
      minutes: 15,
      blocks: [
        { type: 'text', md: 'Sometimes the examiner gives an opinion and asks, *“Would you agree with that?”*' },
        {
          type: 'quiz',
          quiz: {
            id: 's3-2.1',
            title: '2.1 How strongly does each response agree?',
            questions: (
              [
                ['1', 'Oh no, not at all.', 0],
                ['2', 'Well, I think there are valid points for both.', 2],
                ['3', 'I totally agree with that.', 4],
                ['4', 'I think I would probably have to say no.', 1],
                ['5', 'To a certain extent, yes.', 3],
                ['6', 'I completely disagree.', 0],
                ['7', 'I can see your point, but…', 1],
                ['8', 'Yes, I think that’s absolutely right.', 4],
                ['9', 'Actually, I think it depends on the situation.', 2],
                ['10', 'It seems to me that there are two sides to consider.', 2],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `“${p}”`, options: AGREE, answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Don’t be afraid to **disagree** with the examiner. The opinions they give aren’t necessarily what they think; they’re a chance for you to show your language and ideas.',
        },
        { type: 'tip', kind: 'study', md: 'Part 3 needs **your own opinions**. Read newspapers and watch the news to keep up with current issues.' },
        {
          type: 'speak',
          task: {
            id: 's3-agree',
            title: '2.2 Your turn: would you agree with that?',
            part: 3,
            prompt:
              'For each statement, say how far you agree using a phrase from 2.1, then explain why.\n\n1. Video games in general are a lot more violent nowadays.\n2. People should be made to retire earlier so that younger people have a better chance of getting a job.\n3. Robots will play a more important role in our lives in the future.\n4. We don’t do enough to protect the environment.\n5. Everyone should take some sort of further education.',
            talkSeconds: 180,
          },
        },
      ],
    },
    {
      id: 's3-3',
      title: 'Improving your Lexical Resource',
      minutes: 25,
      blocks: [
        {
          type: 'text',
          md: 'You score well for **Lexical Resource** if you use a wide range of vocabulary, avoid repeating the same words and use some **idiomatic expressions** where they fit.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 's3-3.1',
            title: '3.1–3.2 Idiomatic expressions',
            questions: (
              [
                ['1', 'I felt as though I didn’t have…', 'a care in the world.', 'I was very relaxed.'],
                ['2', 'I couldn’t keep…', 'a straight face.', 'I found it difficult not to laugh.'],
                ['3', 'Actions speak…', 'louder than words.', 'What we do matters more than what we say.'],
                ['4', 'My boss was…', 'a bit of a slave driver.', 'I was made to work very hard.'],
                ['5', 'My sister and I are like…', 'two peas in a pod.', 'We’re very similar.'],
                ['6', 'You can’t judge a book…', 'by its cover.', 'Appearances can be deceiving.'],
              ] as const
            ).flatMap(([id, start, end, meaning], _i, all): Question[] => [
              { kind: 'choice', id: `${id}a`, prompt: `**${start}**`, options: all.map((x) => x[2]), answer: all.findIndex((x) => x[2] === end) },
              { kind: 'choice', id: `${id}b`, prompt: `What does *${start.replace('…', '')} ${end}* mean?`, options: all.map((x) => x[3]), answer: all.findIndex((x) => x[3] === meaning) },
            ]),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's3-3.3',
            title: '3.3 Basic or higher-level vocabulary?',
            instructions: 'These are words and phrases Emanuele used in Part 3.',
            questions: (
              [
                ['holiday', 0],
                ['help', 0],
                ['it depends on', 1],
                ['experience', 1],
                ['attitude', 1],
                ['small', 0],
                ['base (something) on', 1],
                ['create the structure', 1],
                ['personal responsibility', 1],
                ['children', 0],
                ['act in the right way', 1],
                ['allow people to', 1],
                ['everybody deserves', 1],
                ['bad', 0],
                ['more or less', 1],
                ['house', 0],
              ] as const
            ).map(([w, a], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `**${w}**`, options: ['basic', 'higher-level'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's3-3.4',
            title: '3.4 Why did Emanuele get Band 7 for Lexical Resource?',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Why not higher?',
                options: [
                  'He only used basic vocabulary.',
                  'He used a wide range, including higher-level vocabulary, but made some mistakes with it.',
                  'He spoke too slowly.',
                ],
                answer: 1,
              },
              { kind: 'gap', id: '2', prompt: '“take a look at his house” → {{blank}} his house', accept: ['take care of', 'look after'] },
              { kind: 'gap', id: '3', prompt: '“to take up a mindset” → to {{blank}} a mindset', accept: ['develop', 'create'] },
              { kind: 'gap', id: '4', prompt: '“but by the way you should always try to be helpful” → but {{blank}} you should always try to be helpful', accept: ['anyway', 'in any case'] },
            ],
          },
        },
        {
          type: 'speak',
          task: {
            id: 's3-neighbours',
            title: '3.6 Your turn: the Part 3 discussion',
            part: 3,
            prompt: `Answer the examiner’s questions from Video 13 yourself. Try to use some higher-level vocabulary.\n\n${QUESTIONS.map((q) => `- ${q}`).join('\n')}`,
            talkSeconds: 270,
          },
        },
      ],
    },
  ],
}
