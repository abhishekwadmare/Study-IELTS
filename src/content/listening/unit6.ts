import type { Question, Unit } from '../types'

const stance = ['strong agreement', 'neither complete agreement nor disagreement', 'complete disagreement']
const extracts: [string, number, string][] = [
  ['Well, I **agree up to a point**.', 1, 'agree up to a point'],
  ['I think that’s a **really valid point**.', 0, 'really valid point'],
  ['Well, I’m **not so sure** about that.', 1, 'not so sure'],
  ['I think you’re **absolutely right**.', 0, 'absolutely right'],
  ['Hmm, that’s a bit **hard to believe**.', 1, 'hard to believe'],
  ['I think that’s **highly unlikely**.', 2, 'highly unlikely'],
  ['That seems **doubtful** to me.', 1, 'doubtful'],
  ['I have to admit I don’t like the **sound of that at all**.', 2, 'sound of that at all'],
]
const attitude: [string, number][] = [
  ['worried', 3],
  ['enthusiastic', 6],
  ['afraid', 4],
  ['confused', 5],
  ['irritated', 2],
  ['reluctant', 1],
  ['doubtful', 0],
]

export const unit6: Unit = {
  id: 'listening-6',
  number: 6,
  title: 'Attitude and opinion',
  summary: 'Hear how strongly people agree, follow suggestions and persuasion, and catch the final decision.',
  skills: ['Identifying attitudes and opinions', 'Persuading and suggesting', 'Reaching a decision', 'Matching'],
  lessons: [
    {
      id: 'l6-1',
      title: 'Identifying attitudes and opinions',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'In Sections 1 and 3, speakers are often trying to **make a decision** or **reach an agreement**. Notice *how much* each speaker agrees: it tells you which idea survives and becomes the answer.',
        },
        { type: 'audio', track: 23, title: 'Eight short extracts' },
        {
          type: 'quiz',
          quiz: {
            id: 'l6-1.1',
            title: '1.1 What does each speaker show?',
            track: 23,
            questions: extracts.map(([, a], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `Extract ${i + 1}`, options: stance, answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l6-1.2',
            title: '1.2 Complete the extracts',
            track: 23,
            questions: extracts.map(([full, , gap], i): Question => ({
              kind: 'gap',
              id: String(i + 1),
              prompt: full.replace(`**${gap}**`, '{{blank}}'),
              accept: [gap],
            })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l6-1.3',
            title: '1.3 Attitude synonyms',
            instructions: 'In Sections 3 and 4 you may need to identify a speaker’s attitude. Match each word with its synonym.',
            optionBox: { items: ['a dubious', 'b hesitant', 'c annoyed', 'd concerned', 'e scared', 'f puzzled', 'g eager'] },
            questions: attitude.map(([w, a], i): Question => ({ kind: 'match', id: String(i + 1), prompt: `${i + 1} **${w}**`, options: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], answer: a })),
          },
        },
        { type: 'audio', track: 24, title: 'A Section 3 discussion' },
        {
          type: 'quiz',
          quiz: {
            id: 'l6-1.4',
            title: '1.4 What surprised the students?',
            track: 24,
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'What aspect of the research did the students find surprising?',
                options: ['The amount of time it took to achieve results.', 'The reaction of the public to the research.', 'The findings that the research produced.'],
                answer: 2,
                explain: '“Didn’t you think the results were astonishing?” The time taken was “to be expected”; the public reaction was “typical”.',
              },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**1.5** Listen again. Write every word or phrase that means *surprising* or *unsurprising*.',
          model: '**Surprising:** astonishing, amazing, alarming\n**Unsurprising:** to be expected, typical',
        },
        {
          type: 'transcript',
          track: 24,
          md: 'A: So what did you think about the research?\nB: I thought it was well thought out, although it did take three years to produce any results.\nA: Yes, but that’s to be expected given the age of the participants. I mean, they had to chart their progress over several years.\nB: I suppose so.\nA: But didn’t you think the results were astonishing? I know I did.\nB: Yeah, me too. It’s amazing to think that watching TV can have such a clearly demonstrated effect on children’s obesity problems. It’s quite alarming really.\nA: I agree.\nB: People were generally unimpressed by the findings though, which is typical when there’s a suggestion that we change our behaviour.',
        },
      ],
    },
    {
      id: 'l6-2',
      title: 'Persuading and suggesting',
      minutes: 15,
      blocks: [
        { type: 'text', md: 'To reach a decision, speakers **suggest**, **agree**, **disagree** and try to **persuade** each other. The final answer is the idea they *agree* on, not the first one mentioned.' },
        {
          type: 'tip',
          kind: 'test',
          md: 'In matching tasks, the **questions** are discussed **in order**, but the **options in the box** come up in **random order**. Keep your eyes on the whole box as you listen.',
        },
        {
          type: 'table',
          caption: 'What do the students decide to do with each section of their project?',
          head: ['Presentation section', 'Decisions (A–F)'],
          rows: [
            ['1 Introduction', 'A reduce the length'],
            ['2 Advantages', 'B change the method of presentation'],
            ['3 Disadvantages', 'C write some more'],
            ['4 Conclusion', 'D make it more interesting'],
            ['', 'E check the sources are reliable'],
            ['', 'F make sure they have current data'],
          ],
        },
        {
          type: 'reflect',
          prompt: '**2.1** Before you listen: think of a synonym or paraphrase for each decision (A–F). Will you hear the *sections* or the *decisions* in order?',
          model:
            'The **presentation sections** will be in order; the **decisions** will not.\nreduce the length = cut / leave out · method = way · write some more = include something else · interesting = grab attention, enjoyable, exciting · check = verify · current data = the very latest information',
        },
        { type: 'audio', track: 25, title: 'Planning a presentation' },
        {
          type: 'quiz',
          quiz: {
            id: 'l6-2.2',
            title: '2.2 Match each section to a decision',
            track: 25,
            optionBox: {
              title: 'Decisions',
              items: ['A reduce the length', 'B change the method of presentation', 'C write some more', 'D make it more interesting', 'E check the sources are reliable', 'F make sure they have current data'],
            },
            questions: [
              { kind: 'match', id: '1', prompt: '1 Introduction', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 3, explain: 'Bring along real equipment to “grab their attention”.' },
              { kind: 'match', id: '2', prompt: '2 Advantages', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 0, explain: '“Perhaps we could leave some out?” “Agreed.”' },
              { kind: 'match', id: '3', prompt: '3 Disadvantages', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 1, explain: 'Video the quotes instead of reading them out.' },
              { kind: 'match', id: '4', prompt: '4 Conclusion', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 5, explain: 'Sources are already verified (E ✗). An Internet search to include “the very latest information”.' },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**2.4** Read the transcript below. Find phrases used to **make a suggestion**, **agree with an idea** and **disagree**.',
          model:
            '**Suggest:** Let’s…, shall we? · Why don’t we… · maybe we should… · perhaps we could… · I’d like to propose… · I think we should… · Should we…?\n**Agree:** Of course · Great idea · I agree · Agreed · that would be better · let’s give it a try · Absolutely\n**Disagree:** I don’t think we should…',
        },
        {
          type: 'transcript',
          track: 25,
          md: 'A: Right, let’s organise our presentation on the new science equipment, shall we? B: Yes, I’m a bit worried it’s overly long; we only have 10 minutes. A: Why don’t we go through each section then. B: OK, what about the introduction? I think that’s OK. A: Hmm. It’s not very exciting. I don’t think we should cut any of it though. B: Of course, and we can still do it the same way, but maybe we should bring along some actual equipment? A: Great idea, that would help grab their attention. Now, next we look at the benefits of this technology. We’ve got plenty about that. B: I agree. In fact, some of the ones we’ve chosen are pretty obvious, I think, perhaps we could leave some out? A: Agreed. And that would save some time. B: Yes, now, when it comes to the negatives, I’d like to propose something a little different. A: I like that section, it’s always enjoyable hearing about technology going wrong! B: Well, we’ve got a few thought-provoking quotes from people who’ve encountered specific problems. And we were planning on just reading them out but I think we should video them and play the recording instead. A: Oh, that would be better. And if we use a variety of media, I think we’ll get a higher mark. B: Yes. That’s what I was thinking. A: OK, let’s give it a try. Now, what about the conclusion? Should we include something else? It’s pretty short at the moment. B: Yes, but I think that’s OK. There’s not much more to say, really. We’ve already verified all our sources, so I don’t think there’s anything else left to do. A: Well, I think I’ll do an Internet search anyway, just to be sure we haven’t missed anything. B: OK, it would be good to be able to state that we have included all the very latest information. A: Absolutely.',
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'National radio stations from the UK, US, Canada, Australia and New Zealand have discussion programmes where people suggest ideas and debate solutions: perfect Section 3 practice.',
        },
      ],
    },
    {
      id: 'l6-3',
      title: 'Reaching a decision',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'Speakers often discuss a **problem**, suggest **solutions** and weigh up the **advantages and disadvantages** of each before they **decide**. Every rejected option is a distractor.',
        },
        {
          type: 'reflect',
          prompt: '**3.1** Before you listen, think of possible advantages and disadvantages for each option.\n\n**Section 1** The speakers decide to travel to the airport by A taxi · B bus · C car\n**Section 3** What do the students decide to do next? A ask their tutor for help · B do more research · C produce a typed copy of their notes',
          model: '**Section 1:** distance, cost, convenience, availability\n**Section 3:** to get help, to find out more, to make it presentable',
        },
        { type: 'audio', track: 26 },
        {
          type: 'quiz',
          quiz: {
            id: 'l6-3.2',
            title: '3.2 What did they decide?',
            track: 26,
            questions: [
              { kind: 'choice', id: '1', prompt: '**Section 1** The speakers decide to travel to the airport by', options: ['taxi', 'bus', 'car'], answer: 2, explain: 'Taxi is too expensive; the bus starts too late; her sister will drive them.' },
              {
                kind: 'choice',
                id: '2',
                prompt: '**Section 3** What do the students decide to do next?',
                options: ['ask their tutor for help', 'do more research on the topic', 'produce a typed copy of their notes'],
                answer: 2,
                explain: 'They have enough information, and will see the professor *after* they’ve put it together.',
              },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**3.3** Listen again. Note any language the speakers use to show they are reaching a decision or agreement.',
          model: '**Section 1:** …but the fare is so expensive · That’s true · It might be cheaper but… · That would be great · Yes. I’m sure she won’t mind\n**Section 3:** I don’t think we need to… · You’re right · But I’d rather do that after… · I don’t want to show him that · OK. Let’s…',
        },
        {
          type: 'transcript',
          track: 26,
          md: '**Section 1**\nA: How are we going to get to the airport on Monday? Shall we get a taxi? B: It would be nice and convenient but the fare is so expensive. A: That’s true. Well, if you want to save money, we could always take the bus. B: It might be cheaper but the bus doesn’t start running until 7 o’clock and we need to be at the airport by 6. I’ll ask my sister if she can give us a lift. A: That would be great if she could drive us. B: Yes. I’m sure she won’t mind.\n\n**Section 3**\nA: So, what else have we got to do? B: Well, we’ve gathered enough information. I don’t think we need to find out any more. A: You’re right. Should we go and see Professor Smith, then? We could ask his advice. B: Well, he could check it for us and make sure we’ve done enough. But I’d rather do that after we’ve put it all together. At the moment, we only have a lot of handwritten notes. I don’t want to show him that. A: OK. Let’s divide the material up and each put it on to a disc so that we can print off a nicely presented copy.',
        },
      ],
    },
  ],
}
