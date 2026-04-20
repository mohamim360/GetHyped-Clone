export const navLinks = [
  { label: 'Expertises', href: '#expertises' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export const expertises = [
  {
    id: 'social-strategie',
    index: '01',
    title: 'Social strategy',
    lead: 'Slimme strategie. Sterke start.',
    body: 'We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.',
    href: 'https://www.gethyped.nl/expertises/social-strategie',
    cta: 'Meer over social strategie',
    icon: '📊',
  },
  {
    id: 'content-creatie',
    index: '02',
    title: 'Content creation',
    lead: 'Content die opvalt en raakt.',
    body: 'We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.',
    href: 'https://www.gethyped.nl/expertises/content-creatie',
    cta: 'Meer over content creatie',
    icon: '🎬',
  },
  {
    id: 'activatie',
    index: '03',
    title: 'Activation',
    lead: 'Zichtbaar waar en wanneer het telt.',
    body: 'De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.',
    href: 'https://www.gethyped.nl/expertises/activatie',
    cta: 'Meer over activatie',
    icon: '🚀',
  },
  {
    id: 'data',
    index: '04',
    title: 'Data',
    lead: 'Inzichten die impact maken.',
    body: 'We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.',
    href: 'https://www.gethyped.nl/expertises/data',
    cta: 'Meer over data',
    icon: '📈',
  },
] as const

export const workCases = [
  {
    title: 'Van nul naar vol, binnen 3 weken',
    client: 'Bullit',
    image: '/images/case-roadtrip.png',
    color: 'from-[#2a1810]/60 to-[#5c3d2e]/80',
  },
  {
    title: 'Zacht in smaak, sterk in beeld',
    client: 'Roasta',
    image: '/images/case-petrol.png',
    color: 'from-[#3d2a4a]/60 to-[#7a5c8f]/80',
  },
  {
    title: 'Content die écht smaakt (en raakt)',
    client: 'Loco',
    image: '/images/case-roadtrip.png',
    color: 'from-[#1f3d32]/60 to-[#4a7a66]/80',
  },
] as const

export const brands = [
  { name: 'KNLTB', color: '#f16900' },
  { name: 'Tho', color: '#2f9f86' },
  { name: 'De Talenten\ntuin', color: '#ab2f7f' },
  { name: 'ZWARTE\nCROSS', color: '#d5b000' },
  { name: 'Bullit', color: '#ca2c73' },
] as const

export const socialLinks = [
  { label: 'LinkedIn', icon: 'in', href: '#' },
  { label: 'TikTok', icon: '♪', href: '#' },
  { label: 'Instagram', icon: '◎', href: '#' },
  { label: 'YouTube', icon: '▶', href: '#' },
] as const
