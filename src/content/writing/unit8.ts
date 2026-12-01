import type { Question, Unit } from '../types'

const ESSAY_WITH_MISTAKES =
  'The internet is a wonderful tool that helps us to keep in touch wherever we are. However, I do think that some people can find **¹it** quite addictive. Progress often comes at a price, and there are many who is concerned about the impact the internet has on our daily life.\n\nFirst, let us consider the benefits the internet brought. Undoubtedly, the greatest of **²these** is the ease with wich **³it** allows us to make contact with people anywhere in the world. Noudays, the business world makes use of this every day. Without the internet, companies would find it extremely difficult to expand or meet the needs of **⁴their** customers. This same ability to keep in touch extends into our personal lives. For example, when my cousins were backpacking around the world **⁵they** were able to reassure thier family and friends that all was well and also share memories almost immediately, using social networking sites.\n\nProgress comes at a price, however, and there is another side to the coin. **⁶This convenience** that the internet brings means that our work is only ever a mouse click away. Consequently, many people find it difficult to ever escaping from work. In addition, the websites that encourage us to keep in touch may, ironically, lead to anti-social behaviour in some users. **⁷These people** end up with more virtual friends than actual friendships. In reality, **⁸their** feeling of connectedness may only be an illusion as **⁹they** become more and more isolated in their homes.\n\nTo summarise, I completely agree that, although there are clear benefits to the internet, there are also certain risks. Having said that, I belive that **¹⁰these** can be minimise through education. As far as I’m concern, something that can bring the world into the home of a person who is disabled and essentially housebound is more indispensable than intrusive.'

const ESSAY_CORRECTED =
  'The internet is a wonderful tool that helps us to keep in touch wherever we are. However, I do think that some people can find it quite addictive, and there are many who are concerned about the impact the internet has on our daily life.\n\nFirst, let us consider the benefits the internet has brought. Undoubtedly, the greatest of these is the ease with which it allows us to make contact with people anywhere in the world. Nowadays, the business world makes use of this every day. Without the internet, companies would find it extremely difficult to expand or meet the needs of their customers. This same ability to keep in touch extends into our personal lives. For example, when my cousins were backpacking around the world they were able to reassure their family and friends that all was well and also share memories almost immediately, using social networking sites.\n\nProgress comes at a price, however, and there is another side to the coin. This convenience that the internet brings means that our work is only ever a mouse click away. Consequently, many people find it difficult to ever escape from work. In addition, the websites that encourage us to keep in touch may, ironically, lead to anti-social behaviour in some users. These people end up with more virtual friends than actual friendships. In reality, their feeling of connectedness may only be an illusion as they become more and more isolated in their homes.\n\nTo summarise, I completely agree that, although there are clear benefits to the internet, there are also certain risks. Having said that, I believe that these can be minimised through education. As far as I’m concerned, something that can bring the world into the home of a person who is disabled and essentially housebound is more indispensable than intrusive.'

const COMPUTERS_TASK =
  'You should spend about 40 minutes on this task.\n\n**Computers are now used in almost every area of daily life, yet some people still do not know how to use them and are becoming more and more disadvantaged.**\n\nWhat problems does this cause? What can governments and individuals do to solve them?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'

const COMPUTERS_SAMPLE =
  '*(Sample answer written for this course, not from the book.)*\n\nNowadays, computers have become an essential part of banking, shopping, education and work. However, a significant number of people, many of them elderly or on low incomes, still lack basic computer skills. This essay will consider the problems this causes and suggest how they might be solved.\n\nThe most obvious difficulty is access to services. Many banks and government offices now expect customers to manage their affairs online, so people without computer skills may pay higher fees or wait much longer for help. Furthermore, the job market increasingly demands digital skills. Consequently, those who cannot use a computer are likely to find themselves limited to a smaller range of jobs, often with lower wages. There is also a social cost: as friends and families communicate more through messages and video calls, people who are not online can become isolated.\n\nThere are, however, several practical solutions. Governments could fund free courses in libraries and community centres, where patient tutors teach basic skills such as sending emails and making online payments. In my country, for example, a scheme of this kind has helped thousands of retired people to stay in touch with their grandchildren. Individuals can also play their part. Younger relatives, in particular, could spend a little time each week showing older family members how to use a computer.\n\nIn conclusion, a lack of computer skills can lead to financial, professional and social disadvantages. I believe that a combination of government-funded training and support from families is the most effective way to make sure that nobody is left behind.'

const REFS = ['the internet', 'benefits', 'companies', 'my cousins', 'the ability to keep in touch', 'some users', 'risks'] as const

const misspelt: [string, string][] = [
  ['govenment', 'government'],
  ['untill', 'until'],
  ['nowdays', 'nowadays'],
  ['belive', 'believe'],
  ['becuse', 'because'],
  ['contries', 'countries'],
  ['peopl', 'people'],
  ['oppotunities', 'opportunities'],
  ['betwen', 'between'],
  ['enviroment', 'environment'],
  ['tecnology', 'technology'],
  ['importent', 'important'],
  ['expereince', 'experience'],
  ['compettion', 'competition'],
  ['thier', 'their'],
  ['morden', 'modern'],
  ['concluson', 'conclusion'],
  ['chidren', 'children'],
  ['resturant', 'restaurant'],
  ['soceity', 'society'],
]

export const unit8: Unit = {
  id: 'writing-8',
  number: 8,
  title: 'Task 2: Checking and correcting',
  summary: 'Check your ideas against your plan, fix spelling, grammar and punctuation, and judge your own band level.',
  skills: ['Developing ideas clearly', 'Grammatical accuracy', 'Spelling and punctuation', 'Assessing your level'],
  lessons: [
    {
      id: 'w8-1',
      title: 'Developing your ideas clearly',
      minutes: 20,
      blocks: [
        {
          type: 'text',
          md: 'Always leave **three or four minutes** to read through your answer. First check your **ideas** against your plan: did you include them all? Are they organised and connected logically?',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Examiners judge how **accurate** your sentences are and whether you use a **range** of structures, not just basic ones. Vary your sentences.',
        },
        {
          type: 'passage',
          passage: {
            id: 'w8-essay',
            title: 'A candidate’s answer: “The internet keeps us connected / isolates us”',
            subtitle: 'This answer has some mistakes, which you’ll find in lesson 2.',
            paragraphs: ESSAY_WITH_MISTAKES.split('\n\n').map((text) => ({ text })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w8-1.2a',
            title: '1.2 What do the numbered words refer back to?',
            instructions: 'Writers use words like these to avoid repetition.',
            questions: (
              [
                ['1', 'it', 'the internet'],
                ['2', 'these', 'benefits'],
                ['3', 'it', 'the internet'],
                ['4', 'their', 'companies'],
                ['5', 'they', 'my cousins'],
                ['6', 'This convenience', 'the ability to keep in touch'],
                ['7', 'These people', 'some users'],
                ['8', 'their', 'some users'],
                ['9', 'they', 'some users'],
                ['10', 'these', 'risks'],
              ] as const
            ).map(([id, w, a]): Question => ({
              kind: 'choice',
              id,
              prompt: `**${id}** “${w}”`,
              options: [...REFS],
              answer: REFS.indexOf(a),
            })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w8-1.2b',
            title: '1.2 Find the signposting words',
            questions: [
              { kind: 'gap', id: 'a', prompt: 'introduces what you want to talk about first: {{blank}}', accept: ['First', 'First,'] },
              { kind: 'gap', id: 'b', prompt: 'introduces a contrasting idea: {{blank}}', accept: ['However'] },
              { kind: 'gap', id: 'c', prompt: 'adds a supporting idea: {{blank}}', accept: ['In addition'] },
              { kind: 'gap', id: 'd', prompt: 'shows you are giving an example: {{blank}}', accept: ['For example'] },
              { kind: 'gap', id: 'e', prompt: 'shows you are giving a personal opinion: {{blank}}', accept: ['Undoubtedly', 'As far as I’m concerned', "As far as I'm concerned", 'I believe'] },
              { kind: 'gap', id: 'f', prompt: 'explains the result of a situation: {{blank}}', accept: ['Consequently'] },
              { kind: 'gap', id: 'g', prompt: 'introduces a summary: {{blank}}', accept: ['To summarise'] },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**1.2.3** Write the plan the candidate might have used before writing.',
          model:
            '**Introduction:** agree with both points\n**For:** benefits of the internet · businesses use it every day and couldn’t meet customers’ needs without it · personal lives: keeping in touch (my cousins backpacking)\n**Against:** the other side of the coin · too convenient, we can’t escape work · social networking can make us anti-social · feeling connected may be an illusion\n**Conclusion:** I agree · education can help · benefits outweigh drawbacks (e.g. disabled people isolated at home)',
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Practise **handwriting** quickly and neatly, and ask someone to check it’s legible. There’s no time in the exam to write a rough copy and rewrite it, so plan first and check at the end instead.',
        },
      ],
    },
    {
      id: 'w8-2',
      title: 'Grammatical accuracy, spelling and punctuation',
      minutes: 20,
      blocks: [
        {
          type: 'quiz',
          quiz: {
            id: 'w8-2.1',
            title: '2.1 Correct the mistakes in the candidate’s answer',
            instructions: 'Use the 📄 Passage button to look back at the answer.',
            questions: [
              { kind: 'gap', id: 's1', prompt: 'Spelling: wich → {{blank}}', accept: ['which'] },
              { kind: 'gap', id: 's2', prompt: 'Spelling: Noudays → {{blank}}', accept: ['Nowadays'] },
              { kind: 'gap', id: 's3', prompt: 'Spelling: thier → {{blank}}', accept: ['their'] },
              { kind: 'gap', id: 's4', prompt: 'Spelling: belive → {{blank}}', accept: ['believe'] },
              { kind: 'gap', id: 'v1', prompt: 'Verb: there are many who **is** concerned → {{blank}}', accept: ['are'] },
              { kind: 'gap', id: 'v2', prompt: 'Verb: the benefits the internet **brought** → {{blank}}', accept: ['has brought'] },
              { kind: 'gap', id: 'v3', prompt: 'Verb: difficult to ever **escaping** from work → {{blank}}', accept: ['escape'] },
              { kind: 'gap', id: 'v4', prompt: 'Verb: these can be **minimise** → {{blank}}', accept: ['minimised', 'minimized'] },
              { kind: 'gap', id: 'v5', prompt: 'As far as I’m **concern** → {{blank}}', accept: ['concerned'] },
              {
                kind: 'choice',
                id: 'r',
                prompt: 'Which phrase is used twice (so one should be cut)?',
                options: ['Progress comes at a price', 'keep in touch', 'In addition'],
                answer: 0,
              },
            ],
          },
        },
        {
          type: 'keypoints',
          title: 'In your last few minutes, check',
          items: ['your **spelling**: careless mistakes', 'your **grammar**: subject–verb agreement and tenses', 'your **punctuation**: full stops, capital letters, commas', 'your **handwriting**: any unclear words'],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w8-2.2',
            title: '2.2 Twenty commonly misspelt words',
            instructions: 'These are some of the words IELTS candidates misspell most often.',
            questions: misspelt.map(([w, a], i): Question => ({ kind: 'gap', id: String(i + 1), prompt: `${w} → {{blank}}`, accept: [a] })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w8-2.3',
            title: '2.3 Correct the punctuation',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which is correct?',
                options: [
                  'According to the survey, the population will grow more and more. It is predicted that by 2050 the population will have increased by 30%.',
                  'According to the survey, the population will grow more and more, it is predicted that by 2050 the population will have increased by 30%.',
                ],
                answer: 0,
                explain: 'Two complete sentences can’t be joined with just a comma.',
              },
              { kind: 'choice', id: '2', prompt: 'Which is correct?', options: ['Many famous film stars are american.', 'Many famous film stars are American.'], answer: 1 },
              {
                kind: 'choice',
                id: '3',
                prompt: 'Which is correct?',
                options: ['My conclusion; therefore is that…', 'My conclusion, therefore, is that…'],
                answer: 1,
              },
              { kind: 'choice', id: '4', prompt: 'Which is correct?', options: ['the pie chart gives us information about…', 'The pie chart gives us information about…'], answer: 1 },
              {
                kind: 'choice',
                id: '5',
                prompt: 'Which is correct?',
                options: ['Many children spend hours playing video games, which can lead to health problems.', 'Many children spend hours playing video games which can lead to health problems.'],
                answer: 0,
              },
              {
                kind: 'choice',
                id: '6',
                prompt: 'Which is correct?',
                options: ['…the rate of both National and international calls…', '…the rate of both national and international calls…'],
                answer: 1,
              },
              {
                kind: 'choice',
                id: '7',
                prompt: 'Which is correct?',
                options: ['Nowadays in many universities around the world university students can…', 'Nowadays, in many universities around the world, university students can…'],
                answer: 1,
              },
            ],
          },
        },
        { type: 'tip', kind: 'study', md: 'We all repeat the same mistakes. Get to know **yours**, especially spelling mistakes, and practise them on purpose.' },
      ],
    },
    {
      id: 'w8-3',
      title: 'Assessing your language',
      minutes: 50,
      blocks: [
        {
          type: 'table',
          caption: 'What Band 4, 6 and 8 writing looks like',
          head: ['Band', 'Features'],
          rows: [
            ['4', 'Ideas are clear but there may be a lot of repetition · only basic vocabulary, used repetitively · a very limited range of structures, rarely accurate · frequent spelling mistakes · errors may cause problems for the reader'],
            ['6', 'Organises information and ideas clearly · an adequate range of vocabulary · a mix of simple and complex sentences · attempts less common vocabulary, with some mistakes · some errors in grammar, punctuation and spelling that don’t cause problems for the reader'],
            ['8', 'A wide range of vocabulary used fluently and flexibly · a wide range of structures, mostly accurate · only very occasional mistakes · skilful use of uncommon vocabulary · rare spelling errors'],
          ],
        },
        {
          type: 'passage',
          passage: {
            id: 'w8-extracts',
            title: 'Three extracts from Task 2 answers',
            paragraphs: [
              {
                label: 'A',
                text: 'Television in general is one of the most important tools of our daily life now. From children to adults, every age group enjoys watching the television programmes of their interest. TV in its early days was mainly used for news broadcasting and other important awareness for the public. But now it heavily influences our lives and it almost became an addiction. In today’s world, with the discovery of satellite television, almost every channel reaches our home and we have plenty of choice. In my opinion TV plays a great role in our lives as its a major source of information of happenings around the world…',
              },
              {
                label: 'B',
                text: 'Nowdays, with the developing of science and technology, more an more people use computers, computers are getting popular, people use computer to tapy their essaies, get information from internet, and computers are used in everywhere such as bank supermaket and so on. however, it has been widely noted that some people don’t know how to use computers. it make them inconvenient and uncomfortable in their lives…',
              },
              {
                label: 'C',
                text: 'Nowadays, technology is an esstential part of education. The use of computers in a classroom is so common that it is almost impossible to students follow their studies if they do not have computer skills. However, if the computer dominate the major role of education, what should be done with the teachers? Firstly, not all schools can provide computers for their students…',
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w8-3.2',
            title: '3.2 What band did each extract receive?',
            questions: [
              { kind: 'choice', id: 'A', prompt: 'Extract **A**', options: ['Band 4', 'Band 6', 'Band 8'], answer: 2 },
              { kind: 'choice', id: 'B', prompt: 'Extract **B**', options: ['Band 4', 'Band 6', 'Band 8'], answer: 0, explain: 'Frequent spelling mistakes, missing capitals, run-on sentences.' },
              { kind: 'choice', id: 'C', prompt: 'Extract **C**', options: ['Band 4', 'Band 6', 'Band 8'], answer: 1, explain: 'Clear ideas and a mix of structures, with some errors (esstential, to students follow, the computer dominate).' },
            ],
          },
        },
        { type: 'reflect', prompt: '**3.3** Which band description is closest to your own writing right now? What will you work on first?' },
        { type: 'write', task: { id: 'w8-internet-check', title: 'Check-and-correct practice: the internet essay', prompt: 'Rewrite the candidate’s internet essay from lesson 1 **with every mistake corrected** and the repeated phrase removed. Then compare with the corrected version.', minWords: 250, minutes: 15, criteria: 'task2', model: ESSAY_CORRECTED } },
        { type: 'write', task: { id: 'w8-computers', title: 'Final challenge: a full Task 2', prompt: COMPUTERS_TASK, minWords: 250, minutes: 40, criteria: 'task2', model: COMPUTERS_SAMPLE } },
        { type: 'tip', kind: 'note', md: '🎉 **That’s the whole Writing course!** Keep rewriting your answers: each attempt is saved, so you can watch your self-assessed band rise.' },
      ],
    },
  ],
}
