import { Marked } from 'marked'

// A `\` that isn't escaping ASCII punctuation (like `\*`) becomes a line break.
// It is an inline rule, so code spans and code blocks keep their backslashes.
const markdown = new Marked({
  extensions: [
    {
      name: 'backslashBreak',
      level: 'inline',
      start: (src) => src.indexOf('\\'),
      tokenizer(src) {
        if (/^\\(?![!-/:-@[-`{-~])/.test(src)) return { type: 'backslashBreak', raw: '\\' }
      },
      renderer: () => '<br>',
    },
  ],
})

// Markdown is authored only by the site owner, so rendering raw HTML is fine.
export const toHtml = (md: string) => markdown.parse(md, { async: false })
