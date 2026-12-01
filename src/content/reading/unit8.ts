import type { Passage, Question, Unit } from '../types'

const TFNG = ['True', 'False', 'Not Given']

const recycling: Passage = {
  id: 'recycling',
  title: 'Recycling',
  subtitle: 'Recycling tips and hints',
  paragraphs: [
    { text: '• Use separate bins or bags for waste and recyclables in the kitchen — it makes recycling easy.' },
    { text: '• Remember to recycle items from other rooms in your house. Try placing a separate bin in the bathroom, laundry or study.' },
    {
      text: '• Your normal household waste is collected every week and should go in the bin with the black lid. Place all recyclable items in your bin with a yellow lid. This will be emptied every two weeks. Make sure you do not include plastic shopping bags in with your recyclables.',
    },
    { text: '• You can find out your collection day by contacting the council on 3403 8888. You can also get a free reusable bag and use it to collect recyclables around the house or take it shopping and cut down on plastic bags.' },
    { text: '• You do not need to remove staples or the plastic window from envelopes, as this is done in the recycling process.' },
    { text: '• Tree trimmings, grass clippings and flowers are not recyclable, even though paper is made from woodchip. These items should either be turned into compost or placed in your general waste bin.' },
    {
      text: '**Why recycle?** For every tonne of waste paper that gets recycled, 13 trees are saved. One job is created for every 500 tonnes of paper collected for recycling. Every year in Australia, we use about 3.5 million tonnes of paper and cardboard — enough to fill 160,000 semi-trailers. Paper can be recycled six times before it needs new fibres added.',
    },
    { text: '**Want to know more about recycling?** Visit our website or call 3467 9809 to talk to our experts at the recycling centre.' },
  ],
}

const openDays: Passage = {
  id: 'open-days',
  title: 'Four open days',
  paragraphs: [
    {
      label: 'A',
      text: '**Hampshire University Open Day**, 10:00 till 21:00. Interested in film? Check out our visual effects studio with all the latest software. Watch students and staff demonstrate their own games in the Animation and Games studio (15:00–16:00). Food and drink stalls. Free balloons and children’s play area. All finished off with our popular fireworks display!',
    },
    {
      label: 'B',
      text: '**Lexington College Open Day**, 11:00–16:00. Creative arts market — crafted by our third-year students — all reasonably priced. International food fair. Digital photography — workshops on photographing animals in the wild! Entertainment, prizes and giveaways! You’ll feel like you’re flying on our trapeze!',
    },
    {
      label: 'C',
      text: '**Bellingham House College Open Day!** A fun day out for all the family. Interested in becoming a vet? Visit our working farm and chat to our lecturers and students. Marine biology exhibit — come and find out about our fascinating sea creatures. Open from 8:00 to 16:00. Parking available at discounted prices.',
    },
    {
      label: 'D',
      text: '**South Bank University Open Day!** 11:00–18:00. Come along and test your skills in our flight simulator. Enter the draw to win a free flying lesson! Meet tutors from eight different countries! Hot dog stand and barbecue from 12:00. Free parking available.',
    },
  ],
}

const safety: Passage = {
  id: 'workplace-safety',
  title: 'Workplace health and safety',
  skimTimer: true,
  paragraphs: [
    {
      text: 'Workplace health and safety is the legal responsibility of all employers. There are rules and regulations governing workplace health and safety to help ensure the safety of workers in all industries. Workplace Health and Safety inspectors are employed by the government to carry out regular workplace inspections and ensure current safety standards are being met.',
    },
    {
      text: '**Inspector training.** All inspectors complete a rigorous nine-month program of classroom training and field experience with a qualified inspector. New inspectors also receive training on the regulations specific to their respective programs (i.e. construction, mining, healthcare, industrial and diving). Each inspector is issued a comprehensive manual of policies and procedures to be used when carrying out workplace inspections.',
    },
    {
      text: '**Powers of an inspector.** Inspectors are employed to monitor employers and workers and ensure that they comply with the laws concerning Workplace Health and Safety. Inspectors’ powers include the ability to enter any workplace without giving notice. Once an inspector has begun a workplace inspection, he or she is permitted to: question any employee; handle, use or test any equipment, machinery and materials and take away any samples; look at any documents or records and take them from the workplace in order to make copies; and take photographs.',
    },
    {
      text: '**What to expect from a workplace health and safety visit.** Workplace visits by an inspector are typically unannounced and, by law an inspector must be granted access to enter and access all areas of the workplace. When a workplace health and safety inspector arrives at your workplace, he or she will introduce themselves and ask to speak with either the workplace health and safety representative or the most senior member of management available. If the staff concerned are not available, the inspector may continue with a limited inspection based on available information and/or arrange a follow-up visit later that day or on the following day.',
    },
    {
      text: 'When all relevant staff have been assembled, the inspector will check that all of the required documentation is in place. This includes the employer’s written occupational health and safety policy, and the health and safety-awareness poster. These must be displayed in an area accessible to all employees. Any other documentation that shows workers have been provided with instructions on how to carry out specific tasks may also be requested. Finally, the inspector may ask to see where the documents are posted, and verify that a copy of the law and regulations is also displayed.',
    },
    {
      text: 'Following the documentation review, the inspector will inspect the workplace to determine if staff are maintaining a safe work environment. Short videos describing the specific hazards that inspectors look for during an inspection can be obtained from the Department of Labour.',
    },
    {
      text: 'If the inspector finds any fault within the workplace, then they may issue what is known as a compliance order. Compliance orders describe actions the employer is obliged to take in order to meet the current regulations. If the inspector believes there is immediate risk of injury to a worker, a ‘stop work’ order will be issued to prevent work from continuing until the problem is solved.',
    },
  ],
}

const branding: Passage = {
  id: 'banned-branding',
  title: 'Banned Branding',
  subtitle: 'Has São Paulo’s advertising experiment worked?',
  skimTimer: true,
  paragraphs: [
    {
      label: 'A',
      text: 'When you think of São Paulo, Brazil, a city of 12 million residents and the 7th largest in the world, you probably picture a gritty, sprawling metropolis, with skyscrapers rising like islands in a sea of giant billboards and neon signs. But all of that changed in 2007 when São Paulo became the first major city in the world to ban all outdoor advertising. The ‘Clean City Law’ was the brainchild of Mayor Gilberto Kassab who, in a bid to combat all forms of pollution in the city, decided to begin by tackling the most obvious — the ‘visual pollution’ created by billboards and signs advertising brands of all kinds. The move was hailed by writer Roberto Pompeu de Toledo as ‘a rare victory of the public interest over private’.',
    },
    {
      label: 'B',
      text: 'However, reactions in São Paulo were not all positive. Marketing executives were convinced that the new law would prove a terrible blow to the advertising industry and representatives drove their cars up and down in front of city hall to protest against the ruling. Border, the Brazilian Association of Advertisers, was incensed over the move, pointing out that tens of thousands of small businesses would have to bear the cost of altering their shop fronts under the new regulations. In the press, a US$133m loss in advertising revenue was forecast, while the São Paulo outdoor media association, Sepex, predicted job losses of up to 20,000.',
    },
    {
      label: 'C',
      text: 'Others were concerned with the aesthetic impact of the move and that, rather than cleaning up the city, it would look even worse. Would removing the colourful, though chaotic, billboards turn it into a bland concrete jungle? Dalton Silvano, the only city councillor to vote against the law, believed it would: ‘Advertising is both an art form and, when you’re in your car or on foot, a form of entertainment that helps relieve solitude and boredom,’ he claimed. Adding, ‘I think this city will become a sadder, duller place.’',
    },
    {
      label: 'D',
      text: 'Nevertheless, the council pressed ahead with its plans. ‘What we are aiming for is a complete change of culture,’ spokesman Roberto Tripoli said. ‘Yes, some people are going to have to pay a price, but things were out of hand and the population has made it clear that it wants this.’ Eventually, the law was passed and businesses were given 90 days to take down any signs that did not meet the new regulations or pay a fine of up to $4,500 per day. Throughout that period, the city’s workmen dismantled around 100 sites per day, occasionally supervised personally by Kassab.',
    },
    {
      label: 'E',
      text: '15,000 billboards — some the size of the buildings they adorned — huge outdoor video screens, and even posters and ads on the side of buses and taxis, were all quickly removed across the city. To help police, Kassab set up telephone hotlines so that citizens could report instances of advertisers breaking the law. ‘Some days we had 3,000 calls on those lines,’ he said proudly. Even giving out pamphlets in public spaces was made illegal. Extraordinarily, six years later, it is extremely difficult to find outdoor advertising anywhere in the city.',
    },
    {
      label: 'F',
      text: 'Equally remarkable is the speed with which big advertisers adapted to this new environment. ‘It was really dramatic … Big companies had to change their focus and strategies,’ says Marcello Queiroz, editor of the newspaper *Propaganda and Marketing*. Marketing directors soon found new areas to spend their advertising budgets on. The move forced them to be more creative and find innovative methods of indoor advertising such as inside elevators and bathrooms. Other businesses were even more creative. Big banks and stores began painting their buildings in eye-catching colours, creating a visual pattern that consumers could associate their brand with, even from a distance. But, according to advertising executive Marcio Oliveira, ‘The internet was the really big winner.’ Although, at the time, there was already a worldwide move towards social media, the new law gave Brazilian ad agencies an extra incentive.',
    },
    {
      label: 'G',
      text: 'For now then, the scheme has worked, and surveys conducted by local newspapers indicate it is extremely popular, with more than 70% of residents showing their approval. It has also brought some unforeseen advantages. When the hoardings were removed, many locals were shocked at the state of the buildings and houses beneath. As a result, renovation work in the city has increased considerably and its cultural heritage is now more visible. As journalist Vincenze Galvao commented about finding his way around the city, ‘My old reference was a big Panasonic billboard, but now my reference is an art deco building that had been covered by it. The city’s now got new language, a new identity.’',
    },
  ],
}

const AG = ['A', 'B', 'C', 'D', 'E', 'F', 'G']

export const unit8: Unit = {
  id: 'reading-8',
  number: 8,
  title: 'General Training Reading',
  module: 'general',
  summary: 'The three General Training sections: everyday texts, multiple short texts, work-related texts and one long passage.',
  skills: ['The GT Reading paper', 'Scanning for detail', 'Multiple texts', 'Work-related texts', 'Matching'],
  lessons: [
    {
      id: 'r8-1',
      title: 'The General Training paper: Section 1',
      minutes: 16,
      blocks: [
        {
          type: 'table',
          caption: 'Three sections, each with a different theme',
          head: ['Section', 'Theme', 'Texts'],
          rows: [
            ['1', 'Social survival', 'Up to five short factual texts'],
            ['2', 'Workplace survival', 'Two work-related texts that are descriptive and informational'],
            ['3', 'General reading', 'One longer text that is descriptive and instructive, rather than argumentative'],
          ],
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-1.1',
            title: '1.1 Which section would each text appear in?',
            questions: (
              [
                ['A', 'staff-training manual', 1],
                ['B', 'train timetable', 0],
                ['C', 'magazine article about modern travel', 2],
                ['D', 'job description', 1],
                ['E', 'shop advertisements', 0],
                ['F', 'job application procedures', 1],
                ['G', 'an extract from a novel', 2],
                ['H', 'travel brochures', 0],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'choice', id, prompt: `**${id}** ${p}`, options: ['Section 1', 'Section 2', 'Section 3'], answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-1.2',
            title: '1.2 Match the extracts to the text types',
            optionBox: { items: ['A staff-training manual', 'B train timetable', 'C magazine article about modern travel', 'D job description', 'E shop advertisements', 'F job application procedures', 'G an extract from a novel', 'H travel brochures'] },
            questions: (
              [
                ['1', 'This position involves communicating effectively with patients and health care personnel. The chosen applicant will have proven skills in problem solving…', 3],
                ['2', 'The airport is planning a digital revolution over the next decade. Among the ideas under consideration are talking holograms…', 2],
                ['3', 'Passengers travelling into the city should change trains at Bardon.', 1],
                ['4', 'When we finally arrived at the hotel we were too exhausted to notice just how run-down it was…', 6],
                ['5', 'Sick leave: any member of staff who is ill and unable to come to work should immediately contact their department supervisor…', 0],
                ['6', 'Your application form will be processed by the Human Resources team, who will contact you to arrange an interview…', 5],
                ['7', 'We’re passionate about travel and because we’re travellers too we have loads of experience and knowledge we’d love to share with you.', 7],
                ['8', 'Opening Times: Weekdays 9:00–17:00, Weekends 10:00–19:00, Public holidays 10:00–16:00', 4],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} *${p}*`, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Spend **no more than 15–20 minutes on Section 1** so you have time for the harder Sections 2 and 3. You have 60 minutes for 40 questions, *including* transferring your answers.',
        },
        { type: 'passage', passage: recycling },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-1.5',
            title: '1.3–1.5 Scanning for detail',
            instructions: 'Short answers: NO MORE THAN ONE WORD AND/OR A NUMBER from the passage.',
            questions: [
              { kind: 'choice', id: 'w', prompt: 'Who is the text written by, and for?', options: ['A local council, for residents of the area', 'A paper company, for its customers', 'A school, for its students'], answer: 0 },
              { kind: 'gap', id: '1', prompt: 'What will you help to protect if you recycle one tonne of waste? {{blank}}', accept: ['trees', '13 trees'] },
              { kind: 'gap', id: '2', prompt: 'How many tonnes of paper products do Australians use each year? {{blank}}', accept: ['3.5 million', '3.5 million tonnes', '3,500,000'], explain: '“3.5 million” counts as a number even though part of it is written as a word.' },
              { kind: 'gap', id: '3', prompt: 'What is the telephone number of the recycling centre? {{blank}}', accept: ['3467 9809', '34679809'], explain: '3403 8888 is the **council**, a distractor.' },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-1.6',
            title: '1.6 Sentence completion (paraphrase)',
            instructions: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'You should **put** special bins for collecting recyclables in **different** {{blank}}.', accept: ['rooms'], explain: 'put = place · different = separate' },
              { kind: 'gap', id: '2', prompt: 'Plastic shopping bags should be put in the bin with the {{blank}} **top**.', accept: ['black'], explain: 'top = lid. Plastic bags must not go in with recyclables, so they’re general waste.' },
              { kind: 'gap', id: '3', prompt: 'The council **will collect** your recyclables every {{blank}}.', accept: ['two weeks', '2 weeks'], explain: '“fortnight” would be wrong: it isn’t in the text.' },
              { kind: 'gap', id: '4', prompt: 'If you **call** the council, **they will tell you** your {{blank}}.', accept: ['collection day'], explain: 'call = contact · they will tell you = you can find out' },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'note',
          md: '**Not Given is not the same as False.** *Envelopes with a plastic window are unsuitable for your recycling bin* is **False**: the passage says you don’t need to remove the window. *Staples often damage the recycling machinery* is **Not Given**: staples are removed, but nothing is said about damage.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-1.9',
            title: '1.8–1.9 True, False or Not Given?',
            questions: (
              [
                ['1', 'Envelopes with a plastic window are unsuitable for your recycling bin.', 1, 'You don’t need to remove the window: it’s done in the recycling process.'],
                ['2', 'Staples often damage the recycling machinery.', 2, 'Nothing is said about damage.'],
                ['3', 'Garden waste should be thrown away with food waste.', 0, 'Trimmings, clippings and flowers go in compost or the general waste bin.'],
                ['4', 'Recycling can help to reduce unemployment.', 0, '“One job is created for every 500 tonnes.”'],
                ['5', 'Paper that has already been recycled is unsuitable for recycling.', 1, '“Paper can be recycled six times.”'],
                ['6', 'The fibres that are added to recycled paper are environmentally friendly.', 2, 'Fibres are added, but we’re told nothing about them.'],
              ] as const
            ).map(([id, p, a, why]): Question => ({ kind: 'choice', id, prompt: `${id} ${p}`, options: TFNG, answer: a, explain: why })),
          },
        },
      ],
    },
    {
      id: 'r8-2',
      title: 'Dealing with multiple texts',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'Section 1 may give you **three or more short texts on a similar topic**. The questions focus on what is **different** about each text, so scan **all** of them.',
        },
        { type: 'passage', passage: openDays },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-2.2',
            title: '2.1–2.2 At which open day can you…',
            questions: [
              { kind: 'choice', id: '0', prompt: 'What are all four texts about?', options: ['advertising open days at colleges or universities', 'comparing university courses', 'family holiday activities'], answer: 0 },
              ...(
                [
                  ['1', 'eat food from around the world?', 1, '“International food fair”'],
                  ['2', 'see live animals?', 2, 'A working farm and sea creatures.'],
                  ['3', 'learn about becoming a pilot?', 3, 'Flight simulator and a free flying lesson.'],
                  ['4', 'learn how to use a camera?', 1, 'Digital photography workshops.'],
                  ['5', 'buy work created by students?', 1, 'Creative arts market, crafted by third-year students.'],
                  ['6', 'watch evening entertainment?', 0, 'Open till 21:00, finished off with fireworks.'],
                ] as const
              ).map(([id, p, a, why]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: ['A', 'B', 'C', 'D'], answer: a, explain: why })),
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-2.4',
            title: '2.4 Match the text to the paraphrase',
            optionBox: { items: ['A from around the world', 'B animals', 'C learn how', 'D evening entertainment', 'E use a camera'] },
            questions: (
              [
                ['1', 'fireworks display', 3],
                ['2', 'international', 0],
                ['3', 'digital photography', 4],
                ['4', 'creatures', 1],
                ['5', 'workshop', 2],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} **${p}**`, options: ['A', 'B', 'C', 'D', 'E'], answer: a })),
          },
        },
        { type: 'tip', kind: 'study', md: 'Don’t only practise test strategies. **Vocabulary, grammar and real reading** are what push your band score up.' },
      ],
    },
    {
      id: 'r8-3',
      title: 'Work-related texts (Section 2)',
      minutes: 20,
      blocks: [
        { type: 'text', md: 'Section 2 has **two passages about work situations**. Learn the vocabulary of the workplace.' },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-3.1',
            title: '3.1 Workplace vocabulary',
            optionBox: {
              items: [
                'A to stop working, usually because of age',
                'B the type of work done with your hands',
                'C to hire or employ a person for a job',
                'D the industry related to shops',
                'E the person who provides you with work',
                'F the industry related to hotels and restaurants',
                'G the loss of a job due to a business closing',
                'H a person who uses goods',
                'I a staff member',
                'J the time by which work must be completed',
                'K a person who buys goods',
                'L a person’s scheduled period of work',
              ],
            },
            questions: (
              [
                ['1', 'hospitality', 5],
                ['2', 'retail', 3],
                ['3', 'redundancy', 6],
                ['4', 'retire', 0],
                ['5', 'consumer', 7],
                ['6', 'customer', 10],
                ['7', 'manual', 1],
                ['8', 'shift', 11],
                ['9', 'employee', 8],
                ['10', 'employer', 4],
                ['11', 'deadline', 9],
                ['12', 'recruit', 2],
              ] as const
            ).map(([id, w, a]): Question => ({ kind: 'match', id, prompt: `${id} **${w}**`, options: 'ABCDEFGHIJKL'.split(''), answer: a })),
          },
        },
        { type: 'tip', kind: 'test', md: 'Quickly read the **whole passage** first. An overall picture helps you find the right part much faster.' },
        { type: 'passage', passage: safety },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-3.3',
            title: '3.2–3.3 Multiple choice',
            instructions: 'Use the question “stem” to find the right part of the passage, then check each option carefully.',
            questions: [
              {
                kind: 'choice',
                id: '0',
                prompt: 'Who do you think would read a text like this?',
                options: ['a person wanting to apply to become an inspector', 'the owner of a business', 'a new temporary employee at a company', 'an experienced inspector'],
                answer: 1,
                explain: 'Someone who wants to know what happens when their workplace is inspected.',
              },
              {
                kind: 'choice',
                id: '1',
                prompt: 'When a new inspector is trained, they',
                options: [
                  'spend a year learning all of the rules and regulations.',
                  'need to learn about rules concerning several different industries.',
                  'spend some time working with an experienced inspector.',
                  'can carry out inspections as soon as they have completed theoretical training.',
                ],
                answer: 2,
                explain: '“field experience with a qualified inspector”. It’s nine months, only their own industry, and includes practical work.',
              },
              {
                kind: 'choice',
                id: '2',
                prompt: 'According to the passage, an inspector has the power to',
                options: ['take away all faulty equipment they find.', 'photocopy paperwork they find in the workplace.', 'ask employees about the company’s recruitment process.', 'warn employees that they are going to carry out an inspection.'],
                answer: 1,
                explain: '“take them from the workplace in order to make copies”. Visits are unannounced.',
              },
              {
                kind: 'choice',
                id: '3',
                prompt: 'If the company’s health and safety representative is not present',
                options: [
                  'the inspection must be postponed.',
                  'the inspector may issue a complaint to management.',
                  'the inspector might simply collect the information they need.',
                  'the inspector may partially inspect the premises and return later.',
                ],
                answer: 3,
                explain: '“may continue with a limited inspection… and/or arrange a follow-up visit”',
              },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Summary, flow-chart and note completion may **not** follow the passage order. And with **ONE WORD ONLY**, don’t add adjectives: *short videos* would be wrong.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-3.5',
            title: '3.4–3.5 What happens during an inspection?',
            instructions: 'Complete the flow-chart using ONE WORD ONLY from the passage.',
            questions: [
              { kind: 'gap', id: '1', prompt: 'The inspector asks to meet the company’s relevant {{blank}}…', accept: ['representative'] },
              { kind: 'gap', id: '2', prompt: '(if they are absent, the inspection may be postponed for up to a {{blank}})', accept: ['day'] },
              { kind: 'gap', id: '3', prompt: 'The inspector asks to see the company’s {{blank}}…', accept: ['policy', 'poster'] },
              { kind: 'gap', id: '4', prompt: '…and {{blank}} concerning workplace health and safety', accept: ['poster', 'policy'] },
              { kind: 'gap', id: '5', prompt: '…and any {{blank}} given to workers to help do a job.', accept: ['instructions'] },
              { kind: 'gap', id: '6', prompt: '⬇ The inspector will inspect the premises (you can get {{blank}} to help prepare your staff for this).', accept: ['videos'] },
              { kind: 'gap', id: '7', prompt: '⬇ If the problems may lead to {{blank}}, the company will be forced to stop work.', accept: ['injury'] },
            ],
          },
        },
      ],
    },
    {
      id: 'r8-4',
      title: 'Section 3: one long passage',
      minutes: 25,
      blocks: [
        {
          type: 'text',
          md: 'Section 3 is **one long, harder passage**. Leave **at least 20 minutes** for it. Matching tasks here use **paragraphs of one passage** instead of separate texts.',
        },
        { type: 'passage', passage: branding },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-3.8',
            title: '3.8 Matching headings (Paragraphs A–C)',
            instructions: 'Choose the heading that summarises ALL the ideas in each paragraph.',
            optionBox: {
              items: ['i Industry insiders welcome the change', 'ii The city votes for major change', 'iii Advertisements are more than marketing tools', 'iv How one man changed a city', 'v Professionals warn of the consequences of change'],
            },
            questions: [
              { kind: 'match', id: 'A', prompt: 'Paragraph **A**', options: ['i', 'ii', 'iii', 'iv', 'v'], answer: 3, explain: 'The mayor (one man) banned outdoor advertising. ii is wrong: the city didn’t vote.' },
              { kind: 'match', id: 'B', prompt: 'Paragraph **B**', options: ['i', 'ii', 'iii', 'iv', 'v'], answer: 4, explain: 'Advertising professionals warn of job and revenue losses. They did *not* welcome it (i).' },
              { kind: 'match', id: 'C', prompt: 'Paragraph **C**', options: ['i', 'ii', 'iii', 'iv', 'v'], answer: 2, explain: 'Silvano argues advertising is art and entertainment.' },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-3.10',
            title: '3.10 Which paragraph contains the following information?',
            instructions: 'You can use any letter more than once.',
            questions: (
              [
                ['1', 'some **unexpected benefits** of banning outdoor advertising', 6],
                ['2', 'the **deadline** businesses were given to clear away their advertising material', 3],
                ['3', 'the **public’s reaction** to the new proposal', 6],
                ['4', '**advertising techniques** that emerged as a result of the ban', 5],
                ['5', 'an **action** carried out to try to stop the law being passed', 1],
                ['6', '**examples** showing the wide range of advertising material that was banned', 4],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: AG, answer: a })),
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r8-3.12',
            title: '3.11–3.12 Match the people to the statements',
            optionBox: {
              title: 'People',
              items: ['A Gilberto Kassab', 'B Roberto Pompeu de Toledo', 'C Dalton Silvano', 'D Roberto Tripoli', 'E Marcello Queiroz', 'F Marcio Oliveira', 'G Vincenze Galvao'],
            },
            questions: (
              [
                ['1', 'Removing the billboards has made us more aware of local architecture.', 6],
                ['2', 'The changes led to more people advertising their business online.', 5],
                ['3', 'Billboards can be interesting to look at.', 2],
                ['4', 'Businesses quickly adjusted after the law change.', 4],
                ['5', 'The public was very keen to report businesses that ignored the new rules.', 0],
                ['6', 'Although it might hurt certain businesses, this is a necessary change.', 3],
              ] as const
            ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: `${id} ${p}`, options: AG, answer: a })),
          },
        },
        {
          type: 'tip',
          kind: 'note',
          md: '🎉 **That’s the whole Reading course!** The Practice Tests will put these skills together under real exam timing.',
        },
      ],
    },
  ],
}
