// Keeps the last two words of a heading together, so one word is never alone on the last line.
// Pairs longer than `max` stay breakable: on a phone they would not fit the line.
export function heading(text, max = 19) {
  const words = text.split(' ')
  const tail = words.slice(-2).join(' ')
  return words.length > 2 && tail.length <= max ? [...words.slice(0, -2), tail.replace(' ', '\u00a0')].join(' ') : text
}
