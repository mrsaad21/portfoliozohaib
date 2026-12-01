// All site text lives here. Edit freely; no component changes needed.
export const site = {
  name: 'Zohaib Islam',
  title: 'Video Editor & Creative Content Designer',
  location: 'Faisalabad, Pakistan',

  nav: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Video Editor & Creative Content Designer',
    headlineLines: ['Visual stories,', 'edited with intent.'],
    text: "I'm a video editor and creative content designer specializing in social media videos, promotional content, brand visuals and digital storytelling.",
    primaryCta: 'View My Work',
    secondaryCta: 'Contact Me',
  },

  // Add your showreel: put the MP4 in public/videos (or use a YouTube/Vimeo link).
  showreel: {
    title: 'Showreel',
    video: '', // e.g. '/videos/showreel.mp4' or 'https://youtu.be/XXXXXXXXXXX'
    poster: '', // e.g. '/thumbnails/showreel.jpg'
    duration: '', // e.g. '0:42'
    description: 'A selection of my video editing work in one watch.',
  },

  work: {
    title: 'Selected Work',
    intro: 'Short-form edits, motion graphics and brand reels. Tap any project to watch it.',
    categories: ['All', 'Captions & Talking Head', 'Motion Graphics & Promos', 'Brand & Product Reels'],
  },

  about: {
    title: 'A bit about me',
    image: '/images/zohaib-cutout.webp',
    imageAlt: 'Portrait of Zohaib Islam',
    paragraphs: [
      "I'm Zohaib, a video editor from Faisalabad who turns raw footage into content people actually finish watching. I care about the details that hold attention: the first three seconds, clean pacing, captions that land on the beat and sound that carries the story.",
      'I edit short-form videos, promotional content and brand reels for creators and businesses. Every project starts with the same questions: who is watching, where will it be posted and what should they feel by the end?',
      'My goal is simple: sharp, scroll-stopping edits that look polished and feel effortless to watch.',
    ],
    facts: [
      { label: 'Based in', value: 'Faisalabad, Pakistan' },
      { label: 'Focus', value: 'Short-form video editing and engaging content' },
      { label: 'Best at', value: 'Captions, pacing, motion graphics and brand reels' },
    ],
  },

  skills: {
    title: 'Skills & Software',
    columns: [
      {
        title: 'Editing Skills',
        items: ['Short-form Video Editing', 'Caption & Subtitle Styling', 'Motion Graphics', 'Promotional Video Editing'],
      },
      {
        title: 'Content Skills',
        items: ['Engaging Content Creation', 'Storytelling & Pacing', 'Content Planning', 'Platform-ready Delivery'],
      },
      {
        title: 'Software',
        items: ['CapCut', 'DaVinci Resolve'],
      },
    ],
  },

  workflow: {
    title: 'My Workflow',
    steps: [
      { title: 'Understanding the Concept', text: 'I start by learning what the video is for, who will watch it and where it will be posted.' },
      { title: 'Planning & Visual Direction', text: 'I decide on pacing, text, music and the overall look before I start cutting.' },
      { title: 'Editing & Refinement', text: 'I edit the footage, then go back over timing, sound and details until it feels right.' },
      { title: 'Final Delivery', text: 'I export in the right format for the platform and send it over, ready to publish.' },
    ],
  },

  // Leave a value empty ('') to show "Coming soon" instead of a link.
  contact: {
    heading: 'Have a Project in Mind?',
    line: "Let's create something worth watching.",
    email: 'zohaibislam041@gmail.com',
    whatsappDisplay: '0309-8670041',
    whatsappNumber: '923098670041', // international format, digits only, for the wa.me link
    linkedin: 'https://www.linkedin.com/in/zohaib-islam-407918439?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
};
