import type { Question, Unit } from '../types'

const GROUPS = ['connecting similar ideas', 'connecting different ideas', 'clarifying an idea', 'giving examples', 'giving a reason or conclusion']
const connectors: [string, number][] = [
  ['because of', 4],
  ['in addition', 0],
  ['that is', 2],
  ['furthermore', 0],
  ['consequently', 4],
  ['while', 1],
  ['so', 4],
  ['as a result', 4],
  ['whereas', 1],
  ['not only … but also', 0],
  ['however', 1],
  ['in spite of', 1],
  ['on the other hand', 1],
  ['despite', 1],
  ['for instance', 3],
  ['although', 1],
  ['also', 0],
  ['such as', 3],
  ['in fact', 2],
]

const ADVERTS_TASK =
  'You should spend about 40 minutes on this task.\n\n**‘Advertisements spoil our enjoyment of today’s entertainment.’**\n**‘I think the adverts are often more enjoyable than the programmes they interrupt.’**\n\nDiscuss both statements and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.'

const SAMPLE =
  '*(Sample answer written for this course, not from the book.)*\n\nMarketing involves telling as many people as possible about a product, and there is no better way to reach them than through television, films and the internet. However, opinions are sharply divided on whether this constant stream of advertising improves or ruins our entertainment.\n\nOn the one hand, it is easy to see why many viewers find adverts irritating. A gripping film can be interrupted several times an hour, which breaks the tension and makes it difficult to stay involved in the story. Furthermore, online videos increasingly force us to watch an advert before we can see the clip we actually chose. Consequently, a great deal of advertising appears to be an obstacle rather than a pleasure.\n\nOn the other hand, some advertisements are genuinely creative. Companies spend huge sums on short, funny or moving films, and certain adverts become more famous than the programmes around them. In addition, advertisements provide vital revenue for the entertainment industry. In other words, without them we could lose some forms of entertainment altogether, or have to pay much more for them.\n\nIn my view, both statements contain some truth, but I believe the second is more realistic for well-made adverts on free channels. Personally, I would rather watch a few clever adverts than pay higher subscription fees. Nevertheless, broadcasters should limit how often programmes are interrupted.\n\nIn conclusion, although adverts can certainly spoil a programme, they also fund much of what we watch and are sometimes entertaining in their own right.'

export const unit7: Unit = {
  id: 'writing-7',
  number: 7,
  title: 'Task 2: Expressing your ideas clearly',
  summary: 'Link ideas with the right connectors, avoid repetition, write in a formal style, express your view and conclude.',
  skills: ['Cohesion: linking ideas', 'Avoiding repetition', 'Formal style and word choice', 'Expressing a personal view', 'Conclusions'],
  lessons: [
    {
      id: 'w7-1',
      title: 'Linking ideas: cohesion',
      minutes: 15,
      blocks: [
        { type: 'text', md: '**Cohesion** means linking your ideas clearly. Without it you have a list of sentences, not a connected essay.' },
        { type: 'tip', kind: 'test', md: 'Examiners judge **how your ideas are organised** and **how you link** them. Planning first is the best way to keep ideas in a logical order.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-1.1',
            title: '1.1 What does each connector do?',
            questions: connectors.map(([w, a], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `**${w}**`, options: GROUPS, answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-1.2',
            title: '1.2–1.3 Choose the right connector',
            questions: [
              { kind: 'choice', id: '1', prompt: 'Advertisements provide vital revenue for the entertainment industry. ___, without adverts we could lose certain forms of entertainment altogether.', options: ['Consequently', 'Despite'], answer: 0, explain: 'Also possible: *As a result*.' },
              { kind: 'choice', id: '2', prompt: 'Nowadays, the internet has become an indispensable business tool. ___, we would find it very difficult to get through a working day without it.', options: ['Although', 'In fact'], answer: 1, explain: 'Also possible: *In other words*.' },
              { kind: 'choice', id: '3', prompt: 'The internet brings the world into our home. ___, we sometimes want to shut out the outside world from time to time.', options: ['Also', 'However'], answer: 1, explain: 'Also possible: *On the other hand*.' },
              { kind: 'choice', id: '4', prompt: 'Schools can give our children academic knowledge. ___, at school, children can learn social skills.', options: ['Whereas', 'Furthermore'], answer: 1, explain: 'Also possible: *In addition*.' },
              { kind: 'choice', id: '5', prompt: 'Many people today spend time on social networking sites. ___, Facebook and Twitter are both used around the world.', options: ['As a result', 'For example'], answer: 1, explain: 'Also possible: *For instance*.' },
            ],
          },
        },
      ],
    },
    {
      id: 'w7-2',
      title: 'Avoiding repetition and choosing the right words',
      minutes: 18,
      blocks: [
        {
          type: 'keypoints',
          title: 'Ways to avoid repeating words',
          items: [
            'Use a **synonym**.',
            'Use a **pronoun** to refer back: *This + noun / These + plural noun*. “…new animals, such as the cat. **This predator** preyed on the local wildlife.”',
            'Use a **group noun**: *This type of / These kinds of + noun*. “…new crops and animals. **This type of activity** can be disastrous.”',
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-2.1',
            title: '2.1 Replace the repeated words',
            instructions: 'funding · system · natural resources · facilities · method · technology',
            questions: [
              { kind: 'gap', id: '1', prompt: 'We depend on oil, coal and gas for most of our energy. However, {{blank}} will one day run out.', accept: ['these natural resources'] },
              { kind: 'gap', id: '2', prompt: 'Rural areas often lack hospitals, shops and schools. Living without easy access to {{blank}} can make life very difficult.', accept: ['these facilities', 'these types of facilities', 'these kinds of facilities'] },
              { kind: 'gap', id: '3', prompt: 'Governments sometimes offer grants. This isn’t always effective because special {{blank}} often difficult to obtain.', accept: ['funding is'] },
              { kind: 'gap', id: '4', prompt: 'Some teachers ask students to copy texts from a blackboard. But {{blank}} does not help students become independent.', accept: ['this method', 'this type of method', 'this kind of method'] },
              { kind: 'gap', id: '5', prompt: 'In my country, cars driving through the city centre are charged a toll. {{blank}} has been a success because traffic has decreased.', accept: ['This system'] },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'An essay is **formal**. Never use notes, bullet points, abbreviations or casual language: you will lose marks.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-2.2',
            title: '2.2 Fix the informal style',
            questions: [
              { kind: 'gap', id: '1', prompt: 'Children with no access to education are most likely **gonna** end up in manual jobs. → {{blank}}', accept: ['going to'] },
              { kind: 'gap', id: '2', prompt: '…global warming **&** increased pollution. → {{blank}}', accept: ['and'] },
              { kind: 'gap', id: '3', prompt: '…our unhealthy lifestyle, **e.g.** we often use a car… → {{blank}}', accept: ['for example', 'for instance'] },
              { kind: 'gap', id: '4', prompt: 'Some businesses think it is **OK** to dump toxic waste. → {{blank}}', accept: ['acceptable'] },
              { kind: 'gap', id: '5', prompt: '**Kids** of any age need the right type of guidance. → {{blank}}', accept: ['Children'] },
              { kind: 'gap', id: '6', prompt: '…book flights, find a hotel, get maps, **etc.** → {{blank}}', accept: ['and so on'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-2.3',
            title: '2.3 Commonly confused words',
            questions: [
              { kind: 'choice', id: '1', prompt: 'I don’t think it is necessary for children to ___ about ancient history.', options: ['learn', 'study'], answer: 0 },
              { kind: 'choice', id: '2', prompt: 'It is important for us to try to ___ different cultures.', options: ['understand', 'know'], answer: 0 },
              { kind: 'choice', id: '3', prompt: 'Before I travel, I always take the time to ___ the local customs and rules.', options: ['find out about', 'know'], answer: 0 },
              { kind: 'choice', id: '4', prompt: 'It is almost impossible to get a good office job without up-to-date computer ___.', options: ['skills', 'knowledge'], answer: 0 },
              { kind: 'choice', id: '5', prompt: 'I don’t think we will be able to ___ this problem in our lifetime.', options: ['stop', 'solve'], answer: 1 },
              { kind: 'choice', id: '6', prompt: 'Young people are more attracted by flexible hours than by the thought of earning ___.', options: ['money', 'wages'], answer: 0 },
              { kind: 'choice', id: '7', prompt: 'Sadly, not all ___ receive sick pay and holiday pay.', options: ['employers', 'employees'], answer: 1 },
              { kind: 'choice', id: '8', prompt: 'A great deal of ___ is now done as we surf the internet.', options: ['advertising', 'advertisement'], answer: 0 },
            ],
          },
        },
        { type: 'tip', kind: 'study', md: 'Notice differences between English and your first language. Common mistakes are often shared by speakers of the same language, so make a note of yours.' },
      ],
    },
    {
      id: 'w7-3',
      title: 'Expressing a personal view and concluding',
      minutes: 55,
      blocks: [
        {
          type: 'text',
          md: 'Your Task 2 answer should show **your own views**. Use **A adverbs** (*personally, probably*), **B modals** (*might, could*), **C phrases** (*in my view*), **D verbs** (*appear to be, seem to be*). They also soften a simple fact into an opinion: *Travelling is dangerous* → *Travelling **can** be dangerous.*',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-3.1',
            title: '3.1 Which technique is used?',
            questions: (
              [
                ['1', 'As far as I’m concerned, we have not done enough to address the problem.', 2],
                ['2', 'Perhaps the current strategy will work.', 0],
                ['3', 'People seem to spend a lot more time at work than with their families nowadays.', 3],
                ['4', 'Following a vegetarian diet can help you save money.', 1],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `${id} ${p}`, options: ['A adverb', 'B modal', 'C phrase', 'D verb'], answer: a })),
          },
        },
        {
          type: 'reflect',
          prompt:
            '**3.2** Rewrite each sentence using the word in brackets.\n\n2 Personally, I don’t think this is a good idea. (view)\n3 I certainly wouldn’t like to do a job I didn’t enjoy. (personal)\n4 I think this could be a bad idea. (probably)\n5 In my view, life is much more complicated for young people nowadays. (can)\n6 Personally, I think every situation is different. (opinion)\n7 Nowadays, young people probably use their phones for multiple tasks. (generally)\n8 In my opinion, schools are more crowded than in the past. (seem)\n9 People generally enjoy walking through the streets. (appear)',
          model:
            '2 In my view, this is not a good idea.\n3 Personally, I wouldn’t like to have to do a job I didn’t enjoy.\n4 This is probably a bad idea.\n5 Life can be much more complicated for young people nowadays.\n6 In my opinion, every situation is different.\n7 Nowadays, young people generally use their mobile phones for multiple tasks.\n8 Schools seem to be more crowded than in the past.\n9 People appear to enjoy walking through the streets.',
        },
        { type: 'text', md: 'Don’t keep repeating *I think* or *I know*. Try **realise, feel, believe, imagine, can see**.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-3.3',
            title: '3.3 How sure is the writer?',
            questions: (
              [
                ['1', 'I **feel** it’s important for everyone to play an active role in reducing pollution.', 0],
                ['2', 'I **realise** that it could be difficult to cut costs like this.', 1],
                ['3', 'I **can see** that for people with a disability, the internet provides an essential lifeline.', 1],
                ['4', 'I **suppose** that allowing adverts on a football pitch might help reduce ticket prices.', 2],
                ['5', 'I **believe** that if we all made a positive effort then we could make real progress.', 0],
                ['6', 'I **imagine** that people with high-powered jobs find it difficult to escape from work.', 2],
                ['7', 'I **am convinced** that there is a connection between computer use and obesity.', 0],
                ['8', 'I **suspect** that the rich are not as happy as we think they are.', 2],
              ] as const
            ).map(([id, p, a]): Question => ({
              kind: 'choice',
              id,
              prompt: `${id} ${p}`,
              options: ['a strong belief', 'my understanding of the situation', 'a guess: I don’t know for sure'],
              answer: a,
            })),
          },
        },
        { type: 'text', md: 'Finish with a **conclusion**: a brief summary of your argument and ideas, and a good place to give your own opinion.' },
        {
          type: 'quiz',
          quiz: {
            id: 'w7-3.4',
            title: '3.4 Correct the conclusions',
            questions: [
              { kind: 'gap', id: '1', prompt: 'In conclusion, I completely disagree {{blank}} this view.', accept: ['with'] },
              { kind: 'gap', id: '2', prompt: 'As far as I am {{blank}}, this is a problem without any real solution.', accept: ['concerned'] },
              { kind: 'gap', id: '3', prompt: 'To summarise, {{blank}} there is a clear downside to our dependence on technology, I feel we have to cope with it.', accept: ['even though', 'although', 'though'] },
              { kind: 'gap', id: '4', prompt: '{{blank}}, there are both negatives and positives to this system…', accept: ['In conclusion'] },
              { kind: 'gap', id: '5', prompt: '{{blank}}, education is a vital part of every child’s life. (not “In my point of view”)', accept: ['In my view', 'From my point of view', 'In my opinion'] },
            ],
          },
        },
        { type: 'write', task: { id: 'w7-adverts', title: 'Your turn: discuss both statements', prompt: ADVERTS_TASK, minWords: 250, minutes: 40, criteria: 'task2', model: SAMPLE } },
      ],
    },
  ],
}
