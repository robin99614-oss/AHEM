// Everything personal lives here. Edit, commit, push: the site redeploys itself.

export const config = {
  herName: '', // e.g. 'Aanya'. Empty = the site just says "you".
  startDate: '', // 'YYYY-MM-DD'. Empty = the counter says "Two months in".
  favouriteCharacter: 'Elise Zakaria',

  timeline: [
    // memory and photo are optional. Put photos in /public and write photo: './us.jpg'
    { title: 'Chapter 1: The beginning', line: 'Somehow, you became someone I wanted to talk to more and more.', memory: '', photo: '' },
    { title: 'Chapter 2: Getting comfortable', line: 'The conversations got longer. The teasing got worse.', memory: '', photo: '' },
    { title: 'Chapter 3: Becoming us', line: 'Somewhere between all the little moments, you started meaning a lot more.', memory: '', photo: '' },
    { title: 'Chapter 4: Two months later', line: 'Still learning you. Still choosing you. Still very happy you’re here.', memory: '', photo: '' },
  ],

  galleryCaptions: ['the good one', 'you, mid-laugh', 'evidence of us', 'extremely classified'],

  letter: {
    greeting: 'Hey, you.',
    paragraphs: [
      'Two months.',
      'It sounds like such a small amount of time when I say it out loud, but somehow, in these two months, you’ve become such an important part of my days.',
      'I know I tease you a lot. I know I make jokes, annoy you and probably act like I enjoy it a little too much.',
      'And yes, Elise Zakaria might be your favourite, but unfortunately for you, you’re stuck with me.',
      'Still, underneath all that teasing, there’s something I really want you to know.',
      'I love you.',
      'And I really mean it.',
      'Not just because you’re beautiful. Not just because you make me laugh. But because being with you feels like something I genuinely want to keep choosing.',
      'I love the little things about you. The way you smile, the way you react, the conversations we have and even the moments when I don’t quite know what to say.',
      'I don’t know every chapter of our story yet. I don’t know exactly what the future looks like.',
      'But I know that these two months have meant something to me. And I know I want more time, more memories, more laughter and more little moments with you.',
      'I want us to keep building this, brick by brick.',
      'Through the good days, the weird days and the days when we annoy each other for absolutely no reason.',
      'And no, the formals still get a “mehh” from me.',
      'And no, you’re still not getting any pictures from me.',
      'But you?',
      'You’re genuinely something special.',
      'Thank you for these two months. Thank you for being here. Thank you for being you.',
      'And if you ever forget how much you mean to me, come back here, click that little tulip and read this again.',
      'Because I meant every word.',
    ],
    closing: 'I love you.',
    signature: ['Always yours,', 'Your very annoying but very much in-love boyfriend.'],
  },

  caseFile: {
    facts: [
      { label: 'Suspect', value: 'Her.', reveal: 'I cannot read minds like a television detective, but I’m fairly confident you’re smiling right now.' },
      { label: 'Accomplice', value: 'Me.', reveal: 'Two months later, the biggest mystery is how you still tolerate me.' },
      { label: 'Favourite fictional person', value: 'Elise Zakaria.', reveal: 'She likes Elise Zakaria. Excellent taste, apparently. But I’m the one who gets to annoy her in real life.' },
      { label: 'Primary evidence', value: 'She chose me despite having questionable taste in fictional favourites.', reveal: 'If you were a mystery, I’d happily spend my entire life figuring you out.' },
    ],
    steps: [
      'Analysing suspicious levels of cuteness…',
      'Checking tolerance for my nonsense…',
      'Investigating why I like you this much…',
      'Reviewing evidence of excellent boyfriend material…',
      'Reviewing Elise Zakaria competition levels…',
      'Verdict: Completely worth it.',
    ],
  },

  bricks: [
    { name: 'Trust', message: 'Something I want us to keep building, even on the difficult days.' },
    { name: 'Laughter', message: 'Because making you laugh is one of my favourite achievements.' },
    { name: 'Patience', message: 'Because the best things deserve time.' },
    { name: 'Late-night conversations', message: 'Because somehow, there’s always one more thing to say.' },
    { name: 'Unnecessary teasing', message: 'An essential structural component, obviously.' },
    { name: 'Love', message: 'The piece that makes everything else matter.' },
  ],

  ratings: ['Elegance', 'Professionalism', 'Main-character energy', 'My ability to behave normally'],

  likes: [
    { front: 'Your smile', back: 'Probably my favourite thing to see.' },
    { front: 'Your laugh', back: 'Especially when I’m the reason behind it.' },
    { front: 'Your personality', back: 'You make ordinary conversations feel less ordinary.' },
    { front: 'Your weirdness', back: 'It works surprisingly well with mine.' },
    { front: 'The way you exist', back: 'I don’t really know how else to explain it. I just like having you around.' },
    { front: 'Your patience', back: 'Particularly impressive considering you deal with me.' },
  ],

  dates: [
    'Build a LEGO set together.',
    'Watch an episode of The Mentalist.',
    'Go on a sunset walk.',
    'Have a flower-shopping date.',
    'Get dressed up and let me give another unfair formal-outfit review.',
    'Do absolutely nothing together.',
    'Have a late-night food date.',
    'Recreate our favourite memory.',
    'Go on a date without taking a single picture.',
  ],

  quiz: [
    { q: 'Who has the better taste in fictional characters?', options: [['Me', 'Bold claim from someone who has not met my taste in girlfriends.'], ['Him', 'Correct, though I suspect you are being sarcastic.']] },
    { q: 'Who is more annoying?', options: [['Him', 'Fair. I have been practising.'], ['Me', 'Finally, some honesty. It’s cute, don’t worry.']] },
    { q: 'Who is more likely to start teasing first?', options: [['Him', 'Guilty. No further questions.'], ['Me', 'And yet I’m the one with the reputation.']] },
    { q: 'Who is stuck with the better person?', options: [['Me', 'I mean, you do get free pets.'], ['Him', 'Obviously. I did very well.']] },
    { q: 'Who is going to win the next argument?', options: [['Me', 'Probably. I’ll pretend it was my idea.'], ['Him', 'Adorable optimism. We both know.']] },
    { q: 'Is he ever going to give you pictures?', options: [['Yes, eventually', 'Wrong. The answer is no.'], ['Absolutely not', 'Wrong. The answer is no.']] },
  ] as { q: string; options: [string, string][] }[],

  compliments: [
    'You’re ridiculously easy to adore.',
    'Your smile deserves its own investigation.',
    'You’re my favourite notification.',
    'You make ordinary days better.',
    'You’re prettier than every flower on this website.',
    'You’re worth every brick, every line of code and every little effort.',
    'Even your annoying side is annoyingly adorable.',
  ],

  reasons: [
    'Excellent teasing skills.',
    'Occasionally romantic.',
    'Highly trained in annoying you.',
    'Can build websites.',
    'Will tolerate your questionable fictional favourites.',
    'Comes with a free virtual elephant and cat.',
    'Has already developed feelings and cannot process refunds.',
  ],

  tulipMessages: [
    'Psst… I’ve been waiting for you to notice me.',
    'You found me. That’s adorable.',
    'Not all secrets require a detective.',
    'Some things bloom quietly.',
    'You’re getting closer.',
    'I have something important to tell you.',
  ],
  allTulips: 'You found every little flower. But honestly, the best thing I’ve found is you.',
}

// one id per <Tulip/> in the site; 'likes' is the golden one that unlocks the letter
export const TULIP_IDS = ['case', 'bricks', 'formals', 'gallery', 'story', 'likes', 'dates', 'elephant', 'envelope', 'final']
