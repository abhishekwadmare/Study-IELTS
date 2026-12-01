import type { Question } from '../types'

export const gap = (id: string, prompt: string, accept: string[], explain?: string): Question => ({ kind: 'gap', id, prompt, accept, explain })
export const choice = (id: string, prompt: string, options: string[], answer: number, explain?: string): Question => ({ kind: 'choice', id, prompt, options, answer, explain })
export const tfng = (id: string, prompt: string, answer: 0 | 1 | 2, explain?: string) => choice(id, prompt, ['TRUE', 'FALSE', 'NOT GIVEN'], answer, explain)
export const yng = (id: string, prompt: string, answer: 0 | 1 | 2, explain?: string) => choice(id, prompt, ['YES', 'NO', 'NOT GIVEN'], answer, explain)
/** Pick a letter from a list shown in the quiz's option box. `answer` is the letter. */
export const match = (id: string, prompt: string, letters: string[], answer: string, explain?: string): Question => ({
  kind: 'match',
  id,
  prompt,
  options: letters,
  answer: letters.indexOf(answer),
  explain,
})
/** "Choose TWO letters": one question worth two marks in exam mode. */
export const two = (id: string, prompt: string, options: string[], answer: [number, number], explain?: string): Question => ({ kind: 'multi', id, prompt, options, answer, explain })

export const letters = (n: number) => 'ABCDEFGHIJKLMNOP'.slice(0, n).split('')
export const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii']
