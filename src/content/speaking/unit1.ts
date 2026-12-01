import type { Question, Unit } from '../types'

const yesNo = ['Not really.', 'Yes, I do.', 'No, I didn’t.', 'No, I haven’t.', 'Yes, I have.', 'Yes, I would.', 'No, I wouldn’t.', 'Yes, I did.', 'No, I don’t.']

export const unit1: Unit = {
  id: 'speaking-1',
  number: 1,
  title: 'Part 1: Familiar topics',
  summary: 'Know what happens when you walk in, answer everyday questions naturally and fully, and use the right tense every time.',
  skills: ['Getting ready to speak', 'Talking about familiar topics', 'Using the right tense', 'Grammatical Range and Accuracy'],
  lessons: [
    {
      id: 's1-1',
      title: 'How the Speaking test works',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'The Speaking test is a face-to-face interview with an examiner. It lasts **11–14 minutes** and has three parts. The examiner follows a script, so every test has the same shape.',
        },
        {
          type: 'table',
          caption: 'The three parts',
          head: ['Part', 'Time', 'What happens'],
          rows: [
            ['1', '4–5 min', 'Questions about familiar topics: your home, hobbies, likes and dislikes, daily routine.'],
            ['2', '3–4 min', 'You get a task card with a topic. You have **1 minute** to make notes, then talk for **1–2 minutes**. There may be a follow-up question.'],
            ['3', '4–5 min', 'A discussion of more general, abstract questions linked to the Part 2 topic.'],
          ],
        },
        {
          type: 'table',
          caption: 'How you are marked: four criteria, equally weighted',
          head: ['Criterion', 'The examiner asks…'],
          rows: [
            ['Fluency & Coherence', 'Do you speak smoothly, without long pauses? Do you link your ideas clearly?'],
            ['Lexical Resource', 'Do you use a wide range of vocabulary? Can you explain an idea when you don’t know the word?'],
            ['Grammatical Range & Accuracy', 'Do you use a range of structures, or repeat basic ones? How many mistakes do you make?'],
            ['Pronunciation', 'Are you easy to understand? Do you use stress and intonation to add meaning?'],
          ],
        },
        { type: 'heading', text: '1 Getting ready to speak' },
        { type: 'video', video: 1, title: 'Video 1 · The examiner’s opening questions' },
        {
          type: 'quiz',
          quiz: {
            id: 's1-1.1',
            title: '1.1 Complete the examiner’s script',
            instructions: 'Watch the video and focus on what the examiner says.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'Can you tell me your {{blank}}, please?', accept: ['full name'] },
              { kind: 'gap', id: '2', prompt: 'Thank you. And what {{blank}}?', accept: ['shall I call you', 'should I call you'] },
              { kind: 'gap', id: '3', prompt: 'And can you tell me {{blank}}?', accept: ['where you’re from', "where you're from", 'where you are from'] },
              { kind: 'gap', id: '4', prompt: 'Can I see your {{blank}}, please?', accept: ['identification', 'ID'] },
              { kind: 'gap', id: '5', prompt: 'Now, in this first part, I’d like to ask you {{blank}}.', accept: ['some questions about yourself'] },
              { kind: 'gap', id: '6', prompt: 'Let’s talk about {{blank}}.', accept: ['where you live'] },
              {
                kind: 'choice',
                id: '1.2',
                prompt: '**1.2** What do you need to bring to the Speaking test?',
                options: ['Your notes and a pen', 'Some form of identification, e.g. your passport', 'A bottle of water and your phone'],
                answer: 1,
              },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 's1-1.3',
            title: '1.3 Watch Sanem, the candidate',
            questions: [
              {
                kind: 'multi',
                id: '1',
                prompt: 'Which adjectives describe Sanem?',
                options: ['shy', 'anxious', 'friendly', 'tense', 'calm', 'abrupt', 'confident'],
                answer: [2, 4, 6],
              },
              {
                kind: 'multi',
                id: '2',
                prompt: 'Which **two** descriptions apply to Sanem?',
                options: [
                  'She often looks down and avoids looking at the examiner.',
                  'She makes good eye contact with the examiner.',
                  'Her body language shows she is listening carefully.',
                  'Her body language shows how nervous she is.',
                  'The way she is sitting makes her seem a little rude.',
                ],
                answer: [1, 2],
              },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'Make good **eye contact** with the examiner from the moment you enter the room, and answer in a polite and friendly way. Your body language is part of communicating.' },
        {
          type: 'quiz',
          quiz: {
            id: 's1-1.4',
            title: '1.4 Appropriate in the Speaking test?',
            questions: (
              [
                ['A', 'chewing gum because it helps you to stay calm', 1, 'It looks impolite and the examiner may not hear you clearly.'],
                ['B', 'drinking from a bottle of water', 1, 'You shouldn’t take food or drink into the exam room.'],
                ['C', 'checking your mobile phone', 1, 'Phones aren’t allowed in the exam room.'],
                ['D', 'using your mobile phone to time your interview', 1, 'Phones aren’t allowed in the exam room.'],
                ['E', 'wearing jeans and a T-shirt', 0, 'Fine: you don’t need to dress formally.'],
                ['F', 'asking the examiner your score at the end of the test', 1, 'The examiner can’t tell you your score.'],
                ['G', 'shrugging your shoulders to show you don’t know or understand', 1, 'It can seem rude and shows a lack of language. Always use words, even “I’m sorry, I’m not sure what you mean.”'],
                ['H', 'asking to leave the room for a moment during the test', 1, 'You can’t leave the room during the test.'],
              ] as const
            ).map(([id, p, a, explain]): Question => ({ kind: 'choice', id, prompt: `**${id}** ${p}`, options: ['✓ Appropriate', '✗ Not appropriate'], answer: a, explain })),
          },
        },
        { type: 'tip', kind: 'test', md: 'Arrive **early** so you have time to relax. If you can, visit the test centre before the day so you know where to go.' },
        { type: 'reflect', prompt: '**1.5** If you can, video yourself being interviewed. What do you notice about your own body language? What could you improve?' },
      ],
    },
    {
      id: 's1-2',
      title: 'Talking about familiar topics',
      minutes: 15,
      blocks: [
        { type: 'text', md: 'Part 1 lasts about **five minutes**. The examiner asks about two or three familiar topics, such as your family, your home or your likes and dislikes.' },
        {
          type: 'text',
          md: '**Let’s talk about where you live.**\n\n• What do you like most about your home town/city? *[Why?]*\n\n• Is your home town/city a popular place for tourists to visit? *[Why/Why not?]*\n\n• Do you think your home town/city has changed much in recent years? *[Why/Why not?]*',
        },
        {
          type: 'quiz',
          quiz: {
            id: 's1-2.2',
            title: '2.2–2.3 Answering fully',
            questions: [
              {
                kind: 'choice',
                id: '2.2',
                prompt: 'Each question has a follow-up in brackets. Why does the examiner sometimes use them?',
                options: ['To make the test harder for strong candidates', 'Because the candidate gave only a short answer and didn’t answer fully', 'To check that the candidate is telling the truth'],
                answer: 1,
              },
              {
                kind: 'choice',
                id: '2.3',
                prompt: 'Watch **Emanuele** (Video 2) answer the questions above. Which statement applies to his answers?',
                options: ['His answers are a little too short; the examiner needs to ask follow-up questions.', 'He is clearly giving a prepared speech.', 'He answers naturally and fully.'],
                answer: 2,
                explain: 'He includes reasons for his opinions, so the examiner doesn’t need the follow-ups.',
              },
            ],
          },
        },
        { type: 'video', video: 2, title: 'Video 2 · Emanuele answers Part 1 questions' },
        { type: 'tip', kind: 'test', md: 'Part 1 should feel like a **natural conversation**. If you try to give a prepared speech, the examiner will interrupt and ask you a different question.' },
        {
          type: 'speak',
          task: {
            id: 's1-home',
            title: '2.4 Your turn: talking about your home',
            part: 1,
            prompt:
              '**Let’s talk about your home town.**\n\n1. What food is typical of your home country? *[Why do you think that is?]*\n2. Are there any special festivals or celebrations in your town/city? *[Can you tell me about that?]*\n3. What advice would you give to a visitor to your town/city? *[Why?]*\n\nAnswer each question in 20–30 seconds. Don’t use notes or a prepared answer.',
            talkSeconds: 90,
            model:
              '*(Sample answers written for this course.)*\n\n**1** I’d say rice dishes are the most typical, especially biryani. I think that’s because rice grows really well in our climate, so it’s been part of every meal for centuries. Every family has its own recipe, actually.\n\n**2** Yes, there are quite a few. The biggest is the festival of lights in autumn. The whole town is decorated with lamps, families visit each other and there are fireworks every night for about a week. It’s my favourite time of year.\n\n**3** I’d tell them to avoid the summer months, because it gets extremely hot and humid. Also, I’d recommend trying the street food in the old market. It’s much cheaper than the restaurants and, to be honest, it tastes better too.',
          },
        },
        { type: 'reflect', prompt: '**2.5** Listen back. Did you answer each question fully? Would the examiner have needed the questions in brackets?' },
      ],
    },
    {
      id: 's1-3',
      title: 'Using the right tense',
      minutes: 25,
      blocks: [
        {
          type: 'text',
          md: 'To score well for **Grammatical Range and Accuracy** you need a range of tenses and structures, used accurately. Part 1 questions use different tenses, so **listen carefully** and answer in the tense of the question.',
        },
        { type: 'video', video: 3, title: 'Video 3 · Saida answers questions about writing and music' },
        {
          type: 'quiz',
          quiz: {
            id: 's1-3.1',
            title: '3.1–3.2 The examiner’s questions',
            instructions: 'Complete each question as you watch, then decide which tense the answer needs.',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'What different types _____?',
                options: ['of writing do you do, for example letters, emails, reports or essays', 'of books have you read recently', 'of music did you listen to as a child'],
                answer: 0,
              },
              { kind: 'choice', id: '2', prompt: 'Do you prefer _____?', options: ['reading or writing', 'writing with a pen or using a computer', 'emails or phone calls'], answer: 1 },
              { kind: 'choice', id: '3', prompt: 'Do you write _____?', options: ['every day', 'more now or less than you did a few years ago', 'in English or in your own language'], answer: 1 },
              { kind: 'choice', id: '4', prompt: 'Do you like to _____?', options: ['write stories or poems', 'read the newspaper', 'send letters'], answer: 0 },
              {
                kind: 'choice',
                id: '3.2',
                prompt: 'Question 3 asks about **now** and **a few years ago**. Which tenses does a good answer need?',
                options: ['Only the simple present', 'The simple present and the simple past (or present continuous)', 'The future'],
                answer: 1,
                explain: 'Saida only uses the simple present, and keeps repeating “I prefer to…”, so she doesn’t show a range.',
              },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'For **yes/no questions**, answer the question and then give reasons. Never answer with just “Yes” or “No”.' },
        {
          type: 'quiz',
          quiz: {
            id: 's1-3.3',
            title: '3.3 Three of Saida’s answers contain a grammatical error',
            questions: (
              [
                ['1', 'I prefer to email.', 0, ''],
                ['2', 'If you send a letter by yourself, it means you are very appreciate this person.', 1, 'Should be “you really appreciate this person” or “you are very appreciative of this person”.'],
                ['3', 'It depends on the situation. For example, for my studies, I prefer to type on a computer, but for my essays, I prefer to write by hand.', 0, ''],
                ['4', 'I think less, because technology nowadays are really go fast.', 1, 'Should be “technology nowadays is really developing quickly”.'],
                ['5', 'Not actually.', 1, 'Should be “Not really.”'],
                ['6', 'I listen to music because it gives me energy.', 0, ''],
              ] as const
            ).map(([id, p, a, explain]): Question => ({ kind: 'choice', id, prompt: `“${p}”`, options: ['Correct', 'Has a mistake'], answer: a, explain: explain || undefined })),
          },
        },
        { type: 'tip', kind: 'study', md: 'Spoken language has less thinking time, so you make more mistakes. **Record yourself**, then write out what you said to see which mistakes you make.' },
        {
          type: 'reflect',
          prompt: '**3.4** Say one sentence about your **past**, **present** and **future** experience of each topic: computers · reading · food · hobbies · studying · music.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 's1-3.6',
            title: '3.6 Which short answers fit each question?',
            instructions: 'A short answer is a good start. Then give more detail and explain your answer.',
            questions: (
              [
                ['1', 'Do you like to read the newspaper?', [0, 1, 8]],
                ['2', 'Did you enjoy studying when you first started school?', [0, 2, 7]],
                ['3', 'Would you like to do any further study?', [0, 5, 6]],
                ['4', 'Do you often go out at the weekends?', [0, 1, 8]],
                ['5', 'Have you always liked the same kind of music?', [0, 3, 4]],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'multi', id, prompt: p, options: yesNo, answer: [...a] })),
          },
        },
        { type: 'video', video: 4, title: 'Video 4 · Emanuele gives full answers about music' },
        {
          type: 'quiz',
          quiz: {
            id: 's1-3.7',
            title: '3.7 Correct Emanuele’s mistakes',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'How often do you listen to music? *“Almost every day. I used to listen for one hour at least.”*',
                options: ['I usually listen to music for at least one hour.', 'I am used to listen for one hour at least.', 'It’s correct.'],
                answer: 0,
                explain: '“Used to” is for past habits, and the word order needs fixing.',
              },
              { kind: 'choice', id: '2', prompt: 'Why? *“It relax me.”*', options: ['It relaxing me.', 'It relaxes me.', 'It’s correct.'], answer: 1 },
              {
                kind: 'choice',
                id: '3',
                prompt: 'Do you prefer to buy CDs or download music? *“…you can find any song that existed in the world.”*',
                options: ['…any song that exists in the world.', '…any song that has existing in the world.', 'It’s correct.'],
                answer: 0,
              },
              {
                kind: 'choice',
                id: '4',
                prompt: 'Is there an instrument you’d like to learn? *“I studied two years drums.”*',
                options: ['I studied two years the drums.', 'I studied the drums for two years.', 'It’s correct.'],
                answer: 1,
                explain: 'The rest of his answer uses a good range of tenses accurately: When I was a child I used to play… I would like to play…',
              },
            ],
          },
        },
        {
          type: 'speak',
          task: {
            id: 's1-tenses',
            title: '3.8 Your turn: Part 1 with a range of tenses',
            part: 1,
            prompt:
              '1. Do you like to read the newspaper? *[Why/Why not?]*\n2. Did you enjoy studying when you first started school? *[Why/Why not?]*\n3. Would you like to do any further study? *[Why/Why not?]*\n4. Have you always liked the same kind of music? *[Why/Why not?]*\n5. Is there a musical instrument that you would like to learn to play?\n\nStart with a short answer, then give specific details. Watch your tenses.',
            talkSeconds: 150,
            model:
              '*(Sample answers written for this course.)*\n\n**1** Not really. I used to read a paper every morning, but these days I get the news on my phone because it’s quicker and it’s updated all day.\n\n**2** Yes, I did. I had a wonderful first teacher who made everything into a game, so I couldn’t wait to go to school every morning.\n\n**3** Yes, I would. I’m hoping to do a master’s degree in engineering next year, which is one of the reasons I’m taking IELTS.\n\n**4** No, I haven’t. When I was a teenager I only listened to rock, but now I prefer something more relaxing, like jazz.\n\n**5** I’d love to learn the guitar. I tried it once at school but gave up after a few weeks, so I think it will be a challenge, but I’d really like to be able to play for my friends.',
          },
        },
      ],
    },
  ],
}
