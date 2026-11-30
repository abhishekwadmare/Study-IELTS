import type { Passage, Unit } from '../types'

const monkeys: Passage = {
  id: 'monkeys-reading',
  title: 'Can monkeys read?',
  paragraphs: [
    {
      text: 'Linguists agree that language is needed during reading, but at which stage language becomes a necessity has come under debate. Past research has shown that animals have the ability to discriminate letters from one another, but previously, experts thought the ability to recognise written words was dependent on an ability to understand language. Findings recently published in the journal *Science* challenge this long-held notion, showing that despite having no linguistic skills, monkeys are able to tell the difference between sequences of letters that form real English words, and those that do not.',
    },
  ],
}

const dolphins: Passage = {
  id: 'dolphins',
  title: 'What do hurricanes mean for dolphins?',
  skimTimer: true,
  paragraphs: [
    {
      text: 'Hurricanes are typically associated with loss of life, loss of property and economic devastation. Hurricane Katrina, which blew through the gulf coast of North America in 2005, brought all those things and more. It also brought lots of baby dolphins. Hurricanes tend to be related to increased strandings of marine mammals, so why might a hurricane be associated with more dolphins, rather than fewer?',
    },
    {
      text: 'Scientist Lance J. Miller reasoned that there were probably several related phenomena that, combined, could explain the apparent increase. Firstly, after a female dolphin loses her calf, she can give birth again much sooner than if her calf had matured to adulthood. “If a large number of calves perished as a result of Hurricane Katrina, this would allow for a greater percentage of females to become reproductively active the following year.” By itself, this didn’t seem to adequately explain the increase in dolphin calves. Something else was going on. That something was distinctively human.',
    },
    {
      text: 'When Hurricane Katrina blew through the gulf, the local shrimping, crabbing and fishing industries were ravaged. In Mississippi, according to one estimate, 87% of commercial fishing vessels were damaged or destroyed. This meant a decrease in the amount of seafood brought into shore, of nearly 15%. Despite the common notion that dolphins enjoy playing in the wakes created by boats, there is plenty of evidence that dolphins actually avoid them. Miller deduced that, with a reduction in the number of boats in the water, both commercial and recreational, dolphins may have been able to spend more time eating, and less time travelling or diving in an effort to avoid boats.',
    },
  ],
}

const jurassic: Passage = {
  id: 'jurassic',
  title: 'Bringing dinosaurs back to life',
  paragraphs: [
    {
      text: 'One of the reasons *Jurassic Park* was so successful — as a novel and a blockbuster film — is that it presented a plausible way to bring dinosaurs back to life. The idea that viable dinosaur DNA might be retrieved from bloodsucking prehistoric insects seemed like a project that could actually succeed. Even though the actual methodology is hopelessly flawed and would never work, the premise was science-ish enough to let us suspend our disbelief and revel in the return of the dinosaurs.',
    },
  ],
}

export const unit6: Unit = {
  id: 'reading-6',
  number: 6,
  title: 'Multiple-choice questions',
  summary: 'Read connected sentences carefully, handle “choose TWO” questions, and identify the writer’s purpose and opinion.',
  skills: ['Understanding longer text', 'Choose-two multiple choice', 'Writer’s purpose', 'Tone and attitude'],
  lessons: [
    {
      id: 'r6-1',
      title: 'Understanding longer pieces of text',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'Multiple-choice answers usually depend on **two or more connected sentences**, not one key word. Read quickly for the main points, then **re-read carefully** for the detail.',
        },
        { type: 'passage', passage: monkeys },
        { type: 'reflect', prompt: '**1.2** Without looking back, explain in your own words what the extract is about.', model: 'Experts used to think you needed language to recognise written words. New research shows monkeys, which have no language, can still tell real English words from fake letter sequences.' },
        {
          type: 'text',
          md: 'Some questions start with a **direct question** and four answers; others start with an **incomplete sentence** and four possible endings.',
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r6-1.3',
            title: '1.3 Choose the best answer',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'According to the paragraph, what point do linguists have different views on?',
                options: [
                  'animals are intelligent enough to learn how to read',
                  'our ability to read words is linked to our writing ability',
                  'when our language ability begins to affect reading ability',
                  'when early humans developed the ability to read and write',
                ],
                answer: 2,
                explain: '“at which stage language becomes a necessity has come under debate”',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'r6-2',
      title: 'Choose TWO answers',
      minutes: 10,
      blocks: [
        { type: 'text', md: 'Sometimes you choose **two correct answers from five options**. You’ll need to read and compare **even more text**. Look for words that introduce separate points: *Firstly… Something else…*' },
        { type: 'passage', passage: dolphins },
        {
          type: 'quiz',
          quiz: {
            id: 'r6-2.3',
            title: '2.2–2.3 Which TWO issues?',
            questions: [
              {
                kind: 'multi',
                id: '1',
                prompt: 'Which **TWO** possible issues did Miller believe may have caused the rise in dolphin numbers?',
                options: [
                  'More female dolphins survived the hurricane than males.',
                  'Female dolphins were able to breed earlier than usual.',
                  'The dolphins had access to greater numbers of shrimp and fish.',
                  'There was a decrease in the number of dolphins being caught for sport or food.',
                  'The dolphins had less contact with humans after the hurricane.',
                ],
                answer: [1, 4],
                explain: '“**Firstly**… she can give birth again much sooner” and “**Something else**… distinctively human”: fewer boats meant less time avoiding them.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'r6-3',
      title: 'Identifying a writer’s purpose',
      minutes: 10,
      blocks: [
        {
          type: 'text',
          md: 'Some questions ask about the **writer’s purpose** (why they mention something, what a section is for) or their **opinion or attitude**. You need to look beyond the surface meaning to the writer’s **tone**.',
        },
        { type: 'passage', passage: jurassic },
        {
          type: 'quiz',
          quiz: {
            id: 'r6-3.3',
            title: '3.3 Positive or negative tone?',
            questions: [
              { kind: 'choice', id: '1', prompt: '**blockbuster**', options: ['positive', 'negative'], answer: 0, explain: 'Describes a very popular film.' },
              { kind: 'choice', id: '2', prompt: '**hopelessly flawed**', options: ['positive', 'negative'], answer: 1, explain: 'Criticises the science in the film.' },
              { kind: 'choice', id: '3', prompt: '**revel in**', options: ['positive', 'negative'], answer: 0, explain: 'A picture of people really enjoying the film.' },
            ],
          },
        },
        {
          type: 'quiz',
          quiz: {
            id: 'r6-3.4',
            title: '3.4 Purpose and opinion',
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'What is the writer’s purpose in this paragraph?',
                options: [
                  'to suggest that scientists should look to science fiction for inspiration',
                  'to argue that people may choose to believe the improbable in order to be entertained',
                  'to persuade us that art and science can be skilfully linked',
                  'to demonstrate that scientific research can provide a source of entertainment',
                ],
                answer: 1,
                explain: 'We happily “suspend our disbelief” so we can “revel in” the story.',
              },
              {
                kind: 'choice',
                id: '2',
                prompt: 'What is the writer’s opinion of *Jurassic Park*?',
                options: [
                  'the film was not a faithful rendition of the original book',
                  'it shows how important thorough research is for successful writers',
                  'in spite of its inaccuracies, it was a successful novel and film',
                  'it is a good example of the importance of science fact in science fiction novels',
                ],
                answer: 2,
                explain: 'The science is “hopelessly flawed”, but it was a successful book and a “blockbuster” film.',
              },
            ],
          },
        },
      ],
    },
  ],
}
