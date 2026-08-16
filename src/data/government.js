// One entry per government role, pulled from the Work Experience section of
// the resume, ordered most-recent-first to match the Government thread on
// the home page. `companyImage` is a placeholder path — drop a logo/photo in
// public/images/institutions/ and point it there. `images` is an optional
// gallery shown in the popup — add photos the same way.

const government = [
  {
    id: 'refounding-america',
    company: 'Executive Director',
    subtitle: '',
    companyUrl: 'https://refoundingamerica.org',
    companyImage: '/images/institutions/refounding-america.png',
    role: 'Refounding America',
    date: 'Aug 2026 - Present',
    location: 'Washington, DC',
    summary:
      'Refounding America starts from a conviction: every generation has a duty to refound its government. Many reforms today either focus on legislation without changing the bodies that have to implement it, or redesign structures to improve "state capacity" while treating the question, "State capacity to do what?" as a secondary concern. Over two years we\'re building a compendium of hundreds of concrete structural reforms, each written by ourselves or by a partner in their own area of expertise, aimed at changing how Americans interface with their government — an overhaul that hasn\'t happened since the Great Society. As Executive Director, I lead strategy and fundraising. If you\'re a big-picture thinker, we\'ll ask you to get specific about how your reform gets implemented; if you\'re an operator, we\'ll ask you to think bigger about how your change could be part of a larger mission to refound government. Either way, we\'re looking for people to build it with us!',
    links: [
      { label: 'Refounding America', url: 'https://refoundingamerica.org' },
    ],
    images: [],
  },
  {
    id: 'opm',
    company: 'Expert',
    subtitle: '',
    companyUrl: 'https://www.opm.gov',
    companyImage: '/images/institutions/opm.jpg',
    role: 'Office of Personnel Management',
    date: 'Jun 2026 - Aug 2026',
    location: 'Washington, DC',
    summary:
      'I came to OPM already shaped by Jennifer Pahlka\'s Recoding America, which I\'d read sophomore year, so I arrived convinced that modernizing government is as much a people problem as a technical one. Onboarded as an Expert in the Office of the Director, I worked on Tech Force, a program placing 1,000 technologists into federal agencies, and focused on internal aspect of the funnel: not recruiting talent, but whether agencies actually take it up once it\'s there. I studied earlier efforts like the U.S. Digital Service and U.S. Digital Corps, ran the first survey of our inaugural cohort, filmed testimonials from our fellows for the Tech Force website, and reached federal agency CIOs to assess their needs and place tech talent at their disposal. People are policy, and I saw that the cultural and institutional change has to happen on the government\'s side of the funnel, not just the candidates\'.',
    links: [{ label: 'Tech Force', url: 'https://techforce.gov/' }],
    images: [],
  },
  {
    id: 'cisa',
    company: 'Cybersecurity Intern',
    subtitle: '',
    companyUrl: 'https://www.cisa.gov',
    companyImage: '/images/institutions/cisa.ico',
    role: 'Cybersecurity & Infrastructure Security Agency',
    date: 'Jun 2024 - Aug 2024',
    location: 'Washington, DC',
    summary:
      'CISA is a young agency, created in 2018 during President Trump\'s first term, and interning there let me watch an organization still working out how to divide a sprawling mandate: securing all of the nation\'s critical infrastructure, physical and cyber. I co-developed a tool on on Crossfeed that maps an agency\'s open-source software and flags vulnerabilities across them. I also sat in on emergency briefings around the January 2025 cybersecurity executive order, which gave me a close look at the interagency process: the White House pulling every agency with a stake into one room to hammer out policy. In DC, "interagency" is said like either a magic word or a curse-- after that summer, I understood why!',
    links: [
      { label: 'Crossfeed', url: 'https://docs.crossfeed.cyber.dhs.gov/' },
      {
        label: 'Cybersecurity Executive Order',
        url: 'https://www.cisa.gov/topics/cybersecurity-best-practices/executive-order-improving-nations-cybersecurity',
      },
    ],
    images: [{ src: '/images/experience/cisa.JPG', caption: '' }],
  },
]

export default government
