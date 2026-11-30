import type { Unit } from '../types'

const yn3 = ['One speaker', 'Two speakers', 'Three speakers']

export const unit1: Unit = {
  id: 'listening-1',
  number: 1,
  title: 'Getting ready to listen',
  summary: 'Learn how the Listening test works, predict the context, spell names correctly and catch every number.',
  skills: ['Understanding the context', 'Correct spelling', 'Listening for details', 'Numbers'],
  lessons: [
    {
      id: 'l1-0',
      title: 'How the Listening test works',
      minutes: 8,
      blocks: [
        {
          type: 'text',
          md: 'The Listening paper is **the same for Academic and General Training**. It takes about **30 minutes**, plus **10 extra minutes** to copy your answers onto the answer sheet.',
        },
        { type: 'audio', track: 1, title: 'Introduction to the Listening skills section' },
        {
          type: 'table',
          caption: 'Four sections, each a little harder than the one before',
          head: ['Section', 'What you hear', 'Example'],
          rows: [
            ['1', 'A conversation between two people (everyday situation)', 'Finding out travel information'],
            ['2', 'A monologue on a general topic', 'A radio broadcast'],
            ['3', 'A conversation between 2–3 people (academic)', 'Students discussing an assignment'],
            ['4', 'A monologue (academic)', 'A university lecture'],
          ],
        },
        {
          type: 'keypoints',
          title: 'Remember',
          items: [
            'You hear each recording **only once**.',
            'There are **40 questions**, 10 per section.',
            'Questions usually **paraphrase** the recording: they use different words with the same meaning.',
            'Speakers come from many English-speaking countries: British, American, Australian, Canadian, New Zealand…',
          ],
        },
        {
          type: 'table',
          caption: 'Question types',
          head: ['You write words or numbers', 'You choose a letter'],
          rows: [
            ['Form / note / table / flow-chart / summary completion', 'Labelling a diagram, plan or map'],
            ['Short-answer questions', 'Matching'],
            ['Sentence completion', 'Multiple choice'],
          ],
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Before the test, listen to lots of different English accents. Whenever you make a mistake in this course, **play the recording again** and read the transcript to find out why.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-0.check',
            title: 'Quick check',
            questions: [
              { kind: 'choice', id: 'a', prompt: 'How many times will you hear each recording?', options: ['Once', 'Twice', 'As many times as you like'], answer: 0 },
              { kind: 'choice', id: 'b', prompt: 'Which section is a lecture-style monologue in an academic context?', options: ['Section 1', 'Section 2', 'Section 3', 'Section 4'], answer: 3 },
              { kind: 'choice', id: 'c', prompt: 'How many questions are there in the whole Listening paper?', options: ['30', '40', '50'], answer: 1 },
              {
                kind: 'choice',
                id: 'd',
                prompt: 'Why do the questions often use different words from the recording?',
                options: ['To test whether you really understand (paraphrase)', 'Because the questions are written in British English', 'To make the spelling harder'],
                answer: 0,
              },
            ],
          },
        },
      ],
    },
    {
      id: 'l1-1',
      title: 'Understanding the context',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'At the start of each section, a short introduction tells you **who** is speaking, **what** they are talking about and **why**. This is the **context**. It is *not* printed on the question paper, so listen carefully.\n\nAfter the introduction you get a little time to read the questions. Use it to **predict** what you will hear.',
        },
        { type: 'tip', kind: 'test', md: 'Before each section you get **30–45 seconds** to look at the questions. Study them and try to predict what you might hear.' },
        {
          type: 'table',
          caption: 'Questions from four Listening sections',
          head: ['Section', 'Listening test questions'],
          rows: [
            ['1', '• Total number of guests: ……  \n• Susie will organise invitations and ……'],
            ['2', 'What type of gift does the speaker recommend for a child’s birthday?'],
            ['3', 'The students chose this topic because…  A they have a lot of information about it. B they would like to learn more about it. C they think they will get a higher mark.'],
            ['4', 'Aim: to assess the impact of loss of habitat on native animals. Methods: calculate current numbers of native species; study their movements by attaching ……'],
          ],
        },
        { type: 'audio', track: 2, title: 'Four section introductions' },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-1.1',
            title: '1.1 Predict the context',
            instructions: 'Read the questions above, then listen. Choose the context (A–F) for each section. Two contexts are not needed.',
            track: 2,
            optionBox: {
              title: 'Contexts',
              items: ['A shopping for food', 'B discussing an assignment', 'C organising a party', 'D describing a research project', 'E buying presents', 'F explaining how something works'],
            },
            questions: [1, 2, 3, 4].map((n, i) => ({
              kind: 'match' as const,
              id: `s${n}`,
              prompt: `Section ${n}`,
              options: ['A', 'B', 'C', 'D', 'E', 'F'],
              answer: [2, 4, 1, 3][i],
            })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-1.2',
            title: '1.2 How many speakers?',
            instructions: 'Listen again. How many speakers will you hear in each section?',
            track: 2,
            questions: [
              { kind: 'choice', id: 's1', prompt: 'Section 1', options: yn3, answer: 1, explain: 'A man and his daughter.' },
              { kind: 'choice', id: 's2', prompt: 'Section 2', options: yn3, answer: 0, explain: 'A woman speaking on the radio.' },
              { kind: 'choice', id: 's3', prompt: 'Section 3', options: yn3, answer: 2, explain: 'Two students and their lecturer.' },
              { kind: 'choice', id: 's4', prompt: 'Section 4', options: yn3, answer: 0, explain: 'One student giving a presentation.' },
            ],
          },
        },
        {
          type: 'transcript',
          track: 2,
          md: '1. You will hear a telephone conversation between a man and his daughter Susie about a birthday party they need to organise.\n\n2. You will hear a woman speaking on the radio about buying presents for people of different ages.\n\n3. You will hear two biology students explaining their research ideas to their university lecturer.\n\n4. You will hear an ecology student giving a presentation about a recent field trip to Canada.',
        },
      ],
    },
    {
      id: 'l1-2',
      title: 'Using the correct spelling',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'In Section 1 you often need to write a **name** of a person or place. Names are usually spelt out, but **only once**, so you must know the English alphabet really well.\n\nSpellings happen inside a normal conversation, so you need to hear the difference between *letters* and *words*.',
        },
        { type: 'tip', kind: 'test', md: 'Always check your spelling. **A spelling mistake makes the answer wrong** in the IELTS Listening paper.' },
        { type: 'audio', track: 3 },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-2.1',
            title: '2.1 Write the letters you hear',
            track: 3,
            questions: [
              { kind: 'gap', id: '1', prompt: '1 {{blank}}', accept: ['F'] },
              { kind: 'gap', id: '2', prompt: '2 {{blank}}', accept: ['LL', 'double L', 'L L'] },
              { kind: 'gap', id: '3', prompt: '3 {{blank}}', accept: ['M'] },
              { kind: 'gap', id: '4', prompt: '4 {{blank}}', accept: ['T C', 'TC', 'T or C', 'T and C'] },
              { kind: 'gap', id: '5', prompt: '5 {{blank}}', accept: ['CH SH', 'CH and SH', 'CH or SH', 'CHSH'] },
            ],
          },
        },
        { type: 'tip', kind: 'test', md: 'People help each other spell in many ways: *“double E”*, *“N for November”*, *“like the flower”*. Things that are not names, such as a **car registration**, may mix letters and numbers.' },
        { type: 'audio', track: 4, title: 'Five short conversations' },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-2.2',
            title: '2.2 Complete the notes',
            instructions: 'Write NO MORE THAN ONE WORD AND/OR A NUMBER for each answer.',
            track: 4,
            questions: [
              { kind: 'gap', id: '1', prompt: 'Name: Mr Andrew {{blank}}', accept: ['Browne'] },
              { kind: 'gap', id: '2', prompt: 'Address: 63 {{blank}} Road, Birmingham', accept: ['Beeton'] },
              { kind: 'gap', id: '3', prompt: 'Website address: www.{{blank}}.com', accept: ['kickers'] },
              { kind: 'gap', id: '4', prompt: 'Meet at the {{blank}} Hotel', accept: ['Rose'] },
              { kind: 'gap', id: '5', prompt: 'Registration number: {{blank}}', accept: ['HLP 528', 'HLP528'] },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-2.3',
            title: '2.3 How did they help with the spelling?',
            instructions: 'Listen again and complete the extracts.',
            track: 4,
            questions: [
              { kind: 'gap', id: 'a', prompt: 'Is that spelt {{blank}} colour?', accept: ['the same as the'] },
              { kind: 'gap', id: 'b', prompt: 'Yes, but {{blank}} at the end.', accept: ['with an E', 'with an e'] },
              { kind: 'gap', id: 'c', prompt: 'Sorry, {{blank}} N or M?', accept: ['was that last letter'] },
              { kind: 'gap', id: 'd', prompt: 'That’s right, {{blank}} and all lower case.', accept: ['all one word'] },
              { kind: 'gap', id: 'e', prompt: 'Oh, it’s the Rose Hotel, {{blank}}.', accept: ['like the flower'] },
              { kind: 'gap', id: 'f', prompt: 'It’s just {{blank}}. It’s HLP 528.', accept: ['three letters and three numbers', '3 letters and 3 numbers'] },
            ],
          },
        },
        {
          type: 'transcript',
          track: 4,
          md: '**1** A: And can I have your name, please? B: Yes, it’s Andrew Browne. A: Is that spelt the same as the colour? B: Yes, but with an E at the end.\n\n**2** A: And what’s your address, in case we need to post any information out to you? B: Oh, OK, I live at 63, Beeton Road. That’s B-double E-T-O-N. A: Sorry, was that last letter N or M? B: N for November.\n\n**3** A: Do you have a website I can go to? B: Yes, just go to www.kickers.com. A: Is that K-I-C-K-E-R-S? B: That’s right, all one word and all lower case.\n\n**4** A: Where shall we meet then? Somewhere in the city? B: That’s a good idea. What about at that hotel on the corner of Queen Street and Mary Street? What’s it called? A: Oh, it’s the Rose Hotel, like the flower. B: Yes, that’s the one, I’ll see you there at seven.\n\n**5** A: Right, and can I get your car registration number? Have you got a normal one or is it one of those specially made ones that’s a word or a name? B: No, I haven’t got the money for a personalised plate. It’s just three letters and three numbers. It’s H-L-P 528.',
        },
        { type: 'tip', kind: 'study', md: 'Practise saying the English alphabet. Spell words out loud for a friend (or your sister!) to write down, then swap.' },
      ],
    },
    {
      id: 'l1-3',
      title: 'Writing numbers',
      minutes: 15,
      blocks: [
        {
          type: 'text',
          md: 'Section 1 often tests **specific details**: prices, dates, measurements and phone numbers. Many numbers sound alike (*fifteen / fifty*, *sixth / fifth*), and speakers often mention **several numbers** before giving the right one.',
        },
        { type: 'audio', track: 5 },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-3.1',
            title: '3.1 Which number do you hear?',
            track: 5,
            questions: (
              [
                ['a', '1st', '3rd', 1],
                ['b', '$10.50', '$10.15', 0],
                ['c', '6th', '5th', 0],
                ['d', '17', '70', 1],
                ['e', '19', '90', 0],
                ['f', '15', '50', 0],
                ['g', '52', '62', 1],
                ['h', '£110', '£810', 0],
                ['i', '31st', '33rd', 0],
                ['j', '22nd', '27th', 1],
              ] as const
            ).map(([id, x, y, a]) => ({ kind: 'choice' as const, id, prompt: `${id})`, options: [x, y], answer: a })),
          },
        },
        { type: 'tip', kind: 'study', md: '**3.2** Play the track again and say each number out loud. Pay attention to the stress: thir**TEEN** vs **THIR**ty.' },
        { type: 'audio', track: 6, title: 'Five short conversations' },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-3.3',
            title: '3.3 Complete the information',
            track: 6,
            questions: [
              { kind: 'gap', id: '1', prompt: 'How much does the woman pay for her room? £{{blank}}', accept: ['95'], explain: '£80 was last time and £105 is the full price.' },
              { kind: 'gap', id: '2', prompt: 'New students need to bring ${{blank}}', accept: ['15'], explain: '$10 is for regular students; $5 is the extra equipment fee.' },
              { kind: 'gap', id: '3a', prompt: 'Garage width: {{blank}} m', accept: ['3.5', 'three and a half', '3 1/2', '3½'] },
              { kind: 'gap', id: '3b', prompt: 'Garage height: {{blank}} m', accept: ['2.5', 'two and a half', '2 1/2', '2½'] },
              { kind: 'choice', id: '4', prompt: 'How much does the woman pay for the bus tickets?', options: ['$25', '$55', '$75'], answer: 1, explain: 'A family ticket: $55 altogether.' },
              { kind: 'gap', id: '5', prompt: 'Party date: {{blank}}', accept: ['29th July', '29 July', 'July 29th', 'July 29', '29/7', '7/29', '29.7'], explain: '14th July is the first available date and 1st August is her dad’s birthday.' },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**3.4** Listen again. Write down the *other* numbers you hear and why each one is wrong. Example: £80 – this is the amount she paid last time.',
          model:
            '1 £80 – what she paid last time; £105 – the full price\n2 $10 – what regular students pay; $5 – the extra equipment fee\n3 1.5 m – the width of his car; 1 m – space needed between cars; 3 m – the height he would prefer\n4 $25 – a child’s fare; $45 – an adult’s fare\n5 14th July – the first available date; 1st August – her father’s birthday',
        },
        {
          type: 'transcript',
          track: 6,
          md: '**1** A: I hope you’ve enjoyed your stay with us. B: Yes, it was lovely, but I had to pay £95, which seems a bit expensive. Last time I stayed here, I only paid £80. A: Yes, I’m sorry, madam. We had to increase our prices considerably this year. But that is actually a discounted price as you’re a regular guest. It would normally be £105.\n\n**2** Now, on Thursday, there will be a special class, which will be given by a wonderful local artist. As this isn’t included in your fees, you will need to pay for this on the day. We’ve kept the costs low. It’s only $10 for our regular students here. If you want to bring along anyone else who hasn’t studied with us before, the cost for them is $15. We charge them an extra $5 for the use of equipment, which old students have already paid for.\n\n**3** A: Can you tell me how big the garage is? I just want to make sure our cars will fit. B: Let me have a look. How big are your cars? A: Mine’s about 1.5 metres wide and my wife’s is almost the same. B: Hmm, I don’t think it’s wide enough, I’m afraid. It says here that it’s 3.5 metres across, and you need at least a metre between the cars to be able to open the doors. A: You’re right. What about the height? Mine’s a van I use for work and I carry a lot of equipment on top. B: Let me see. It’s two and a half metres. Would that be tall enough? A: Oh, not for my big ladders, no. I’d like three metres at least.\n\n**4** A: I’m thinking of taking my children to the Gold Coast in the holidays. Can you tell me how much it would cost on the bus? B: Right, you’d qualify for a family ticket, which is the cheapest way to do it. It’ll be $55 altogether; normally a child’s fare is $25 and an adult is $45.\n\n**5** A: I’m trying to organise a party and I wondered if your hotel had a room we could use? B: We do have several function rooms. What date did you have in mind? I’ll just warn you we’re already fully booked for most of June; the first available date I have is 14th July. A: Oh, that’s not a problem. It’s for my dad’s birthday, which isn’t until 1st August. B: That’s a Tuesday. A: Yes, so I’d like to hold it at the end of July, on the Saturday before. B: So, that’s the 29th? A: Yes, that’s right.',
        },
        { type: 'audio', track: 7, title: 'Four short talks' },
        {
          type: 'quiz',
          quiz: {
            id: 'l1-3.5',
            title: '3.5 Choose the correct answer',
            track: 7,
            questions: [
              { kind: 'choice', id: '1', prompt: 'The survey found that the majority of students drink', options: ['water.', 'coffee.', 'tea.'], answer: 1, explain: '80% drink coffee; only 15% drink tea.' },
              {
                kind: 'choice',
                id: '2',
                prompt: 'What point does the speaker make about skiing?',
                options: [
                  'A small percentage of the US is suitable for skiing.',
                  'A surprisingly large number of Americans like skiing.',
                  'A relatively small proportion of Americans have tried skiing.',
                ],
                answer: 2,
                explain: '800,000 sounds big, but it is only about 0.26% of the population.',
              },
              { kind: 'choice', id: '3', prompt: 'The number of wild elephants in Africa is estimated to be at least', options: ['53,000.', '470,000.', '690,000.'], answer: 1, explain: '53,000 is the top figure for India; 690,000 is the maximum for Africa.' },
              {
                kind: 'choice',
                id: '4',
                prompt: 'According to the speaker, which two can weigh the same?',
                options: ['the tongue of a blue whale and an elephant', 'an elephant and a blue whale', 'a bus and an elephant'],
                answer: 0,
              },
            ],
          },
        },
        {
          type: 'transcript',
          track: 7,
          md: '**1** We had a good response to our survey and we found that, while 80% of our students drink coffee, only 15% drink tea, with the rest preferring water.\n\n**2** Over 800,000 people in the US are estimated to have tried skiing. This may seem a large number but it represents just over 0.26% of the total population of 300 million. So, per capita, it is surprisingly small.\n\n**3** It’s estimated that India is home to between 38,000 and 53,000 wild elephants, while Africa has between 470,000 and 690,000. Exact figures are difficult to determine.\n\n**4** An elephant can weigh between 2.5 and 5 tonnes. This is comparable to the tongue of the blue whale, which alone can weigh 2.7 tonnes. In fact, a blue whale can weigh 15 times more than an elephant, and can grow to about 10 times the size of a standard bus.',
        },
      ],
    },
  ],
}
