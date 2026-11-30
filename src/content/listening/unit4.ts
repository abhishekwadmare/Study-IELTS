import type { Question, Unit } from '../types'

const places = ['an escalator', 'a fountain', 'a hill', 'a pond', 'traffic lights', 'a roundabout']
const ABC = ['A', 'B', 'C']

export const unit4: Unit = {
  id: 'listening-4',
  number: 4,
  title: 'Places and directions',
  summary: 'Read maps and plans, follow directions, and label a map from a list of options.',
  skills: ['Describing a place', 'Following directions', 'Labelling a map', 'Multiple choice'],
  lessons: [
    {
      id: 'l4-1',
      title: 'Describing a place',
      minutes: 14,
      blocks: [
        {
          type: 'text',
          md: 'Some questions show a **map of a place** or a **plan of a building**. You may need to follow directions, or listen to a description of where something is.',
        },
        { type: 'tip', kind: 'test', md: 'Study the map or plan carefully **before** you listen. A clear picture in your head makes the recording much easier to follow.' },
        { type: 'figure', name: 'u4-places', caption: 'Things you often see on IELTS maps' },
        {
          type: 'quiz',
          quiz: {
            id: 'l4-1.1',
            title: '1.1 What are the pictures?',
            questions: places.map((_, i): Question => ({
              kind: 'choice',
              id: 'ABCDEF'[i],
              prompt: `Picture **${'ABCDEF'[i]}**`,
              options: places,
              answer: i,
            })),
          },
        },
        {
          type: 'text',
          md: '**Features already on the map** (a tree, the entrance, the toilets…) are used as **landmarks** to help you find your way. Spot them before the recording starts.',
        },
        { type: 'figure', name: 'u4-locate' },
        { type: 'audio', track: 16, title: 'Extracts from the four sections' },
        {
          type: 'quiz',
          quiz: {
            id: 'l4-1.4',
            title: '1.4 Choose the correct letter',
            track: 16,
            questions: [
              { kind: 'choice', id: '1', prompt: '1 Where is the gift shop?', options: ABC, answer: 0, explain: '“Opposite the toilets. Next to the lifts.”' },
              { kind: 'choice', id: '2', prompt: '2 Where can you buy stamps?', options: ABC, answer: 1, explain: '“To the right of the courtyard… just behind the tree.”' },
              { kind: 'choice', id: '3', prompt: '3 What is the proposed location of the new bridge?', options: ABC, answer: 2, explain: '“At the eastern end of the motorway.” Look at the compass!' },
              { kind: 'choice', id: '4', prompt: '4 Where is the ideal habitat for the Traviston Frog?', options: ABC, answer: 0, explain: '“In a tiny burrow surrounded by bushes.” Not the pond, not the tree.' },
            ],
          },
        },
        {
          type: 'reflect',
          prompt: '**1.5** Listen again. For each question, write the **landmarks** mentioned and the **locating phrases** that helped you find the answer.',
          model:
            '**1** lifts, entrance, toilets: *The entrance is over there on your left · Then go straight ahead · The shop you want is opposite the toilets · Next to the lifts*\n**2** circular courtyard, entrance, tree: *In the middle of the resort, you’ll see a… · To the right of the courtyard, you’ll find a… · It’s just behind the tree*\n**3** river, motorway: *I was thinking of putting it right in the middle · I think it would be better if it’s at the eastern end of the motorway*\n**4** bushes, pond, tree: *…it is unable to live in the area of a pond · …it does need to live in fairly close proximity to water · …in a tiny burrow surrounded by bushes*',
        },
        {
          type: 'transcript',
          track: 16,
          md: '**1** A: Excuse me, can you tell me where the gift shop is? B: Yes, you need to go into the shopping centre, the entrance is over there on your left. A: Yes, I see it. B: Well, you go in there, then go straight ahead. The shop you want is opposite the toilets. Next to the lifts. A: Thanks very much!\n\n**2** Welcome to the resort! I’ll just tell you about some of our facilities. We’ve got a lovely little pond, where guests are welcome to sit and have a picnic. You’ll see it as you come in the entrance. In the middle of the resort, you’ll see a circular courtyard; it has some lovely cool places to sit as well. You can see our famous fig tree from there, it’s enormous! To the right of the courtyard, you’ll find a small shop where you can pick up things like postcards and stamps. It’s just behind the tree.\n\n**3** A: Hello, Professor Jones, would you be able to help me with my assignment? B: Of course. Are you having problems with choosing a good location for the new bridge? A: Yes. I was thinking of putting it right in the middle as the river is at its narrowest there. B: Well, that would save costs. A: Exactly, but I realised that it would create costs in other areas as it would mean some important buildings being knocked down. So I think it would be better if it’s at the eastern end of the motorway. B: That’s a good idea, it would be a lot more useful than if it was at the western end.\n\n**4** The Traviston Frog is different to many other species of frog. It is very small and so, unlike other species, it is unable to live in the area of a pond, though it does need to live in fairly close proximity to water so that it can feed. Rather than choosing the safety of a tree, which would be too tall and may actually increase the threat from predators, it elects to live in a tiny burrow surrounded by bushes.',
        },
      ],
    },
    {
      id: 'l4-2',
      title: 'Following directions',
      minutes: 10,
      blocks: [
        { type: 'tip', kind: 'test', md: 'You may need to follow directions to find a place on a map. **Trace the route with your finger or pencil** as you listen.' },
        { type: 'figure', name: 'u4-directions', caption: 'Which route matches the directions?' },
        { type: 'audio', track: 17 },
        {
          type: 'quiz',
          quiz: {
            id: 'l4-2.1',
            title: '2.1 Which diagram shows the directions?',
            track: 17,
            questions: [
              {
                kind: 'choice',
                id: '1',
                prompt: 'The way to the supermarket is shown in diagram…',
                options: ABC,
                answer: 1,
                explain: 'Up Bridge Street to the lights → right into Riverside Street → left at Queens Road → second shop on the left.',
              },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Distractors in map tasks are often **extra buildings** on the map, or **extra options** in the list.',
        },
        {
          type: 'reflect',
          prompt: '**2.2** Listen again and note every word or phrase used to give directions.',
          model: '*go up Bridge Street · as far as the traffic lights · then turn right · walk along there · to the next set of traffic lights · turn left there · it’s the second shop on your left*',
        },
        {
          type: 'transcript',
          track: 17,
          md: 'A: Can you tell me how to get to the supermarket?\nB: Sure, let me have a think. We’re in Bridge Street now and it’s in Queens Road.\nA: Oh, the only street I know is Riverside Street, I know my hotel’s on the corner there.\nB: That’s right. You need to go **up Bridge Street as far as the traffic lights, then turn right**. That’s Riverside Street.\nA: I see.\nB: Then you **walk along there to the next set of traffic lights** and you’ll be at Queens Road. You **turn left** there and **it’s the second shop on your left**.\nA: Thanks very much!',
        },
      ],
    },
    {
      id: 'l4-3',
      title: 'Labelling a map',
      minutes: 12,
      blocks: [
        {
          type: 'text',
          md: 'Sometimes you identify an area on a map and **choose its label from a list**. Get to know both the **list of options** and the **features on the map** before the recording starts.',
        },
        {
          type: 'tip',
          kind: 'test',
          md: 'Read the options several times before you listen. **Don’t cross out an option unless you’re sure it’s wrong.** If you can’t decide between two answers, write both down and decide later.',
        },
        { type: 'figure', name: 'u4-market' },
        {
          type: 'reflect',
          prompt: '**3.1** Look at the map. Which landmarks could help you find your way around? Write as many as you can.',
          model: 'Information, the entrance, the toilets, the barbecue, the tree (with benches), the fountain and the playground.',
        },
        { type: 'audio', track: 18, title: 'Brookside Market briefing' },
        {
          type: 'quiz',
          quiz: {
            id: 'l4-3.2',
            title: '3.2 Label the map',
            instructions: 'Choose the correct letter, A–F. Two options are not needed.',
            track: 18,
            optionBox: { items: ['A farm animals', 'B fresh bread', 'C ticket booth', 'D picnic area', 'E second-hand book stall', 'F cookery shows'] },
            questions: [
              { kind: 'match', id: '1', prompt: '1 (left of the entrance)', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 5, explain: 'The old ticket booth is now a stage for cookery demonstrations.' },
              { kind: 'match', id: '2', prompt: '2 (back, next to the barbecue)', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 1, explain: 'The famous baker’s stall is at the back, next to the barbecue.' },
              { kind: 'match', id: '3', prompt: '3 (near the tree and toilets)', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 3, explain: 'People bring their own lunch to the area near the tree, handy for the toilets.' },
              { kind: 'match', id: '4', prompt: '4 (in front of the playground)', options: ['A', 'B', 'C', 'D', 'E', 'F'], answer: 0, explain: 'Chickens, rabbits and lambs for the children to pet.' },
            ],
          },
        },
        {
          type: 'tip',
          kind: 'note',
          md: '**Why are C and E wrong?** C: parking is *complimentary* (free) now, so there’s no ticket booth. E: there are *no books or second-hand goods* for sale.',
        },
        {
          type: 'transcript',
          track: 18,
          md: 'Morning everyone, thanks for coming. Now, from next week there’ll be a rota for all of you to help out at the information stand here at Brookside Market. So, I just wanted to give you a briefing about what you can find where. The information booth is to the right of the entrance and I’ve given you all a plan to mark important places on. One of the most common enquiries is where can I pay for my parking? People are amazed when we tell them that it’s free now. We used to charge for it and there was a ticket booth to the left of the entrance, but now that it’s been turned into a small stage, we hold cookery demonstrations there. Local chefs come in and show people how to prepare dishes. It’s really popular and you get a nice view of the fountain there. We have over 50 stalls at the markets, selling everything from fresh fruit and vegetables to locally made crafts. Which unfortunately means people won’t find things like books or anything second-hand. We have a famous baker at the market and many people get here really early just to buy his produce. His stall is located at the back of the markets next to the barbecue. We sell burgers and sausages there but a lot of people like to bring their own lunch to eat and they’re welcome to go to the special area near the tree in the middle of the markets where they can do just that. It’s handy for the toilets too. The markets are located next to a circus school that holds classes for children at the weekend, so we often get a lot of family groups in. There’s a playground on the right-hand side that’s popular with them, and just in front of that is where the farmers bring along chickens, rabbits and lambs for the children to pet. That’s always a very popular feature so you’ll definitely be asked about that. Just let people know there is a small fee if the children want to feed them. Well, that’s everything for now…',
        },
      ],
    },
  ],
}
