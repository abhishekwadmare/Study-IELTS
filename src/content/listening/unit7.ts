import type { Question, Unit } from '../types'

const order = [
  'an old professor studying dried-up dinosaur bones',
  'I had to do a compulsory unit on extinction',
  'It’s an ancestor of the modern Australian wombat',
  'I immediately changed courses',
  'The very first field trip I went on',
  'I found a funny-looking piece of rock',
]
// The order the phrases are printed in the book.
const shuffled = [4, 2, 5, 0, 3, 1]
const infoTypes = ['A the methods used in a particular study', 'B the effects of an action', 'C the reason an action was carried out', 'D the conclusions that can be drawn from research', 'E the findings of an experiment']

const PAUL_1 =
  'Good morning, everyone. My name is Paul and I’m a palaeontologist. Now, when most people hear that, they immediately get an image of an old professor studying dried-up dinosaur bones or else they think of a great adventurer from the movies! Well, I’m neither. But I would like to talk to you today about how I came to be a palaeontologist and the reason I believe it is an important job. All my life, my main interest has been the environment. So, I actually started out as an ecology student. As a part of my degree course, I had to do a compulsory unit on extinction and a lecturer visiting from another university gave us a talk on Australia’s extinct animals. One of the animals he talked about was called the Diprotodon. It’s an ancestor of the modern Australian wombat. He described this enormous animal crossing ancient lakes, getting stuck in the mud and becoming part of the fossil record, which is what we call the preserved remains of animals and plants that we find. And I was fascinated. So fascinated that I immediately changed courses.\n\nBut palaeontology isn’t all easy going. The very first field trip I went on was pretty awful and we didn’t find anything! We went to an outback fossil site and we were digging in extreme conditions. I’ve learned since then that that’s pretty standard for work like this. But to make matters worse, after five days, I’d found nothing. I was getting really disheartened and I was starting to regret my decision, when on the last day of the trip, I was digging into the bank of an ancient dried-up riverbed and I found a funny-looking piece of rock. Inside it was a tooth from a giant kangaroo. Finding that one fossil made me realise that this was a field I really wanted to continue working in.'

export const unit7: Unit = {
  id: 'listening-7',
  number: 7,
  title: 'Following a lecture or talk',
  summary: 'Separate main ideas from extra details, follow how ideas connect, and handle technical explanations.',
  skills: ['Identifying main ideas', 'How ideas are connected', 'Understanding an explanation', 'Summary completion', 'Short answers'],
  lessons: [
    {
      id: 'l7-1',
      title: 'Identifying main ideas',
      minutes: 18,
      blocks: [
        { type: 'text', md: 'Listening questions focus on the **main points** a speaker makes. Between those points, speakers often add details that are **not directly related** to the main purpose. You need to tell the difference.' },
        {
          type: 'tip',
          kind: 'test',
          md: 'At the start of each talk you’re told **who** the speaker is and **why** they are talking. You won’t be tested on this, but it gives you a clear picture of the situation and helps you concentrate.',
        },
        { type: 'audio', track: 27, title: 'Paul, an Australian palaeontologist (part 1)' },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-1.1',
            title: '1.1 Put the phrases in the order you hear them',
            track: 27,
            optionBox: { items: shuffled.map((i, k) => `${'ABCDEF'[k]} ${order[i]}`) },
            questions: order.map((_, pos): Question => ({
              kind: 'match',
              id: String(pos + 1),
              prompt: `Heard ${['1st', '2nd', '3rd', '4th', '5th', '6th'][pos]}`,
              options: ['A', 'B', 'C', 'D', 'E', 'F'],
              answer: shuffled.indexOf(pos),
            })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-1.2',
            title: '1.2 What is the main topic?',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'Which of the following describes the main topic of the talk?',
                options: ['Important lectures Paul has given', 'Describing the process that led to Paul’s current role', 'Explaining how ancient Australian animals became extinct'],
                answer: 1,
              },
              {
                kind: 'multi',
                id: '2',
                prompt: '**1.3** Which THREE phrases give information **directly related** to the main purpose?',
                options: order,
                answer: [1, 3, 5],
                explain: 'The extinction unit started his interest, changing courses began his studies, and the rock (with a tooth inside) kept him going. The professor image, the wombat and the first field trip are extra detail.',
              },
            ],
          },
        },
        {
          type: 'text',
          md: 'You may need to **complete a summary**. It looks hard, so break it down: for each gap, ask yourself **what question** the missing word answers.',
        },
        {
          type: 'reflect',
          prompt: '**1.4** Write a question for each gap.\n\nPaul was interested in the **(1)**…… so took an ecology course at university. The course included a section on **(2)**…… and an interesting lecture caused him to quickly change his degree. Paul says working in palaeontology can be difficult and he describes the conditions as **(3)**…… However, the discovery of a **(4)**…… from an ancient animal made him realise he had made the right choice.',
          model: '1 What was Paul interested in? / Why did he take an ecology course?\n2 What did the course include?\n3 What are the conditions usually like in palaeontology?\n4 What did Paul find? / How did he know he’d made the right choice?',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-1.5',
            title: '1.5 Complete the summary',
            instructions: 'Write ONE WORD ONLY. Check your spelling!',
            track: 27,
            questions: [
              { kind: 'gap', id: '1', prompt: 'Paul was interested in the {{blank}} so took an ecology course at university.', accept: ['environment'] },
              { kind: 'gap', id: '2', prompt: 'The course included a section on {{blank}}…', accept: ['extinction'] },
              { kind: 'gap', id: '3', prompt: '…he describes the conditions as {{blank}}.', accept: ['extreme'] },
              { kind: 'gap', id: '4', prompt: 'However, the discovery of a {{blank}} from an ancient animal…', accept: ['tooth'] },
            ],
          },
        },
        {
          type: 'table',
          caption: '1.6 How the summary paraphrases the script (the information stays in the same order)',
          head: ['Recording script', 'Summary'],
          rows: [
            ['My main interest has been…', 'Paul was interested in…'],
            ['As a part of my degree course, I had to do a compulsory unit on…', 'The course included a section on…'],
            ['a lecturer… I was fascinated', 'an interesting lecture'],
            ['I immediately changed courses', 'to quickly change his degree'],
            ['I found a funny-looking piece of rock… made me realise', 'the discovery of a…'],
            ['a tooth from a giant kangaroo', 'a tooth from an ancient animal'],
          ],
        },
        { type: 'transcript', track: 27, md: PAUL_1 },
      ],
    },
    {
      id: 'l7-2',
      title: 'Understanding how ideas are connected',
      minutes: 12,
      blocks: [
        { type: 'text', md: 'Sections 3 and 4 use more complex topics and language. Listen for **what kind of information** is being given: methods, effects, reasons, conclusions or findings.' },
        { type: 'audio', track: 28, title: 'Four extracts from Sections 3 and 4' },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-2.1',
            title: '2.1 What type of information do you hear?',
            track: 28,
            optionBox: { items: infoTypes },
            questions: [
              { kind: 'match', id: '1', prompt: 'Extract 1', options: ['A', 'B', 'C', 'D', 'E'], answer: 2, explain: 'Why they contacted Professor Higgins: a reason.' },
              { kind: 'match', id: '2', prompt: 'Extract 2', options: ['A', 'B', 'C', 'D', 'E'], answer: 0, explain: 'Cameras, tools, recording for seven days: the method.' },
              { kind: 'match', id: '3', prompt: 'Extract 3', options: ['A', 'B', 'C', 'D', 'E'], answer: 4, explain: '“We realised that the number of frogs… had increased”: a finding.' },
              { kind: 'match', id: '4', prompt: 'Extract 4', options: ['A', 'B', 'C', 'D', 'E'], answer: 3, explain: '“We can deduce from this…”: a conclusion.' },
            ],
          },
        },
        { type: 'audio', track: 29, title: 'Paul’s talk (part 2)' },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-2.2',
            title: '2.2 Short-answer questions',
            instructions: 'Write NO MORE THAN TWO WORDS for each answer.',
            track: 29,
            questions: [
              { kind: 'gap', id: '1', prompt: 'What information does Paul get from the machine he mentions? {{blank}}', accept: ['a date', 'date', 'the date'] },
              { kind: 'gap', id: '2', prompt: 'What did the government recently give Paul? {{blank}}', accept: ['a grant', 'grant', 'funds', 'funding'] },
              { kind: 'gap', id: '3', prompt: 'What modern-day problem does he say ancient animals can help with? {{blank}}', accept: ['climate change'] },
              { kind: 'gap', id: '4', prompt: 'What two causes of mega-fauna extinction does Paul hope to study? {{blank}}', accept: ['humans and nature', 'nature and humans', 'humans, nature', 'nature, humans', 'humans nature', 'nature humans'] },
            ],
          },
        },
        {
          type: 'transcript',
          track: 29,
          md: 'What I appreciate most about my work is the fact that I can turn the fossils I find into information we can actually use. So, how do we extract that information? Well, first we need to run the fossil through a special machine. That gives me a date for the fossil. From then on, I begin to work out what type of animal it was, what it ate and how it interacted with the landscape.\n\nEarlier this year, I was lucky enough to be awarded a grant from a government-funding body. Palaeontology isn’t only about the past. It can help with current issues too. For example, I plan to use these funds to excavate new areas and try to find out how ancient creatures evolved during their own period of climate change, just as animals today have to.\n\nIn another project, I’m going to study fossil collections that are housed in museums around Australia. I’m doing that to try to find out when Australia’s mega-fauna became extinct — that is, all the giant mammals, lizards and birds. That will help us to finally find out what caused these extinctions. Was it nature or was it humans?',
        },
      ],
    },
    {
      id: 'l7-3',
      title: 'Understanding an explanation',
      minutes: 10,
      blocks: [
        { type: 'text', md: 'Read the questions carefully before you listen and **predict** what you’ll hear. The question and options tell you the topic, the key ideas and what to listen for.' },
        { type: 'tip', kind: 'test', md: 'Don’t worry about **technical terms** in the questions. They are usually explained to you in the recording.' },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-3.1',
            title: '3.1 Predict from the questions',
            instructions: 'Q1: What did the researchers find in their experiments on mice? A lack of exercise made them appear older / B their cells remained the same as they aged / C their cells were unaffected by changes in diet.\nQ2: What new discovery have scientists made about pigeons? A they use the Earth’s magnetic field / B their beak plays a role when flying / C a part of their ear helps them find their way.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'Talk 1 is most likely about research done on {{blank}}.', accept: ['mice'] },
              { kind: 'multi', id: '2', prompt: 'Talk 1 will probably mention…', options: ['cells', 'diet', 'exercise', 'pigeons', 'navigation'], answer: [0, 1, 2] },
              { kind: 'gap', id: '3', prompt: 'In talk 2 we’ll hear what we already know about {{blank}}…', accept: ['pigeons'] },
              { kind: 'gap', id: '4', prompt: '…as well as some {{blank}} information.', accept: ['new'] },
              { kind: 'gap', id: '5', prompt: 'Listen for whether pigeons use the {{blank}}…', accept: ["Earth's magnetic field", 'magnetic field', 'earths magnetic field'] },
              { kind: 'multi', id: '6', prompt: '…or which parts of their body to stop them getting lost?', options: ['beak', 'ears', 'wings', 'eyes'], answer: [0, 1] },
            ],
          },
        },
        { type: 'audio', track: 30, title: 'Two research extracts' },
        {
          type: 'quiz',
          quiz: {
            id: 'l7-3.2',
            title: '3.2 Choose the correct answer',
            track: 30,
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'What did the researchers find in their experiments on mice?',
                options: ['A lack of exercise made them appear older.', 'Their cells remained the same as they aged.', 'Their cells were unaffected by changes in diet.'],
                answer: 0,
                explain: 'B ✗ cells changed in both groups. C ✗ there is no information about diet results.',
              },
              {
                kind: 'choice',
                id: '2',
                prompt: 'What new discovery have scientists made about pigeons?',
                options: ['They use the Earth’s magnetic field to navigate.', 'Their beak plays an important role when flying.', 'A part of their ear helps them find their way.'],
                answer: 2,
                explain: 'A ✗ known for decades, so not *new*. B ✗ this has been proven false.',
              },
            ],
          },
        },
        {
          type: 'transcript',
          track: 30,
          md: '**1** We’ve recently been doing some research involving mice. We were trying to find out what causes the cells in our body to age. Is it linked to diet or exercise? What we found was that if we allowed the mice no exercise, their cells deteriorated fairly rapidly, giving them a prematurely old body. The mice that did exercise showed less change in their cell structure and so seemed younger.\n\n**2** We’ve known for decades that pigeons can navigate using the Earth’s magnetic field as a sort of compass. What we don’t know is how this works. In our research, we discovered that the pigeon’s brain receives a signal from its middle ear that the brain then processes to determine both their direction and the strength of the magnetic field. Previously, it had been thought that it was the bird’s beak that held the answer. But this has since been proven false.',
        },
      ],
    },
  ],
}
