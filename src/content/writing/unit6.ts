import type { Question, Unit } from '../types'

const INTERNET_TASK =
  'You should spend about 40 minutes on this task.\n\n**The internet allows us to stay connected with each other no matter where we are. On the other hand, it also isolates us and encourages people not to socialise.**\n\nTo what extent do you agree or disagree with these statements?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'

const SAMPLE =
  '*(Sample answer written for this course, not from the book.)*\n\nThe internet is a wonderful tool that helps us to keep in touch with people anywhere in the world. However, some websites can become an obsession and may encourage people to stay at home instead of going out to see their friends. In my view, the internet brings people closer together far more often than it pushes them apart, although the risk of isolation is real.\n\nOn the one hand, online communication has transformed family life. My cousin, for example, travelled for a year but kept in touch with his family every day through video calls. Through the internet we can also share photographs and memories with relatives who live far away, something that was slow and expensive only a generation ago. The business world benefits in the same way, as colleagues in different countries can work together instantly.\n\nOn the other hand, constant connection has drawbacks. Instant messages and emails mean that it is difficult to escape from work, even at home. Moreover, some people spend so much time on social media that they neglect face-to-face friendships. A friend of mine uses a social-networking site a great deal, yet we rarely see her in person, and I would argue that virtual friends cannot replace real ones.\n\nIn conclusion, I partly agree with both statements. The internet is an excellent way to stay connected, but only if we use it to support, rather than replace, our real relationships. The responsibility lies with each user to find the right balance.'

const meanings = ['connected to the topic', 'to give a summary of', 'a means of achieving something', 'to consider the different sides', 'how far or how much', 'to view or judge', 'a change for the better', 'an element or condition']

export const unit6: Unit = {
  id: 'writing-6',
  number: 6,
  title: 'Task 2: Getting ready to write',
  summary: 'Understand Task 2 questions, plan a balanced answer with relevant ideas, and write an introduction in your own words.',
  skills: ['Understanding the task', 'Planning and organising', 'Task Response', 'Writing an introduction'],
  lessons: [
    {
      id: 'w6-1',
      title: 'Understanding the task',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'Task 2 gives you **one or two statements** (or a quotation giving someone’s opinion), a **specific question** to answer, and the **types of idea** to include. The same task is used for Academic and General Training.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w6-1.1',
            title: '1.1 Key words in Task 2 questions',
            questions: (
              [
                ['1', 'to what extent', 4],
                ['2', 'positive trend', 6],
                ['3', 'a factor', 7],
                ['4', 'an approach', 2],
                ['5', 'to regard', 5],
                ['6', 'to outline', 1],
                ['7', 'to discuss', 3],
                ['8', 'relevant', 0],
              ] as const
            ).map(([id, w, a]): Question => ({ kind: 'choice', id, prompt: `**${w}**`, options: meanings, answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w6-1.2',
            title: '1.2 Match each statement to a question',
            optionBox: {
              items: [
                'A What are the advantages and disadvantages of each system?',
                'B Discuss both statements and give your own opinion.',
                'C To what extent do you think this is a positive trend?',
                'D How realistic do you think this is?',
                'E To what extent do you agree or disagree with this view?',
              ],
            },
            questions: (
              [
                ['1', 'Children have to be educated, but they also have to be allowed to learn things for themselves.', [3, 4]],
                ['2', '‘Advertisements spoil our enjoyment of today’s entertainment.’ ‘I think the adverts are often more enjoyable than the programmes they interrupt.’', [1]],
                ['3', 'The world would be a happier place if we all enjoyed our work.', [3, 4]],
                ['4', 'Computers allow us to stay connected with each other. However, they also encourage people not to go out and socialise.', [1, 4]],
                ['5', 'Some countries reduce inner-city traffic by increasing public transport. Others impose a tax on people who drive in the city.', [0]],
                ['6', 'Nowadays, more people are travelling to remote places, spreading their own language and culture as a result.', [2]],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'multi', id, prompt: `${id} *${p}*`, options: ['A', 'B', 'C', 'D', 'E'], answer: [...a], explain: a.length > 1 ? 'More than one question could fit.' : undefined })),
          },
        },
      ],
    },
    {
      id: 'w6-2',
      title: 'Planning and organising your ideas',
      minutes: 20,
      blocks: [
        { type: 'text', md: 'Always **plan** before you write. Without a plan your ideas will be disorganised and you’ll lose marks.' },
        {
          type: 'tip',
          kind: 'test',
          md: 'Task 2 is **two thirds** of your Writing score. Spend the full **40 minutes** on it, including **4–5 minutes planning**.',
        },
        { type: 'text', md: INTERNET_TASK },
        {
          type: 'table',
          caption: 'What your answer must include',
          head: ['You must include', 'You can include'],
          rows: [['Your own opinion about the statements · the reasons for your opinion', 'Examples from your own experience, but only if they are relevant']],
        },
        {
          type: 'reflect',
          prompt: '**2.3** Decide on your point of view, and note your own experience of this topic.',
        },
        {
          type: 'keypoints',
          title: 'For a good Task Response score',
          items: ['Explain your **own opinions** on the topic.', '**Support** them with personal examples or your knowledge of the world.', 'Include **only relevant** ideas.', 'Write **at least 250 words**.'],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w6-2.4',
            title: '2.4–2.6 Sort the candidate’s ideas',
            instructions: 'Cross out the irrelevant ideas, then sort the rest into the two sides of the argument.',
            questions: (
              [
                ['1', 'Instant communication (e.g. emails/text messages) means it is difficult to escape from work.', 1],
                ['2', 'The internet makes it easier to do your homework.', 2],
                ['3', 'In my company, computers have replaced many staff and caused more unemployment.', 2],
                ['4', 'A friend of mine uses a social-networking site a great deal but we rarely see her.', 1],
                ['5', 'Virtual friends made on the internet cannot be compared to our actual friends and family.', 1],
                ['6', 'I learned to type using a computer program; these programs make learning fun.', 2],
                ['7', 'My cousin travelled for a year but kept in touch with his family every day.', 0],
                ['8', 'With more and more technological advances, our society will continue to develop faster.', 2],
                ['9', 'Through the internet, we can share memories with people who are far away.', 0],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `${id} ${p}`, options: ['For: it helps us stay connected', 'Against: it isolates us', 'Not relevant: cross it out'], answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Coherence counts too. Make notes under **two headings** (for / against). These become your **middle paragraphs**, and a balanced answer looks at both sides equally.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w6-2.7',
            title: '2.7–2.8 Balance the argument',
            questions: [
              { kind: 'choice', id: '1', prompt: 'Which side needs more ideas?', options: ['For: the internet helps us stay connected (only 2 ideas)', 'Against: the internet isolates us'], answer: 0 },
              {
                kind: 'choice',
                id: '2',
                prompt: 'Which idea is best to add?',
                options: ['The business world benefits from the immediate contact provided by the internet.', 'The internet has both advantages and disadvantages.'],
                answer: 0,
                explain: 'It’s a specific further argument “for”. The other just repeats the question.',
              },
            ],
          },
        },
        { type: 'tip', kind: 'study', md: 'Read the **letters page** of a newspaper: it’s full of opinions. Decide whether you agree and why. It builds your bank of ideas.' },
      ],
    },
    {
      id: 'w6-3',
      title: 'Getting started: writing an introduction',
      minutes: 50,
      blocks: [
        { type: 'text', md: 'Start by **restating the question in your own words**.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w6-3.1',
            title: '3.1 Which statement does each introduction restate?',
            instructions: 'Use statements 1–6 from lesson 1.',
            questions: (
              [
                ['A', 'Each year, there are more and more cars on our streets creating congestion and causing delays. There are several ways that local governments can try to solve these problems.', 4],
                ['B', 'Unless we are born into wealth, we all need to find a way to earn a living. For many, our working life takes up most of our waking hours and this can make us very unhappy indeed.', 2],
                ['C', 'As a society, we have a duty to teach our young people. However, there are some lessons that we need to learn for ourselves.', 0],
                ['D', 'Marketing involves teaching as many people as possible about a product. There is no better way to reach people than through television, popular culture and the internet.', 1],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `**${id}** ${p}`, options: ['1', '2', '3', '4', '5', '6'], answer: a })),
          },
        },
        { type: 'tip', kind: 'test', md: 'You lose marks if you **copy words** from the question. Paraphrase.' },
        {
          type: 'reflect',
          prompt:
            '**3.2** This introduction copies too much from the question. Rewrite it using: *keep in touch · however · anywhere in the world · obsession · stay at home · see their friends*\n\n“The internet is a wonderful tool that helps us to **stay connected** with each other **no matter where we are**. **On the other hand**, some websites **isolate us** and **encourage us not to socialise**.”',
          model:
            'The internet is a wonderful tool that helps us to keep in touch anywhere in the world. However, some websites can become an obsession and may encourage people to stay at home instead of going out to see their friends.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w6-3.3',
            title: '3.3–3.4 Finishing the introduction',
            instructions:
              'After restating the question, you could: 1 give your interpretation of words in the question · 2 explain what you intend to write about · 3 give a brief reaction · 4 summarise the topic through a new question.',
            questions: [
              ...(
                [
                  ['A', 'Does the internet really help us to develop relationships?', 3],
                  ['B', 'We need to consider both the benefits and the drawbacks of the internet.', 1],
                  ['C', 'I think the word ‘tool’ is important here. In my view it shows how impersonal this contact is.', 0],
                  ['D', 'These statements summarise my own mixed feelings towards the internet.', 2],
                ] as const
              ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `**${id}** ${p}`, options: ['1 interpretation', '2 what I’ll write about', '3 brief reaction', '4 a new question'], answer: a })),
              {
                kind: 'choice',
                id: 'final',
                prompt: 'Which makes the best **final sentence** for this introduction?',
                options: [
                  'It seems clear that the internet brings a lot of problems.',
                  'Is the internet a positive or a negative influence on our lives?',
                  'How can we ensure that the internet does not cause widespread problems?',
                  'Let us consider the arguments for and against computers.',
                ],
                answer: 1,
                explain: '1 and 3 deal with only one side; 4 is about computers, not the internet.',
              },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: '**Don’t memorise whole answers.** You get a very low score if you do. High scorers use language **flexibly**, and that comes from lots of reading and writing practice.',
        },
        { type: 'write', task: { id: 'w6-internet', title: 'Your turn: the full Task 2', prompt: INTERNET_TASK, minWords: 250, minutes: 40, criteria: 'task2', model: SAMPLE } },
      ],
    },
  ],
}
