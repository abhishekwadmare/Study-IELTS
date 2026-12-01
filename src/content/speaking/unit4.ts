import type { Question, Unit } from '../types'

const PROBLEMS = ['A doesn’t understand the question', 'B hasn’t heard the question properly', 'C has made a mistake', 'D isn’t sure how to answer']
const RESPONSES = ['A stays silent', 'B attempts an answer but is hesitant', 'C asks a question to check', 'D corrects him/herself']

const pairs: [string, string, 0 | 1][] = [
  ['it', 'eat', 0],
  ['look', 'luck', 0],
  ['full', 'fool', 1],
  ['bad', 'bed', 0],
  ['workmen', 'workman', 1],
  ['fur', 'far', 1],
  ['board', 'bird', 1],
  ['spot', 'sport', 1],
  ['ankle', 'uncle', 1],
  ['stairs', 'stars', 1],
  ['heart', 'hot', 0],
  ['knee', 'near', 1],
  ['chest', 'chased', 1],
  ['crawl', 'cruel', 1],
  ['con', 'coin', 1],
  ['could', 'code', 0],
  ['fur', 'fair', 1],
  ['back', 'bike', 1],
  ['can’t', 'count', 0],
  ['day', 'they', 0],
  ['breathe', 'breeze', 1],
  ['depend', 'defend', 1],
  ['bland', 'brand', 0],
  ['sort', 'thought', 0],
  ['close (adj)', 'close (v)', 1],
  ['save', 'shave', 1],
  ['hair', 'air', 1],
  ['bet', 'vet', 1],
]

const endings: [string, 0 | 1 | 2][] = [
  ['based', 0],
  ['played', 1],
  ['laughed', 0],
  ['changed', 1],
  ['waited', 2],
  ['arrived', 1],
  ['acted', 2],
  ['chased', 0],
  ['increased', 0],
  ['learned', 1],
  ['hoped', 0],
  ['wanted', 2],
  ['poured', 1],
  ['decided', 2],
  ['washed', 0],
]

const stress: [string, string[], number][] = [
  ['contact', ['CON·tact', 'con·TACT'], 0],
  ['respect', ['RE·spect', 're·SPECT'], 1],
  ['equal', ['E·qual', 'e·QUAL'], 0],
  ['practice', ['PRAC·tice', 'prac·TICE'], 0],
  ['depend', ['DE·pend', 'de·PEND'], 1],
  ['develop', ['DE·vel·op', 'de·VEL·op', 'de·vel·OP'], 1],
  ['environment', ['EN·vi·ron·ment', 'en·VI·ron·ment', 'en·vi·RON·ment'], 1],
  ['technique', ['TECH·nique', 'tech·NIQUE'], 1],
  ['expert', ['EX·pert', 'ex·PERT'], 0],
  ['difficult', ['DIF·fi·cult', 'dif·FI·cult', 'dif·fi·CULT'], 0],
  ['expensive', ['EX·pen·sive', 'ex·PEN·sive', 'ex·pen·SIVE'], 1],
]

const INTERVIEW =
  'Over the years // I’ve interviewed hundreds of candidates // for jobs at many different levels. // The point of every job interview is to make sure a candidate has the skills necessary to do the work. Hiring the wrong person can be an expensive mistake. But, apart from references, how can you determine if the candidate actually knows what he says he knows? A very effective way to sort out the good candidates from the bad is by asking ‘How did you do that?’ and ‘Why did you do that?’ at appropriate stages in the interview.'

export const unit4: Unit = {
  id: 'speaking-4',
  number: 4,
  title: 'Checking, correcting and assessing',
  summary: 'Handle problems calmly, sharpen your sounds, stress and chunking, judge your own level and take a full mock test.',
  skills: ['Dealing with problems', 'Pronunciation and intonation', 'Chunking', 'Assessing your level'],
  lessons: [
    {
      id: 's4-1',
      title: 'Dealing with problems',
      minutes: 15,
      blocks: [
        { type: 'video', video: 14, title: 'Video 14 · Five extracts from different interviews' },
        {
          type: 'quiz',
          quiz: {
            id: 's4-1.1',
            title: '1.1 What problem is each candidate having?',
            optionBox: { items: PROBLEMS },
            questions: (
              [
                ['1', 'Emanuele', [3]],
                ['2', 'Saida', [0, 3]],
                ['3', 'Melanie', [2]],
                ['4', 'Saida', [2]],
                ['5', 'Melanie', [2]],
              ] as const
            ).map(([id, who, a]): Question => ({ kind: 'multi', id, prompt: `Extract ${id}: **${who}**`, options: ['A', 'B', 'C', 'D'], answer: [...a] })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's4-1.2',
            title: '1.2 How does each candidate respond?',
            optionBox: { items: RESPONSES },
            questions: (
              [
                ['1', 'Emanuele', 1],
                ['2', 'Saida', 0],
                ['3', 'Melanie', 2],
                ['4', 'Saida', 2],
                ['5', 'Melanie', 2],
              ] as const
            ).map(([id, who, a]): Question => ({ kind: 'match', id, prompt: `Extract ${id}: **${who}**`, options: ['A', 'B', 'C', 'D'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's4-1.3',
            title: '1.3–1.4 Keeping the conversation going',
            questions: [
              {
                kind: 'choice',
                id: '1.3',
                prompt: 'Which response could give you a **lower** mark?',
                options: RESPONSES,
                answer: 0,
                explain: 'Silence shows a lack of language. Keep talking, and ask a question if you’re not sure what to say.',
              },
              { kind: 'choice', id: '1.4a', prompt: 'In extract 1, how does the examiner help Emanuele?', options: ['gives an example', 'rephrases the question', 'moves on'], answer: 0 },
              { kind: 'choice', id: '1.4b', prompt: 'In extract 2, how does the examiner help Saida?', options: ['gives an example', 'rephrases the question', 'moves on'], answer: 1 },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's4-1.5',
            title: '1.5 Useful phrases: which problem does each deal with?',
            optionBox: { items: PROBLEMS },
            questions: (
              [
                ['1', 'Sorry, I meant to say…', [2]],
                ['2', 'I’m sorry, could you repeat the question?', [0, 1]],
                ['3', 'I honestly have no idea.', [3]],
                ['4', 'I’m not really sure what you mean.', [0, 1]],
                ['5', 'I’ve never really thought about that before.', [3]],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'multi', id, prompt: `“${p}”`, options: ['A', 'B', 'C', 'D'], answer: [...a] })),
          },
        },
        { type: 'tip', kind: 'test', md: 'Listen carefully to every question. Don’t be too shy to **ask for help**: it’s much better than staying silent.' },
      ],
    },
    {
      id: 's4-2',
      title: 'Pronunciation, intonation and chunking',
      minutes: 35,
      blocks: [
        {
          type: 'keypoints',
          title: 'Pronunciation is marked on',
          items: ['pronouncing **individual sounds** clearly', 'using **stress and intonation** to communicate your ideas', '**chunking**: running words together naturally, not robotically'],
        },
        { type: 'text', md: 'Hearing the difference between sounds you find difficult is the first step to saying them correctly.' },
        {
          type: 'quiz',
          quiz: {
            id: 's4-2.1',
            title: '2.1 Which word do you hear?',
            track: 34,
            questions: pairs.map(([a, b, ans], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `${i + 1}`, options: [a, b], answer: ans })),
          },
        },
        { type: 'audio', track: 35, title: 'Track 35 · Practise saying all the words' },
        {
          type: 'speak',
          task: {
            id: 's4-pairs',
            title: '2.2 Record yourself saying the word pairs',
            part: 1,
            label: 'Pronunciation drill',
            prompt: `Say each pair clearly, then listen back. Which pairs sound the same when you say them? Those are your sounds to practise.\n\n${pairs.map(([a, b]) => `${a} / ${b}`).join(' · ')}`,
            talkSeconds: 60,
          },
        },
        { type: 'tip', kind: 'study', md: 'Read a short passage aloud and ask a friend to write down what you say. Any words they can’t understand show you which sounds to work on.' },
        {
          type: 'quiz',
          quiz: {
            id: 's4-2.4',
            title: '2.4 How is the -ed ending pronounced?',
            track: 36,
            questions: endings.map(([w, a], i): Question => ({ kind: 'choice', id: String(i + 1), prompt: `**${w}**`, options: ['/t/', '/d/', '/ɪd/'], answer: a })),
          },
        },
        { type: 'video', video: 15, title: 'Video 15 · Extracts from Saida’s and Melanie’s talks' },
        {
          type: 'quiz',
          quiz: {
            id: 's4-2.7',
            title: '2.7 What problems with individual sounds do you hear?',
            questions: [
              { kind: 'choice', id: 'saida', prompt: '**Saida**', options: ['She pronounces th /ð/ as /z/.', 'She pronounces /r/ as /l/.', 'She drops word endings.'], answer: 0 },
              { kind: 'choice', id: 'melanie', prompt: '**Melanie**', options: ['She pronounces th /ð/ as /d/, and says *uncle* like *ankle*.', 'She pronounces /v/ as /w/.', 'She adds extra vowels.'], answer: 0 },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's4-2.8',
            title: '2.8 Word stress: which syllable is stressed?',
            track: 37,
            questions: stress.map(([w, o, a]): Question => ({ kind: 'choice', id: w, prompt: `**${w}**`, options: o, answer: a })),
          },
        },
        { type: 'text', md: 'Stress also **adds meaning**: we stress the words we want the listener to notice. **Intonation** stops you sounding monotonous, and **chunking** makes you sound natural.' },
        { type: 'audio', track: 38, title: 'Track 38 · Part of a talk about job interviews' },
        {
          type: 'reflect',
          prompt: `**2.10–2.11** Listen and follow the script. Which words does the speaker stress? Where else does the speaker pause (//)?\n\n*${INTERVIEW}*`,
          model:
            '**Stressed:** hundreds · many · job · skills · work · wrong person · expensive · references · actually · says · effective · good · bad · that · Why\n\n**Chunks:** The point of every job interview // is to make sure a candidate has the skills necessary to do the work. // Hiring the wrong person // can be an expensive mistake. But, // apart from references, // how can you determine if the candidate actually knows // what he says he knows? A very effective way to sort out the good candidates from the bad // is by asking // ‘How did you do that?’ // and // ‘Why did you do that?’ // at appropriate stages in the interview.',
        },
        {
          type: 'reflect',
          prompt:
            '**2.12** Say this extract from Sanem’s test aloud. Which words would you stress, and how would you chunk it?\n\n**Examiner:** Let’s talk about music. How often do you listen to music?\n\n**Sanem:** *Every day. I love music, yeah I’m a fan of music every type of music especially rock music and classical music and I like to search from the internet, new groups, new bands, new type of genres. Yeah, every day.*',
          model:
            'Every day. / I **love** music / yeah / I’m a fan of music / **every** type of music / **especially** **rock** music and **classical** music / and I like to search from the **Internet**, new **groups**, / new **bands**, / new type of genres. / Yeah, **every** day.',
        },
        { type: 'video', video: 16, title: 'Video 16 · Sanem’s answer' },
        { type: 'reflect', prompt: '**2.13** Does Sanem use stress and chunking well? Does her intonation sound lively or monotonous?' },
        {
          type: 'tip',
          kind: 'study',
          md: 'Copy the rhythm of native speakers: play a Listening track quietly and read the transcript aloud **with** the speaker, keeping their timing and intonation.',
        },
      ],
    },
    {
      id: 's4-3',
      title: 'Assessing yourself: a full mock test',
      minutes: 40,
      blocks: [
        { type: 'tip', kind: 'study', md: 'Record yourself being interviewed, on video if possible, and assess your own performance. Decide which areas to work on.' },
        { type: 'video', video: 17, title: 'Video 17 · Saida’s complete Speaking test' },
        {
          type: 'table',
          caption: 'How an examiner marked Saida (overall Band 5.5)',
          head: ['Criterion', 'Examiner’s comments', 'Band'],
          rows: [
            ['Fluency & Coherence', 'Slow speech and frequent hesitation. A range of spoken discourse markers (well, so, it depends, actually, I think so, first of all).', '5'],
            [
              'Lexical Resource',
              'Some good vocabulary (*architectural design, last two decades, look after their children*), but limited flexibility: lack of range, repetition (*cooperative and tolerant*) and some inappropriate choices (*it’s very actual, she always says me*).',
              '5.5',
            ],
            [
              'Grammatical Range & Accuracy',
              'Quite accurate on basic forms but little range. Some good complex forms, mostly infinitive structures. Errors (*technology nowdays are really go fast, she become healthy, now I proud, they are more closer*) don’t generally stop communication.',
              '5.5',
            ],
            [
              'Pronunciation',
              'Slow speech sometimes interferes with chunking and rhythm, and she has a problem with *th*. When more confident she shows good rhythm, chunking, intonation and stress.',
              '6',
            ],
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 's4-3.2',
            title: '3.2 What should Saida work on?',
            questions: [
              { kind: 'choice', id: 'fc', prompt: 'To improve **Fluency & Coherence**, she should…', options: ['speak faster and hesitate less', 'use fewer discourse markers', 'give shorter answers'], answer: 0 },
              { kind: 'choice', id: 'lr', prompt: 'To improve **Lexical Resource**, she should…', options: ['repeat key phrases for clarity', 'use a wider range of words and avoid repetition', 'use only simple words to avoid mistakes'], answer: 1 },
              { kind: 'choice', id: 'gra', prompt: 'To improve **Grammatical Range & Accuracy**, she should…', options: ['use more varied complex structures, not just infinitives', 'only use the present simple', 'avoid long sentences'], answer: 0 },
              { kind: 'choice', id: 'p', prompt: 'To improve **Pronunciation**, she should…', options: ['practise the th sound and speak with more confidence', 'speak more quietly', 'stress every word'], answer: 0 },
            ],
          },
        },
        {
          type: 'text',
          md: '## Your mock Speaking test\n\nDo all three parts in one go, as in the real exam (about 12 minutes). Then compare yourself with Saida: which areas do **you** need to improve?',
        },
        {
          type: 'speak',
          task: {
            id: 's4-mock-1',
            title: 'Mock test · Part 1',
            part: 1,
            prompt:
              '**Let’s talk about your free time.**\n1. What do you usually do at the weekend?\n2. Did you have the same hobbies when you were a child? *[Why/Why not?]*\n\n**Let’s talk about shopping.**\n3. Do you prefer shopping online or in shops? *[Why?]*\n4. Is there anything you would like to buy in the future?',
            talkSeconds: 180,
          },
        },
        {
          type: 'speak',
          task: {
            id: 's4-mock-2',
            title: 'Mock test · Part 2',
            part: 2,
            prompt:
              '**Describe a place you have visited that you would like to go back to.**\n\nYou should say:\n- where the place is\n- when you went there and who with\n- what you did there\n\nand explain why you would like to go back.',
            prepSeconds: 60,
            talkSeconds: 120,
          },
        },
        {
          type: 'speak',
          task: {
            id: 's4-mock-3',
            title: 'Mock test · Part 3',
            part: 3,
            prompt:
              '**Let’s talk about tourism.**\n1. Why do you think people enjoy travelling to new places?\n2. What problems can tourism cause for local people?\n3. Some people say it’s better to travel in your own country than abroad. Would you agree with that?\n4. How do you think the way people go on holiday will change in the future?',
            talkSeconds: 240,
          },
        },
        { type: 'tip', kind: 'note', md: '🎉 **That’s the whole Speaking course!** Repeat the mock test every week or two: each attempt is saved, so you can watch your self-assessed band rise.' },
      ],
    },
  ],
}
