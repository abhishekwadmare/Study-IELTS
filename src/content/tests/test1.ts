import type { Question, Unit } from '../types'

const gap = (id: string, prompt: string, accept: string[], explain?: string): Question => ({ kind: 'gap', id, prompt, accept, explain })
const choice = (id: string, prompt: string, options: string[], answer: number, explain?: string): Question => ({ kind: 'choice', id, prompt, options, answer, explain })
const tfng = (id: string, prompt: string, answer: 0 | 1 | 2, explain?: string) => choice(id, prompt, ['TRUE', 'FALSE', 'NOT GIVEN'], answer, explain)

const DOVER = [
  'It was 1992. In England, workmen were building a new road through the heart of Dover, to connect the ancient port and the Channel Tunnel, which, when it opened just two years later, was to be the first land link between Britain and Europe for over 10,000 years. A small team from the Canterbury Archaeological Trust (CAT) worked alongside the workmen, recording new discoveries brought to light by the machines.',
  'At the base of a deep shaft six metres below the modern streets a wooden structure was revealed. Cleaning away the waterlogged site overlying the timbers, archaeologists realised its true nature. They had found a prehistoric boat, preserved by the type of sediment in which it was buried. It was then named the Dover Bronze-Age Boat.',
  'About nine metres of the boat’s length was recovered; one end lay beyond the excavation and had to be left. What survived consisted essentially of four intricately carved oak planks: two on the bottom, joined along a central seam by a complicated system of wedges and timbers, and two at the side, curved and stitched to the others. The seams had been made watertight by pads of moss, fixed by wedges and yew stitches.',
  'The timbers that closed the recovered end of the boat had been removed in antiquity when it was abandoned, but much about its original shape could be deduced. There was also evidence for missing upper side planks. The boat was not a wreck, but had been deliberately discarded, dismantled and broken. Perhaps it had been ‘ritually killed’ at the end of its life, like other Bronze-Age objects.',
  'With hindsight, it was significant that the boat was found and studied by mainstream archaeologists who naturally focused on its cultural context. At the time, ancient boats were often considered only from a narrower technological perspective, but news about the Dover boat reached a broad audience. In 2002, on the tenth anniversary of the discovery, the Dover Bronze-Age Boat Trust hosted a conference, where this meeting of different traditions became apparent. Alongside technical papers about the boat, other speakers explored its social and economic contexts, and the religious perceptions of boats in Bronze-Age societies. Many speakers came from overseas, and debate about cultural connections was renewed.',
  'Within seven years of excavation, the Dover boat had been conserved and displayed, but it was apparent that there were issues that could not be resolved simply by studying the old wood. Experimental archaeology seemed to be the solution: a boat reconstruction, half-scale or full-sized, would permit assessment of the different hypotheses regarding its build and the missing end. The possibility of returning to Dover to search for the boat’s unexcavated northern end was explored, but practical and financial difficulties were insurmountable – and there was no guarantee that the timbers had survived the previous decade in the changed environment.',
  'Detailed proposals to reconstruct the boat were drawn up in 2004. Archaeological evidence was beginning to suggest a Bronze-Age community straddling the Channel, brought together by the sea, rather than separated by it. In a region today divided by languages and borders, archaeologists had a duty to inform the general public about their common cultural heritage.',
  'The boat project began in England but it was conceived from the start as a European collaboration. Reconstruction was only part of a scheme that would include a major exhibition and an extensive educational and outreach programme. Discussions began early in 2005 with archaeological bodies, universities and heritage organisations either side of the Channel. There was much enthusiasm and support, and an official launch of the project was held at an international seminar in France in 2007. Financial support was confirmed in 2008 and the project then named BOAT 1550BC got under way in June 2011.',
  'A small team began to make the boat at the start of 2012 on the Roman Lawn outside Dover museum. A full-scale reconstruction of a mid-section had been made in 1996, primarily to see how Bronze-Age replica tools performed. In 2012, however, the hull shape was at the centre of the work, so modern power tools were used to carve the oak planks, before turning to prehistoric tools for finishing.',
  'It was decided to make the replica half-scale for reasons of cost and time, and synthetic materials were used for the stitching, owing to doubts about the scaling and tight timetable.',
  'Meanwhile, the exhibition was being prepared ready for opening in July 2012 at the Castle Museum in Boulogne-sur-Mer. Entitled ‘Beyond the Horizon: Societies of the Channel & North Sea 3,500 years ago’, it brought together for the first time a remarkable collection of Bronze-Age objects, including many new discoveries from commercial archaeology and some of the great treasures of the past. The reconstructed boat, as a symbol of the maritime connections that bound together the communities either side of the Channel, was the centrepiece.',
]

const AIRPORTS: [string, string][] = [
  [
    'A',
    'In recent times developing commercial revenues has become more challenging for airports due to a combination of factors, such as increased competition from Internet shopping, restrictions on certain sales, such as tobacco, and new security procedures that have had an impact on the dwell time of passengers. Moreover, the global economic downturn has caused a reduction in passenger numbers while those that are travelling generally have less money to spend. This has meant that the share of revenue from non-aeronautical revenues actually peaked at 54% at the turn of the century and has subsequently declined slightly. Meanwhile, the pressures to control the level of aeronautical revenues are as strong as ever due to the poor financial health of many airlines and the rapid rise of the low-cost carrier sector.',
  ],
  [
    'B',
    'Some of the more obvious solutions to growing commercial revenues, such as extending the merchandising space or expanding the variety of shopping opportunities, have already been tried to their limit at many airports. A more radical solution is to find new sources of commercial revenue within the terminal, and this has been explored by many airports over the last decade or so. As a result, many terminals are now much more than just shopping malls and offer an array of entertainment, leisure, and beauty and wellness facilities. At this stage of facilities provision, the airport also has the possibility of taking on the role of the final destination rather than merely a facilitator of access.',
  ],
  [
    'C',
    'At the same time, airports have been developing and expanding the range of services that they provide specifically for the business traveller in the terminal. This includes offering business centres that supply support services, meeting or conference rooms and other space for special events. Within this context, Jarach (2001) discusses how dedicated meetings facilities located within the terminal and managed directly by the airport operator may be regarded as an expansion of the concept of airline lounges or as a way to reconvert abandoned or underused areas of terminal buildings. Previously it was primarily airport hotels and other facilities offered in the surrounding area of the airport that had the potential to take on this role and become active as a business space (McNeill, 2009).',
  ],
  [
    'D',
    'When an airport location can be promoted as a business venue, this may increase the overall appeal of the airport and help it become more competitive in both attracting and retaining airlines and their passengers. In particular, the presence of meeting facilities could become one of the determining factors taken into consideration when business people are choosing airlines and where they change their planes. This enhanced attractiveness itself may help to improve the airport operator’s financial position and future prospects, but clearly this will be dependent on the competitive advantage that the airport is able to achieve in comparison with other venues.',
  ],
  [
    'E',
    'In 2011, an online airport survey was conducted and some of the areas investigated included the provision and use of meeting facilities at airports and the perceived role and importance of these facilities in generating income and raising passenger numbers. In total, there were responses from staff at 154 airports and 68% of these answered ‘yes’ to the question: Does your airport own and have meetings facilities available for hire? The existence of meeting facilities therefore seems high at airports. In addition, 28% of respondents that did not have meeting facilities stated that they were likely to invest in them during the next five years. The survey also asked to what extent respondents agreed or disagreed with a number of statements about the meeting facilities at their airport. 49% of respondents agreed that they have put more investment into them during recent years; 41% agreed that they would invest more in the immediate future. These are fairly high proportions considering the recent economic climate.',
  ],
  [
    'F',
    'The survey also asked airports with meeting facilities to estimate what proportion of users are from the local area, i.e. within a 90-minute drive from the airport, or from abroad. Their findings show that meeting facilities provided by the majority of respondents tend to serve local versus non-local or foreign needs. 63% of respondents estimated that over 60% of users are from the local area. Only 3% estimated that over 80% of users are from abroad. It is therefore not surprising that the facilities are of limited importance when it comes to increasing use of flights at the airport: 16% of respondents estimated that none of the users of their meeting facilities use flights when travelling to or from them, while 56% estimated that 20% or fewer of the users of their facilities use flights.',
  ],
  [
    'G',
    'The survey asked respondents with meeting facilities to estimate how much revenue their airport earned from its meeting facilities during the last financial year. Average revenue per airport was just $12,959. Meeting facilities are effectively a non-aeronautical source of airport revenue. Only 1% of respondents generated more than 20% non-aeronautical revenue from their meetings facilities; none generated more than 40%. Given the focus on local demand, it is not surprising that less than a third of respondents agreed that their meeting facilities support business and tourism development in their home region or country.',
  ],
  [
    'H',
    'The findings of this study suggest that few airports provide meetings facilities as a serious commercial venture. It may be that, as owners of large property, space is available for meeting facilities at airports and could play an important role in serving the needs of the airport, its partners, and stakeholders such as government and the local community. Thus, while the local orientation means that competition with other airports is likely to be minimal, competition with local providers of meetings facilities is likely to be much greater.',
  ],
]

const PHOTOGRAPHY = [
  'This may seem a pointless question today. Surrounded as we are by thousands of photographs, most of us take for granted that, in addition to supplying information and seducing customers, camera images also serve as decoration, afford spiritual enrichment, and provide significant insights into the passing scene. But in the decades following the discovery of photography, this question reflected the search for ways to fit the mechanical medium into the traditional schemes of artistic expression.',
  'The much-publicized pronouncement by painter Paul Delaroche that the daguerreotype signalled the end of painting is perplexing because this clever artist also forecast the usefulness of the medium for graphic artists in a letter written in 1839. Nevertheless, it is symptomatic of the swing between the outright rejection and qualified acceptance of the medium that was fairly typical of the artistic establishment. Discussion of the role of photography in art was especially spirited in France, where the internal policies of the time had created a large pool of artists, but it was also taken up by important voices in England. In both countries, public interest in this topic was a reflection of the belief that national stature and achievement in the arts were related.',
  'From the maze of conflicting statements and heated articles on the subject, three main positions about the potential of camera art emerged. The simplest, entertained by many painters and a section of the public, was that photographs should not be considered ‘art’ because they were made with a mechanical device and by physical and chemical phenomena instead of by human hand and spirit; to some, camera images seemed to have more in common with fabric produced by machinery in a mill than with handmade creations fired by inspiration. The second widely held view, shared by painters, some photographers, and some critics, was that photographs would be useful to art but should not be considered equal in creativeness to drawing and painting. Lastly, by assuming that the process was comparable to other techniques such as etching and lithography, a fair number of individuals realized that camera images were or could be as significant as handmade works of art and that they might have a positive influence on the arts and on culture in general.',
  'Artists reacted to photography in various ways. Many portrait painters – miniaturists in particular – who realized that photography represented the **‘handwriting on the wall’** became involved with daguerreotyping or paper photography in an effort to save their careers; some incorporated it with painting, while others renounced painting altogether. Still other painters, the most prominent among them the French painter, Jean-Auguste-Dominique Ingres, began almost immediately to use photography to make a record of their own output and also to provide themselves with source material for poses and backgrounds, vigorously denying at the same time its influence on their vision or its claims as art.',
  'The view that photographs might be worthwhile to artists was enunciated in considerable detail by Lacan and Francis Wey. The latter, an art and literary critic, who eventually recognised that camera images could be inspired as well as informative, suggested that they would lead to greater naturalness in the graphic depiction of anatomy, clothing, likeness, expression, and landscape. By studying photographs, true artists, he claimed, would be relieved of menial tasks and become free to devote themselves to the more important spiritual aspects of their work.',
  'Wey left unstated what the incompetent artist might do as an alternative, but according to the influential French critic and poet Charles Baudelaire, writing in response to an exhibition of photography in 1859, lazy and untalented painters would become photographers. Fired by a belief in art as an imaginative embodiment of cultivated ideas and dreams, Baudelaire regarded photography as ‘a very humble servant of art and science’; a medium largely unable to transcend ‘external reality’. For this critic, photography was linked with ‘the great industrial madness’ of the time, which in his eyes exercised disastrous consequences on the spiritual qualities of life and art.',
  'Eugene Delacroix was the most prominent of the French artists who welcomed photography as help-mate but recognized its limitations. Regretting that ‘such a wonderful invention’ had arrived so late in his lifetime, he still took lessons in daguerreotyping, and both commissioned and collected photographs. Delacroix’s enthusiasm for the medium can be sensed in a journal entry noting that if photographs were used as they should be, an artist might ‘raise himself to heights that we do not yet know’.',
  'The question of whether the photograph was document or art aroused interest in England also. The most important statement on this matter was an unsigned article that concluded that while photography had a role to play, it should not be ‘constrained’ into ‘competition’ with art; a more stringent viewpoint led critic Philip Gilbert Hamerton to dismiss camera images as ‘narrow in range, emphatic in assertion, telling one truth for ten falsehoods’.',
  'These writers reflected the opposition of a section of the cultural elite in England and France to the ‘cheapening of art’ which the growing acceptance and purchase of camera pictures by the middle class represented. Technology made photographic images a common sight in the shop windows of Regent Street and Piccadilly in London and the commercial boulevards of Paris. In London, for example, there were at the time some 130 commercial establishments where portraits, landscapes, and photographic reproductions of works of art could be bought. This appeal to the middle class convinced the elite that photographs would foster a desire for realism instead of idealism, even though some critics recognized that the work of individual photographers might display an uplifting style and substance that was consistent with the defining characteristics of art.',
  '*(A daguerreotype was the first commercially successful kind of photographic image.)*',
]

const SUMMARY_WORDS = ['A inventive', 'B similar', 'C beneficial', 'D next', 'E mixed', 'F justified', 'G inferior']
const PEOPLE = ['A Jean-Auguste-Dominique Ingres', 'B Francis Wey', 'C Charles Baudelaire', 'D Eugene Delacroix', 'E Philip Gilbert Hamerton']
const AE = ['A', 'B', 'C', 'D', 'E']

const TASK2_SAMPLE =
  'For most people, when they get their first job they have little idea whether or not they will remain in the same organisation throughout their working life. If they decide to change, they need to consider how this will impact on their career overall.\n\nPeople who stay with the same organisation have the advantage of thoroughly understanding how it works and also becoming familiar with the staff and processes. If they work hard, their promotion prospects are good and there is likely to be greater job security, with the promise of a good pension when they retire. Employers value loyalty and may offer additional incentives to long-term employees, including bonuses and reward schemes.\n\nHowever, one of the drawbacks of staying with the same organisation is that the person may get stuck doing the same job year after year. In some cases, this can lead to boredom and disillusionment. Moving from one organisation to another can be a strategic decision in order to have variety and acquire a range of skills and experience. A friend of my father started out as a sociology teacher, he then joined the Social Services and is currently managing a care home in Western Australia. This has made him incredibly knowledgeable in a range of related fields and, in my view, has provided him with a much more interesting working life.\n\nAlthough there are benefits to working for one organisation, I feel that it is also valuable for an employee to be able to offer a wide range of experience having worked for different companies. As long as it is planned carefully, I feel that change is good and will ultimately benefit the employee and the employer.'

const TASK1_SAMPLE =
  'The chart examines the levels of donation among people of different ages in Britain.\n\nOverall, a greater percentage of British people gave money to charity in 1990 than in 2010. However, across the two years, the pattern differs before and after the age of 50.\n\nIn 1990, 42% of the 36–50 age-group made charitable donations, and this figure is the highest on the chart. The 18–25s contributed the least at only 17%. By 2010, these figures had fallen significantly to 35% and 7% respectively. The level of donations from the 26–35 age-group also experienced a decrease in 2010 from 31% to 24%.\n\nWhile donations up to the age of 50 declined across the two years, they rose among the 51–65 age-group from 35% to nearly 40%, which was the highest percentage for 2010. The figure for the over 65s was lower than this, at 35%, but it was still a little higher than the 1990 figure of 32%.'

export const test1: Unit = {
  id: 'test-1',
  number: 1,
  title: 'Practice Test 1 (guided)',
  summary: 'A complete Academic test with the book’s tips beside the questions: Listening, Reading, Writing and Speaking.',
  skills: ['Listening · 30 min', 'Reading · 60 min', 'Writing · 60 min', 'Speaking · 11–14 min'],
  lessons: [
    {
      id: 't1-listening',
      title: 'Listening',
      minutes: 30,
      exam: { paper: 'listening', minutes: 30 },
      blocks: [
        { type: 'heading', text: 'Section 1 · Questions 1–10' },
        { type: 'tip', kind: 'test', md: 'You hear each recording **once**. Check how many words you can use for each answer, and read through the notes first to get an idea of their content.' },
        { type: 'audio', track: 39, title: 'Section 1' },
        {
          type: 'quiz',
          quiz: {
            id: 't1-l1',
            title: 'Questions 1–10 · Preston Park Run',
            instructions: 'Complete the notes. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
            track: 39,
            questions: [
              gap('1', 'Start of run: in front of the {{blank}}', ['café', 'cafe']),
              gap('2', 'Time of start: {{blank}}', ['9 am', '9am', 'nine am', '9', 'nine', '9 o’clock', "9 o'clock", 'nine o’clock', "nine o'clock", '9.00', '9:00', '9.00 am']),
              gap('3', 'Length of run: {{blank}}', ['5 km', '5km', 'five km', '5 kilometres', '5 kilometers', 'five kilometres', 'five kilometers']),
              gap('4', 'At end of run: volunteer scans {{blank}}', ['bar code', 'barcode', 'bar-code', 'a barcode', 'a bar code', 'a bar-code']),
              gap('5', 'Best way to register: on the {{blank}}', ['website', 'web site']),
              gap('6', 'Cost of run: £{{blank}}', ['1.50', '£1.50']),
              gap('7', 'Contact name: Pete {{blank}}', ['Maughan'], 'Names are often spelled out: M-A-U-G-H-A-N.'),
              gap('8', 'Phone number: {{blank}}', ['01444 732900', '01444732900']),
              gap('9', 'Activities: setting up course · {{blank}} the runners', ['guiding', 'guide']),
              gap('10', '{{blank}} for the weekly report', ['taking photos', 'take photos', 'taking photographs', 'take photographs']),
            ],
          },
        },
        { type: 'heading', text: 'Section 2 · Questions 11–20' },
        { type: 'tip', kind: 'test', md: 'Look carefully at the table headings before you listen: they tell you what to listen for. Answers come in the same order as the questions.' },
        { type: 'audio', track: 40, title: 'Section 2' },
        {
          type: 'quiz',
          quiz: {
            id: 't1-l2',
            title: 'Questions 11–20 · Pacton-on-Sea bus tour',
            instructions: 'Questions 11–14: complete the table. Write **NO MORE THAN THREE WORDS AND/OR A NUMBER**. Questions 15–20: complete the sentences. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER**.',
            track: 40,
            questions: [
              gap('11', 'Bus stop 2 · the aquarium · dolphins and {{blank}}', ['sharks'], '“Dolphins” is plural, so this answer is too.'),
              gap('12', 'Bus stop 3 · {{blank}} · yachts and power boats', ['old fishing village']),
              gap('13', 'Bus stop 4 · {{blank}} centre', ['shopping']),
              gap('14', 'Bus stop 4 · very old {{blank}}', ['fountain', 'water fountain'], 'You may hear a synonym of “very old” (e.g. “ancient”). Don’t repeat it in your answer.'),
              gap('15', 'You need to have a {{blank}} to buy a ticket for £10.', ['student card']),
              gap('16', 'The bus tour lasts {{blank}} in total.', ['50 minutes', 'fifty minutes', '50 mins', 'fifty mins']),
              gap('17', 'The cost of the bus ticket includes entrance to the {{blank}}.', ['museum']),
              gap('18', 'You can listen to an audio commentary which has been made by the {{blank}}.', ['tourist office']),
              gap('19', 'If the weather is wet, it is a good idea to bring {{blank}}.', ['rainwear', 'rain wear', 'rain-wear']),
              gap('20', 'Don’t forget to bring your {{blank}} when you book online.', ['e-ticket', 'eticket', 'e ticket']),
            ],
          },
        },
        { type: 'heading', text: 'Section 3 · Questions 21–30' },
        { type: 'tip', kind: 'study', md: 'Underline the important words in each question, e.g. *main problem* in Question 22. Do the speakers’ voices sound positive or negative? That can help with Question 25.' },
        { type: 'audio', track: 41, title: 'Section 3' },
        {
          type: 'quiz',
          quiz: {
            id: 't1-l3',
            title: 'Questions 21–30 · The college computer system',
            instructions: 'Questions 21–26: choose the correct letter, **A, B or C**. Questions 27–30: complete the flow-chart. Write **NO MORE THAN TWO WORDS**.',
            track: 41,
            questions: [
              choice('21', 'Dave Hadley says that the computer system has', ['too many users.', 'never worked well.', 'become outdated.'], 2),
              choice('22', 'The main problem with the computer system is that it', ['is too slow.', 'stops working.', 'displays incorrect data.'], 0),
              choice('23', 'Timetabling has become an issue because', ['there is not enough time for anyone to do it.', 'the system does not handle course options.', 'the courses are constantly changing.'], 1),
              choice('24', 'To solve the timetabling issues, Randhir suggests that', ['students should create their own timetables.', 'Dave should have someone to assist him.', 'the number of courses should be reduced.'], 0),
              choice('25', 'Randhir says that a new system may', ['need to be trialled.', 'still have problems.', 'be more economical.'], 2),
              choice('26', 'Improving the existing system will take', ['a few weeks.', 'four or five months.', 'nine months.'], 1),
              gap('27', 'Next steps: get approval from {{blank}}', ['senior management', 'management', 'managers']),
              gap('28', 'Complete a {{blank}} form', ['project request']),
              gap('29', 'Book a {{blank}} with the systems analyst', ['meeting'], '“Appointment” doesn’t fit what you hear.'),
              gap('30', 'Set up a {{blank}} with technologies team', ['conference call']),
            ],
          },
        },
        { type: 'heading', text: 'Section 4 · Questions 31–40' },
        { type: 'tip', kind: 'test', md: 'There’s no break in this section. Read all ten sentences in the preparation time, and use the headings *Ceramics*, *Glass* and *Concrete* to keep your place.' },
        { type: 'audio', track: 42, title: 'Section 4' },
        {
          type: 'quiz',
          quiz: {
            id: 't1-l4',
            title: 'Questions 31–40 · Ceramics, glass and concrete',
            instructions: 'Complete the sentences. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
            track: 42,
            questions: [
              gap('31', 'Ceramics date back approximately {{blank}}.', ['29,000 years', '29000 years']),
              gap('32', 'The first figurines were made in the area of {{blank}}.', ['southern Europe', 'south Europe']),
              gap('33', 'Early humans could not use their pots to store {{blank}}.', ['water']),
              gap('34', 'The Chinese improved the quality of ceramics by mixing {{blank}} with the clay.', ['minerals']),
              gap('35', 'Chinese porcelain was also called {{blank}}.', ['white gold']),
              gap('36', 'Bottger added quartz and {{blank}} to clay to make porcelain.', ['china stone']),
              gap('37', 'Glass production is similar to clay ceramics apart from the rate of {{blank}}.', ['cooling', 'cooling down']),
              gap('38', 'The Romans introduced the use of glass to make {{blank}}.', ['windows']),
              gap('39', 'The discovery of concrete is probably due to observing reactions of water and {{blank}}.', ['volcanic ash']),
              gap('40', 'The ability to build large {{blank}} contributed to the success of the Roman Empire.', ['harbours', 'harbors']),
            ],
          },
        },
      ],
    },
    {
      id: 't1-reading',
      title: 'Academic Reading',
      minutes: 60,
      exam: { paper: 'reading', minutes: 60, module: 'academic' },
      blocks: [
        { type: 'tip', kind: 'test', md: 'Aim to finish each passage in the recommended **20 minutes**. There are usually two or three sets of questions per passage, and each correct answer scores one mark.' },
        {
          type: 'passage',
          passage: {
            id: 't1-p1',
            title: 'Reading Passage 1 · The Dover Bronze-Age Boat',
            subtitle: 'A beautifully preserved boat, made around 3,000 years ago and discovered by chance in a muddy hole, has had a profound impact on archaeological research.',
            paragraphs: DOVER.map((text) => ({ text })),
          },
        },
        { type: 'tip', kind: 'test', md: 'Dates stand out in a passage, so use them to find the right place for each part of the flow-chart. All answers must be words from the passage.' },
        {
          type: 'quiz',
          quiz: {
            id: 't1-r1',
            title: 'Questions 1–13',
            instructions: 'Questions 1–5: complete the flow-chart with **ONE WORD ONLY** from the text. Questions 6–9: TRUE, FALSE or NOT GIVEN? Questions 10–13: answer with **NO MORE THAN THREE WORDS AND/OR A NUMBER** from the text.',
            questions: [
              gap('1', '1992: the boat was discovered during the construction of a {{blank}}', ['road'], '“In England, workmen were building a new road…”'),
              gap('2', '2002: an international {{blank}} was held to gather information', ['conference'], '“…the Dover Bronze-Age Boat Trust hosted a conference… Many speakers came from overseas.”'),
              gap('3', '2004: {{blank}} for the reconstruction were produced', ['proposals'], '“Detailed proposals to reconstruct the boat were drawn up in 2004.”'),
              gap('4', '2007: the {{blank}} of BOAT 1550BC took place', ['launch'], '“…an official launch of the project was held at an international seminar in France in 2007.”'),
              gap('5', '2012: the Bronze-Age {{blank}} featured the boat and other objects', ['exhibition'], '“…the exhibition was being prepared ready for opening in July 2012…”'),
              tfng('6', 'Archaeologists realised that the boat had been damaged on purpose.', 0, '“The boat was not a wreck, but had been deliberately discarded, dismantled and broken.”'),
              tfng('7', 'Initially, only the technological aspects of the boat were examined.', 1, 'It was studied by archaeologists who “naturally focused on its cultural context”.'),
              tfng('8', 'Archaeologists went back to the site to try and find the missing northern end of the boat.', 1, 'The possibility was explored, but the difficulties “were insurmountable”.'),
              tfng('9', 'Evidence found in 2004 suggested that the Bronze-Age Boat had been used for trade.', 2, 'The passage mentions a community across the Channel, but nothing about what this boat was used for.'),
              gap('10', 'How far under the ground was the boat found? {{blank}}', ['six metres', '6 metres', '6 meters', 'six meters', '6m', '6 m'], '“At the base of a deep shaft six metres below the modern streets…”'),
              gap('11', 'What natural material had been secured to the boat to prevent water entering? {{blank}}', ['moss', 'pads of moss'], '“The seams had been made watertight by pads of moss…”'),
              gap('12', 'What aspect of the boat was the focus of the 2012 reconstruction? {{blank}}', ['hull shape', 'the hull shape', 'hull', 'the hull'], '“In 2012, however, the hull shape was at the centre of the work…”'),
              gap('13', 'Which two factors influenced the decision not to make a full-scale reconstruction? {{blank}}', ['cost and time', 'time and cost', 'cost, time', 'time, cost'], '“…half-scale for reasons of cost and time…” (both needed for the mark)'),
            ],
          },
        },
        {
          type: 'passage',
          passage: {
            id: 't1-p2',
            title: 'Reading Passage 2 · The changing role of airports',
            subtitle: 'Airports continue to diversify their role in an effort to generate income. Are business meeting facilities the next step? Nigel Halpern, Anne Graham and Rob Davidson investigate.',
            paragraphs: AIRPORTS.map(([label, text]) => ({ label, text })),
          },
        },
        { type: 'tip', kind: 'test', md: 'If you may use any letter more than once, two (occasionally three) answers can be in the same paragraph, and some paragraphs may not be tested at all.' },
        {
          type: 'quiz',
          quiz: {
            id: 't1-r2',
            title: 'Questions 14–26',
            instructions:
              'Questions 14–18: which paragraph, **A–H**, contains the information? You may use any letter more than once. Questions 19–22: complete the sentences, and 23–26 the summary, with **NO MORE THAN TWO WORDS** from the text.',
            questions: [
              ...(
                [
                  ['14', 'evidence that a significant number of airports provide meeting facilities', 4],
                  ['15', 'a statement regarding the fact that no further developments are possible in some areas of airport trade', 1],
                  ['16', 'reference to the low level of income that meeting facilities produce for airports', 6],
                  ['17', 'mention of the impact of budget airlines on airport income', 0],
                  ['18', 'examples of airport premises that might be used for business purposes', 2],
                ] as const
              ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: p, options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], answer: a })),
              gap('19', 'The length of time passengers spend shopping at airports has been affected by updated {{blank}}.', ['security procedures']),
              gap('20', 'Airports with a wide range of recreational facilities can become a {{blank}} for people rather than a means to travel.', ['final destination']),
              gap('21', 'Both passengers and {{blank}} may feel encouraged to use and develop a sense of loyalty towards airports that market their business services.', ['airlines']),
              gap('22', 'Airports that supply meeting facilities may need to develop a {{blank}} over other venues.', ['competitive advantage']),
              gap('23', 'Survey findings: Despite financial constraints due to the {{blank}}, a significant percentage of airports provide and wish to further support business meeting facilities.', ['economic downturn', 'economic climate']),
              gap('24', 'Just under 30% of the airports surveyed plan to provide these facilities within {{blank}}.', ['five years', '5 years']),
              gap('25', 'However, the main users of the facilities are {{blank}}…', ['local', 'local people']),
              gap('26', '…as many as 16% of respondents stated that their users did not take any {{blank}} at the airport.', ['flights']),
            ],
          },
        },
        {
          type: 'passage',
          passage: { id: 't1-p3', title: 'Reading Passage 3 · Is photography art?', paragraphs: PHOTOGRAPHY.map((text) => ({ text })) },
        },
        {
          type: 'quiz',
          quiz: {
            id: 't1-r3',
            title: 'Questions 27–40',
            instructions:
              'Questions 27–30: choose **A, B, C or D**. Questions 31–34: complete the summary of paragraph 3 with words **A–G**. Questions 35–40: match each statement with the correct person, **A–E**.',
            optionBox: { title: 'Words (31–34) and people (35–40)', items: [...SUMMARY_WORDS, ...PEOPLE.map((p) => p.replace(/^(\w) /, '$1 · '))] },
            questions: [
              choice('27', 'What is the writer’s main point in the first paragraph?', ['Photography is used for many different purposes.', 'Photographers and artists have the same principal aims.', 'Photography has not always been a readily accepted art form.', 'Photographers today are more creative than those of the past.'], 2),
              choice('28', 'What public view about artists was shared by the French and the English?', ['that only artists could reflect a culture’s true values', 'that only artists were qualified to judge photography', 'that artists could lose work as a result of photography', 'that artistic success raised a country’s international profile'], 3),
              choice('29', 'What does the writer mean in paragraph 4 by ‘the handwriting on the wall’?', ['an example of poor talent', 'a message that cannot be trusted', 'an advertisement for something new', 'a signal that something bad will happen'], 3),
              choice('30', 'What was the result of the widespread availability of photographs to the middle classes?', ['The most educated worried about its impact on public taste.', 'It helped artists appreciate the merits of photography.', 'Improvements were made in photographic methods.', 'It led to a reduction in the price of photographs.'], 0),
              ...(
                [
                  ['31', 'In the early days of photography, opinions on its future were {{x}}, but three clear views emerged.', 4],
                  ['32', 'A large number of artists and ordinary people saw photographs as {{x}} to paintings because of the way they were produced.', 6],
                  ['33', 'Another popular view was that photographs could have a role to play in the art world, despite the photographer being less {{x}}.', 0],
                  ['34', 'Finally, a smaller number of people suspected that the impact of photography on art and society could be {{x}}.', 2],
                ] as const
              ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: p.replace('{{x}}', '_____'), options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], answer: a })),
              ...(
                [
                  ['35', 'He claimed that photography would make paintings more realistic.', 1],
                  ['36', 'He highlighted the limitations and deceptions of the camera.', 4],
                  ['37', 'He documented his production of artwork by photographing his works.', 0],
                  ['38', 'He noted the potential for photography to enrich artistic talent.', 3],
                  ['39', 'He based some of the scenes in his paintings on photographs.', 0],
                  ['40', 'He felt photography was part of the trend towards greater mechanisation.', 2],
                ] as const
              ).map(([id, p, a]): Question => ({ kind: 'match', id, prompt: p, options: AE, answer: a })),
            ],
          },
        },
      ],
    },
    {
      id: 't1-writing',
      title: 'Academic Writing',
      minutes: 60,
      blocks: [
        { type: 'text', md: 'Do both tasks in **60 minutes**: about 20 minutes on Task 1 and 40 on Task 2. Task 2 is worth twice as many marks.' },
        {
          type: 'chart',
          chart: {
            kind: 'bar',
            title: 'Percentage of British people giving money to charity, by age',
            x: ['18–25', '26–35', '36–50', '51–65', '>65'],
            series: [
              { name: '1990', values: [17, 31, 42, 35, 32] },
              { name: '2010', values: [7, 24, 35, 39, 35] },
            ],
            yMax: 45,
            yStep: 5,
            unit: '%',
          },
        },
        {
          type: 'tip',
          kind: 'study',
          md: 'Identify the main features: which age group gave most and least in each year? How did each group change? Include a clear **overview** of how the 2010 pattern differs from 1990.',
        },
        {
          type: 'write',
          task: {
            id: 't1-task1',
            title: 'Writing Task 1',
            prompt:
              '**The chart above gives information on the percentage of British people giving money to charity by age range for the years 1990 and 2010.**\n\nSummarise the information by selecting and reporting the main features and make comparisons where relevant.\n\nWrite at least 150 words.',
            minWords: 150,
            minutes: 20,
            criteria: 'task1',
            model: TASK1_SAMPLE,
          },
        },
        {
          type: 'write',
          task: {
            id: 't1-task2',
            title: 'Writing Task 2',
            prompt:
              '**Some people work for the same organisation all their working life. Others think that it is better to work for different organisations.**\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
            minWords: 250,
            minutes: 40,
            criteria: 'task2',
            model: TASK2_SAMPLE,
          },
        },
      ],
    },
    {
      id: 't1-speaking',
      title: 'Speaking',
      minutes: 15,
      blocks: [
        { type: 'text', md: 'Do all three parts in one go, as in the real test. Record each part, then self-assess.' },
        {
          type: 'speak',
          task: {
            id: 't1-s1',
            title: 'Part 1 · Familiar topics',
            part: 1,
            prompt:
              '**School days**\n1. Tell me something about your secondary school.\n2. Which subject did you find most difficult at school? *[Why?]*\n3. Do you ever need that subject now? *[Why? / Why not?]*\n4. What did you enjoy about being a school student?\n\n**Buildings**\n5. Are there any famous buildings in your home town? *[What are they?]*\n6. In what type of building do most people in your home town live?\n7. Should buildings be attractive to look at? *[Why? / Why not?]*\n8. What is the most unusual building you have ever seen? *[Why?]*',
            talkSeconds: 270,
          },
        },
        { type: 'tip', kind: 'study', md: 'Use the one-minute preparation to choose a story you can talk about easily, and note a word or two for each point.' },
        {
          type: 'speak',
          task: {
            id: 't1-s2',
            title: 'Part 2 · Task card',
            part: 2,
            prompt:
              '**Describe an interesting story that you heard or read about in the news.**\n\nYou should say:\n- when you heard or read about the story\n- what the story was about\n- why the story was in the news\n\nand explain why you thought the story was interesting.',
            prepSeconds: 60,
            talkSeconds: 120,
          },
        },
        {
          type: 'speak',
          task: {
            id: 't1-s3',
            title: 'Part 3 · Discussion',
            part: 3,
            prompt:
              '**Reading newspapers**\n1. When do people like to read the newspaper?\n2. How important is it for people to have a choice of newspaper?\n3. What does a ‘good’ newspaper contain?\n\n**The future of newspapers**\n4. Why do some people choose to read the news on the internet rather than in a newspaper?\n5. How is internet news different from the news you read in the newspaper?\n6. Will internet news ever replace newspapers? *[Why? / Why not?]*',
            talkSeconds: 270,
          },
        },
        { type: 'tip', kind: 'test', md: 'Speak clearly and at a natural speed. Use stress and intonation to highlight important information and feelings.' },
      ],
    },
  ],
}
