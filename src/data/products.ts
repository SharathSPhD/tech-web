export interface Product {
  slug: string; name: string; title: string; seoTitle: string; description: string; summary: string;
  intro: string; category: string; points: { name: string; text: string }[]; note?: string;
  cta: { label: string; href: string };
}
export const products: Product[] = [
  {
    slug: 'neo-fm', name: 'neo-fm', title: 'Make a wish. It becomes a song.', category: 'MultimediaApplication',
    seoTitle: 'neo-fm: AI songs and radio in Indian languages and English',
    description: 'neo-fm turns a wish into an original AI-generated song in Kannada, Hindi, Tamil, Telugu, Marathi, Malayalam or English, on your own radio station.',
    summary: 'Your own radio station. Say what you wish for and hear it as a song.',
    intro: 'neo-fm is our first product: your own radio station, in your own language. Say what you wish for and it writes, sings and plays it.',
    points: [
      { name: 'Seven languages', text: 'Kannada, Hindi, Tamil, Telugu, Marathi, Malayalam and English.' },
      { name: 'Lyrics written natively', text: 'Words are composed in the language and script you choose, then sung.' },
      { name: 'A station that is yours', text: 'Press play and it keeps going. It learns from what you skip, replay and save.' },
    ],
    note: 'All music on neo-fm is AI-generated, and every song is original.',
    cta: { label: 'Open neo-fm', href: 'https://www.neo-fm.com' },
  },
  {
    slug: 'prabhasa-nyaya', name: 'Prabhāsa-Nyāya', title: 'Check the facts against the offence', category: 'BusinessApplication',
    seoTitle: 'Prabhāsa-Nyāya: AI screening for Indian criminal law',
    description: 'Prabhāsa-Nyāya checks the facts of a criminal matter against each element the offence requires under Indian law, and shows which are met. A lawyer decides.',
    summary: 'Checks the facts of a criminal matter against each element of the offence.',
    intro: 'Models for Indian criminal law. Given the facts of a matter, they check each element the offence requires and show which are met.',
    points: [
      { name: 'Element by element', text: 'An offence is a list of things that must all be shown. The model works through that list rather than giving one opinion.' },
      { name: 'Reasons you can read', text: 'Each element comes with its own finding, so you can see where a case is strong and where it is thin.' },
      { name: 'A person decides', text: 'It is a screening aid. The judgement stays with the lawyer.' },
    ],
    cta: { label: 'Ask about Prabhāsa-Nyāya', href: '/contact/' },
  },
  {
    slug: 'pravrudhi', name: 'Pravrudhi', title: 'Improve your AI overnight. Decide in the morning.', category: 'DeveloperApplication',
    seoTitle: 'Pravrudhi: self-improvement for language models on your own hardware',
    description: 'Pravrudhi improves a language-model system overnight on your own hardware. It proposes changes, tests each in a sandbox and lists the ones worth keeping.',
    summary: 'Tests improvements to your language model overnight, on your own hardware.',
    intro: 'Pravrudhi improves a language-model system on your own hardware, using your own model. It works through the night within a budget you set.',
    points: [
      { name: 'It proposes', text: 'Pravrudhi suggests changes and picks the most promising ones to try.' },
      { name: 'It tests', text: 'Each change runs in a sandbox and is scored on questions held back from training.' },
      { name: 'You accept or reject', text: 'In the morning you see what is worth keeping. Nothing is adopted until you say so.' },
    ],
    cta: { label: 'Ask about Pravrudhi', href: '/contact/' },
  },
];
